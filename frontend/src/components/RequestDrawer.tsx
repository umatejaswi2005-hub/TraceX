import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Mail, Phone, BookOpen, Clock, Tag, MessageSquare, GraduationCap, Compass, Trash2, CheckCircle } from 'lucide-react';
import api from '../services/api';

interface RequestDrawerProps {
  type: 'appointment' | 'contact' | 'mentorship';
  data: any;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void; // Trigger list reload on update
}

export const RequestDrawer: React.FC<RequestDrawerProps> = ({
  type,
  data,
  isOpen,
  onClose,
  onUpdate
}) => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  useEffect(() => {
    if (data) {
      setStatus(data.status || '');
      setDeleteConfirm(false);
      setError('');
    }
  }, [data]);

  if (!isOpen || !data) return null;

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    setError('');
    try {
      let endpoint = '';
      if (type === 'appointment') endpoint = `/appointments/${data._id}`;
      else if (type === 'contact') endpoint = `/contacts/${data._id}`;
      else if (type === 'mentorship') endpoint = `/mentorship/${data._id}`;

      await api.patch(endpoint, { status: newStatus });
      setStatus(newStatus);
      onUpdate();
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to update status.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    setError('');
    try {
      let endpoint = '';
      if (type === 'appointment') endpoint = `/appointments/${data._id}`;
      else if (type === 'contact') endpoint = `/contacts/${data._id}`;
      else if (type === 'mentorship') endpoint = `/mentorship/${data._id}`;

      await api.delete(endpoint);
      onClose();
      onUpdate();
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to delete record.');
      setLoading(false);
    }
  };

  const renderStatusDropdown = () => {
    if (type === 'appointment') {
      return (
        <select
          value={status}
          disabled={loading}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        >
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      );
    } else if (type === 'contact') {
      return (
        <select
          value={status}
          disabled={loading}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
        >
          <option value="new">New Inquiry</option>
          <option value="replied">Replied</option>
          <option value="archived">Archived</option>
        </select>
      );
    } else if (type === 'mentorship') {
      return (
        <select
          value={status}
          disabled={loading}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="pending">Pending Review</option>
          <option value="interviewed">Interviewed</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition duration-300" />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-lg bg-slate-900 border-l border-slate-800/80 shadow-2xl h-full flex flex-col justify-between z-10 animate-slide-in overflow-hidden">
        {/* Glowing Orbs */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800/80">
            <div>
              <span className="text-[10px] font-extrabold tracking-widest text-purple-400 uppercase">
                {type} Detail Record
              </span>
              <h3 className="text-xl font-bold text-slate-100 mt-1 capitalize">
                {data.name || 'Anonymous User'}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-slate-200 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-950/40 border border-red-900/60 rounded-xl text-xs text-red-400 mb-6">
              {error}
            </div>
          )}

          {/* Details fields */}
          <div className="space-y-6">
            {/* Standard contact coordinates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-950/60 border border-slate-800/50 rounded-xl">
                <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Email Address
                </span>
                <a
                  href={`mailto:${data.email}`}
                  className="text-sm font-semibold text-slate-200 mt-1 hover:text-purple-400 transition break-all block"
                >
                  {data.email}
                </a>
              </div>

              <div className="p-4 bg-slate-950/60 border border-slate-800/50 rounded-xl">
                <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Phone Number
                </span>
                <a
                  href={`tel:${data.phone}`}
                  className="text-sm font-semibold text-slate-200 mt-1 hover:text-purple-400 transition block"
                >
                  {data.phone}
                </a>
              </div>
            </div>

            {/* Form specific attributes */}
            <div className="space-y-4">
              {type === 'appointment' && (
                <>
                  <div className="p-4 bg-slate-950/40 border border-slate-800/40 rounded-xl flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-purple-400" /> Service Chosen
                    </span>
                    <span className="text-sm font-bold text-slate-200">{data.service}</span>
                  </div>

                  <div className="p-4 bg-slate-950/40 border border-slate-800/40 rounded-xl flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-purple-400" /> Scheduled Date-Time
                    </span>
                    <span className="text-sm font-bold text-slate-200">
                      {new Date(data.dateTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                </>
              )}

              {type === 'contact' && (
                <div className="p-4 bg-slate-950/40 border border-slate-800/40 rounded-xl">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-2">
                    <Tag className="w-4 h-4 text-emerald-400" /> Subject
                  </span>
                  <p className="text-sm font-semibold text-slate-200">{data.subject}</p>
                </div>
              )}

              {type === 'mentorship' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-950/40 border border-slate-800/40 rounded-xl text-center">
                      <span className="text-[10px] text-slate-500 font-bold block mb-1">Target Exam</span>
                      <span className="text-xs font-bold text-slate-200">{data.examInterest}</span>
                    </div>
                    <div className="p-4 bg-slate-950/40 border border-slate-800/40 rounded-xl text-center">
                      <span className="text-[10px] text-slate-500 font-bold block mb-1">Class Level</span>
                      <span className="text-xs font-bold text-slate-200">{data.educationLevel}</span>
                    </div>
                    <div className="p-4 bg-slate-950/40 border border-slate-800/40 rounded-xl text-center">
                      <span className="text-[10px] text-slate-500 font-bold block mb-1">Cohort Plan</span>
                      <span className="text-xs font-bold text-slate-200">{data.courseInterest}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Custom Notes / Comments */}
            {(data.message || data.questions) && (
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl">
                <span className="text-xs text-slate-500 font-semibold block mb-2 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" /> Submitted message or details
                </span>
                <p className="text-sm text-slate-300 leading-relaxed white-space-pre-wrap">
                  {data.message || data.questions}
                </p>
              </div>
            )}

            {/* Date-time stamp */}
            <div className="text-[10px] text-slate-500 font-semibold px-1">
              Received on {new Date(data.createdAt).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Action Panel Footer */}
        <div className="p-8 border-t border-slate-800/80 bg-slate-950/30 space-y-4 relative z-10">
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-2">Update Stage Status</label>
            {renderStatusDropdown()}
          </div>

          <div className="pt-2 border-t border-slate-800/40 flex items-center justify-between">
            {deleteConfirm ? (
              <div className="flex items-center gap-2 w-full">
                <button
                  onClick={handleDelete}
                  disabled={loading}
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white text-xs font-bold rounded-xl transition"
                >
                  Yes, Delete Record
                </button>
                <button
                  onClick={() => setDeleteConfirm(false)}
                  className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold rounded-xl transition hover:bg-slate-800"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setDeleteConfirm(true)}
                className="w-full py-2.5 bg-slate-950 border border-slate-800 hover:border-red-950 hover:bg-red-950/30 hover:text-red-400 text-slate-400 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete Entry Permanently
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDrawer;
