import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check, Trash2, Calendar, Mail, Award, X } from 'lucide-react';
import { NotificationItem } from '../hooks/useSocket';

interface NotificationBellProps {
  notifications: NotificationItem[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotification: (id: string) => void;
  onSelectNotification: (type: 'appointment' | 'contact' | 'mentorship', itemId: string) => void;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  notifications,
  markAsRead,
  markAllAsRead,
  clearNotification,
  onSelectNotification
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const getIcon = (type: 'appointment' | 'contact' | 'mentorship') => {
    switch (type) {
      case 'appointment':
        return <Calendar className="w-4 h-4 text-purple-400" />;
      case 'mentorship':
        return <Award className="w-4 h-4 text-blue-400" />;
      case 'contact':
        return <Mail className="w-4 h-4 text-emerald-400" />;
    }
  };

  const getBgColor = (type: 'appointment' | 'contact' | 'mentorship') => {
    switch (type) {
      case 'appointment':
        return 'bg-purple-950/40 border-purple-800/40';
      case 'mentorship':
        return 'bg-blue-950/40 border-blue-800/40';
      case 'contact':
        return 'bg-emerald-950/40 border-emerald-800/40';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 active:bg-slate-800/60 text-slate-200 rounded-xl transition duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 bg-red-600 border-2 border-slate-950 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/60">
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-purple-400" /> Notifications ({notifications.length})
            </h4>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-[11px] font-semibold text-purple-400 hover:text-purple-300 transition"
              >
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-[350px] overflow-y-auto divide-y divide-slate-900">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <Bell className="w-10 h-10 text-slate-800 stroke-[1.5] mb-2" />
                <p className="text-slate-500 text-xs font-semibold">No recent notifications</p>
                <p className="text-slate-600 text-[10px]">Real-time submissions will load here.</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => {
                    markAsRead(n.id);
                    onSelectNotification(n.type, n.data.id);
                    setIsOpen(false);
                  }}
                  className={`p-4 flex items-start gap-3 hover:bg-slate-900/80 cursor-pointer transition ${
                    !n.read ? 'bg-slate-900/40' : ''
                  }`}
                >
                  <div className={`p-2 border rounded-lg ${getBgColor(n.type)}`}>
                    {getIcon(n.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-200 capitalize">{n.type} Submission</span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-2">{n.message}</p>
                    
                    <div className="flex items-center gap-4 text-[10px] text-slate-500">
                      <span>By {n.data.name}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2" onClick={(e) => e.stopPropagation()}>
                    {!n.read && (
                      <button
                        onClick={() => markAsRead(n.id)}
                        className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-emerald-400 transition"
                        title="Mark as read"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => clearNotification(n.id)}
                      className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-red-400 transition"
                      title="Clear notification"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="p-3 bg-slate-900/20 text-center border-t border-slate-900">
              <button
                onClick={() => {
                  notifications.forEach((n) => markAsRead(n.id));
                  setIsOpen(false);
                }}
                className="text-[11px] font-semibold text-slate-400 hover:text-slate-200 transition"
              >
                Close panel
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
