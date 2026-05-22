import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../hooks/useSocket';
import NotificationBell from '../components/NotificationBell';
import RequestDrawer from '../components/RequestDrawer';
import api from '../services/api';
import { LogOut, Calendar, Mail, Award, Search, Eye, Filter, RefreshCw, BarChart2 } from 'lucide-react';

type TabType = 'appointment' | 'contact' | 'mentorship';

export const AdminDashboard: React.FC = () => {
  const { admin, token, logout } = useAuth();
  const { notifications, markAsRead, markAllAsRead, clearNotification } = useSocket(token);

  const [activeTab, setActiveTab] = useState<TabType>('appointment');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Stats
  const [stats, setStats] = useState({
    appointments: { total: 0, unread: 0 },
    contacts: { total: 0, unread: 0 },
    mentorship: { total: 0, unread: 0 }
  });

  // Drawer Controls
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const fetchItems = async (tab: TabType) => {
    setLoading(true);
    setError('');
    try {
      let endpoint = '';
      if (tab === 'appointment') endpoint = '/appointments';
      else if (tab === 'contact') endpoint = '/contacts';
      else if (tab === 'mentorship') endpoint = '/mentorship';

      const response = await api.get(endpoint);
      setItems(response.data);
    } catch (err: any) {
      console.error(err);
      setError('Failed to fetch entries. Please check connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchStats();
      fetchItems(activeTab);
    }
  }, [activeTab, token]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setSearchQuery('');
    setStatusFilter('all');
  };

  const handleSelectNotification = async (type: TabType, itemId: string) => {
    // Switch to appropriate tab
    setActiveTab(type);
    
    // Fetch items first
    setLoading(true);
    try {
      let endpoint = '';
      if (type === 'appointment') endpoint = '/appointments';
      else if (type === 'contact') endpoint = '/contacts';
      else if (type === 'mentorship') endpoint = '/mentorship';

      const response = await api.get(endpoint);
      const fetchedItems = response.data;
      setItems(fetchedItems);
      
      // Find item
      const item = fetchedItems.find((i: any) => i._id === itemId || i.id === itemId);
      if (item) {
        setSelectedItem(item);
        setIsDrawerOpen(true);
        // Mark as read in backend
        await api.patch(`${endpoint}/${itemId}`, { isRead: true });
        fetchStats();
      }
    } catch (err) {
      console.error('Error auto-selecting notification item:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleItemClick = async (item: any) => {
    setSelectedItem(item);
    setIsDrawerOpen(true);

    // If item was unread, mark it read in database
    if (!item.isRead) {
      try {
        let endpoint = '';
        if (activeTab === 'appointment') endpoint = `/appointments/${item._id}`;
        else if (activeTab === 'contact') endpoint = `/contacts/${item._id}`;
        else if (activeTab === 'mentorship') endpoint = `/mentorship/${item._id}`;

        await api.patch(endpoint, { isRead: true });
        
        // Update local status to avoid re-fetching
        setItems(prev => prev.map(i => i._id === item._id ? { ...i, isRead: true } : i));
        fetchStats();
      } catch (err) {
        console.error('Error marking entry as read:', err);
      }
    }
  };

  const handleRefresh = () => {
    fetchStats();
    fetchItems(activeTab);
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    const query = searchQuery.toLowerCase();
    const nameMatch = item.name?.toLowerCase().includes(query);
    const emailMatch = item.email?.toLowerCase().includes(query);
    const phoneMatch = item.phone?.toLowerCase().includes(query);
    const matchesSearch = nameMatch || emailMatch || phoneMatch;

    if (statusFilter === 'all') return matchesSearch;
    if (statusFilter === 'unread') return matchesSearch && !item.isRead;
    return matchesSearch && item.status === statusFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
      case 'accepted':
      case 'replied':
        return 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/40';
      case 'cancelled':
      case 'rejected':
        return 'bg-red-950/50 text-red-400 border border-red-900/40';
      case 'completed':
      case 'interviewed':
        return 'bg-blue-950/50 text-blue-400 border border-blue-900/40';
      case 'pending':
      case 'new':
      default:
        return 'bg-yellow-950/50 text-yellow-500 border border-yellow-900/40';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header bar */}
      <header className="border-b border-slate-900 bg-slate-900/30 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-600/20">
              TX
            </div>
            <div>
              <h1 className="text-md font-extrabold tracking-tight">TraceX</h1>
              <span className="text-[10px] text-slate-500 font-semibold block">Console Workspace</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400 font-medium hidden md:inline">
              Welcome, <strong className="text-slate-200">{admin?.name || 'Admin'}</strong>
            </span>

            <NotificationBell
              notifications={notifications}
              markAsRead={markAsRead}
              markAllAsRead={markAllAsRead}
              clearNotification={clearNotification}
              onSelectNotification={handleSelectNotification}
            />

            <button
              onClick={logout}
              className="p-2.5 bg-slate-900 hover:bg-red-950/30 border border-slate-800 hover:border-red-900/40 text-slate-400 hover:text-red-400 rounded-xl transition duration-200"
              title="Sign Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full space-y-8">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div
            onClick={() => handleTabChange('appointment')}
            className={`p-6 rounded-2xl border transition duration-300 cursor-pointer ${
              activeTab === 'appointment'
                ? 'bg-purple-950/15 border-purple-500/30 shadow-lg shadow-purple-500/5'
                : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700/80'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-purple-400" /> Appointments
              </span>
              {stats.appointments.unread > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-[10px] font-bold text-purple-400 animate-pulse">
                  {stats.appointments.unread} New
                </span>
              )}
            </div>
            <h3 className="text-3xl font-extrabold text-slate-50">{stats.appointments.total}</h3>
            <p className="text-xs text-slate-500 mt-2">Total session bookings registered</p>
          </div>

          {/* Card 2 */}
          <div
            onClick={() => handleTabChange('mentorship')}
            className={`p-6 rounded-2xl border transition duration-300 cursor-pointer ${
              activeTab === 'mentorship'
                ? 'bg-blue-950/15 border-blue-500/30 shadow-lg shadow-blue-500/5'
                : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700/80'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-blue-400" /> Mentorship Applications
              </span>
              {stats.mentorship.unread > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] font-bold text-blue-400 animate-pulse">
                  {stats.mentorship.unread} New
                </span>
              )}
            </div>
            <h3 className="text-3xl font-extrabold text-slate-50">{stats.mentorship.total}</h3>
            <p className="text-xs text-slate-500 mt-2">Active student cohort proposals</p>
          </div>

          {/* Card 3 */}
          <div
            onClick={() => handleTabChange('contact')}
            className={`p-6 rounded-2xl border transition duration-300 cursor-pointer ${
              activeTab === 'contact'
                ? 'bg-emerald-950/15 border-emerald-500/30 shadow-lg shadow-emerald-500/5'
                : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700/80'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-emerald-400" /> Contact Inquiries
              </span>
              {stats.contacts.unread > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-bold text-emerald-400 animate-pulse">
                  {stats.contacts.unread} New
                </span>
              )}
            </div>
            <h3 className="text-3xl font-extrabold text-slate-50">{stats.contacts.total}</h3>
            <p className="text-xs text-slate-500 mt-2">Partner & general support messages</p>
          </div>
        </div>

        {/* Content Table Console */}
        <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
          {/* Controls header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-900">
            <div className="flex items-center gap-3">
              <BarChart2 className="w-5 h-5 text-slate-400" />
              <h2 className="text-lg font-bold text-slate-200 capitalize">{activeTab} submissions</h2>
              <button
                onClick={handleRefresh}
                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition"
                title="Refresh List"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search name, email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-950 border border-slate-800/80 rounded-xl pl-9 pr-4 py-2 text-slate-200 text-xs w-56 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              {/* Status Filter */}
              <div className="relative flex items-center gap-1.5 bg-slate-950 border border-slate-800/80 rounded-xl px-3 py-2 text-xs">
                <Filter className="w-3.5 h-3.5 text-slate-500" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-transparent text-slate-300 font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="unread">Unread Only</option>
                  {activeTab === 'appointment' && (
                    <>
                      <option value="scheduled">Scheduled</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </>
                  )}
                  {activeTab === 'contact' && (
                    <>
                      <option value="new">New</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </>
                  )}
                  {activeTab === 'mentorship' && (
                    <>
                      <option value="pending">Pending</option>
                      <option value="interviewed">Interviewed</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          </div>

          {/* List display */}
          {error && (
            <div className="p-4 bg-red-950/40 border border-red-900/60 rounded-xl text-sm text-red-400 text-center">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-slate-500 text-xs font-semibold">Loading data entries...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-20 flex flex-col items-center justify-center">
              <Search className="w-12 h-12 text-slate-800 stroke-[1.5] mb-2" />
              <p className="text-slate-500 text-sm font-semibold">No records found matching filters.</p>
              <p className="text-slate-600 text-xs mt-1">Try resetting search string or filtering criteria.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-900 text-slate-500 font-extrabold uppercase tracking-wider">
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Contact Info</th>
                    {activeTab === 'appointment' && <th className="py-3 px-4">Service & Date</th>}
                    {activeTab === 'contact' && <th className="py-3 px-4">Subject</th>}
                    {activeTab === 'mentorship' && <th className="py-3 px-4">Target stream</th>}
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {filteredItems.map((item) => (
                    <tr
                      key={item._id}
                      onClick={() => handleItemClick(item)}
                      className={`hover:bg-slate-900/40 transition duration-150 cursor-pointer ${
                        !item.isRead ? 'font-bold bg-purple-950/5' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          {!item.isRead && (
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" title="Unread" />
                          )}
                          <span className="text-slate-200 text-sm font-semibold">{item.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
                          Received {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-slate-400 font-semibold space-y-0.5">
                        <div className="block">{item.email}</div>
                        <div className="text-[10px] text-slate-500">{item.phone}</div>
                      </td>

                      {activeTab === 'appointment' && (
                        <td className="py-4 px-4 font-semibold">
                          <div className="text-slate-300">{item.service}</div>
                          <div className="text-[10px] text-slate-500">
                            {new Date(item.dateTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                          </div>
                        </td>
                      )}

                      {activeTab === 'contact' && (
                        <td className="py-4 px-4 text-slate-300 font-semibold max-w-[200px] truncate">
                          {item.subject}
                        </td>
                      )}

                      {activeTab === 'mentorship' && (
                        <td className="py-4 px-4 font-semibold">
                          <div className="text-slate-300">{item.examInterest}</div>
                          <div className="text-[10px] text-slate-500">
                            {item.educationLevel} · {item.courseInterest}
                          </div>
                        </td>
                      )}

                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleItemClick(item);
                          }}
                          className="p-2 bg-slate-950 border border-slate-800 hover:border-slate-700/60 rounded-lg text-slate-400 hover:text-slate-200 transition"
                          title="Open details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Drawer */}
      <RequestDrawer
        type={activeTab}
        data={selectedItem}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedItem(null);
        }}
        onUpdate={() => {
          fetchStats();
          fetchItems(activeTab);
        }}
      />
    </div>
  );
};

export default AdminDashboard;
