import React, { useState } from 'react';
import api from '../services/api';
import { Award, User, Mail, Phone, BookOpen, GraduationCap, Compass, AlertCircle, CheckCircle, Sparkles } from 'lucide-react';

export const MentorshipForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    examInterest: 'JEE Main & Advanced',
    educationLevel: 'Class 11 / Class 12 Student',
    courseInterest: 'Elite Mentorship Cohort',
    questions: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.examInterest || !formData.educationLevel || !formData.courseInterest) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.post('/mentorship', formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        examInterest: 'JEE Main & Advanced',
        educationLevel: 'Class 11 / Class 12 Student',
        courseInterest: 'Elite Mentorship Cohort',
        questions: ''
      });
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to submit application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <h3 className="text-2xl font-bold text-slate-100 mb-2 flex items-center gap-2">
        <Award className="text-blue-400 w-6 h-6 animate-pulse" /> Apply for Mentorship
      </h3>
      <p className="text-slate-400 text-sm mb-6">Take your academic prep to the next level with personal coaching from top IITians and NITians.</p>

      {success ? (
        <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in">
          <CheckCircle className="w-16 h-16 text-blue-400 mb-4 stroke-[1.5]" />
          <h4 className="text-lg font-semibold text-slate-200 mb-2">Application Submitted!</h4>
          <p className="text-slate-400 text-sm max-w-sm mb-6">
            Your application for the TraceX mentorship cohort has been logged. We will review your profile and reach out via email/phone within 24-48 hours.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-medium rounded-xl transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Apply Again / Register Another Student
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-center gap-2.5 bg-red-950/50 border border-red-800/60 text-red-400 p-4 rounded-xl text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Student Name */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-400" /> Full Name <span className="text-blue-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Rahul Sen"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-600 transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> Email <span className="text-blue-400">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="e.g. rahul.sen@gmail.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-600 transition"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone <span className="text-blue-400">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="e.g. +91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-600 transition"
              />
            </div>
          </div>

          {/* Exam Prep Target */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" /> Target Exam / Stream <span className="text-blue-400">*</span>
            </label>
            <select
              name="examInterest"
              value={formData.examInterest}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="JEE Main & Advanced">JEE Main & Advanced</option>
              <option value="NEET UG">NEET UG</option>
              <option value="BITSAT / State Engineering">BITSAT / State Engineering</option>
              <option value="CBSE / Board Prep Only">CBSE / Board Prep Only</option>
              <option value="Olympiads / Foundation">Olympiads / Foundation</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Education Level */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-slate-400" /> Education Level <span className="text-blue-400">*</span>
              </label>
              <select
                name="educationLevel"
                value={formData.educationLevel}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="Class 9 / Class 10 Student">Class 9 / Class 10 Student</option>
                <option value="Class 11 / Class 12 Student">Class 11 / Class 12 Student</option>
                <option value="Class 12 Passed / Dropper">Class 12 Passed / Dropper</option>
                <option value="Undergraduate Student">Undergraduate Student</option>
              </select>
            </div>

            {/* Course Interest */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-slate-400" /> Program Interest <span className="text-blue-400">*</span>
              </label>
              <select
                name="courseInterest"
                value={formData.courseInterest}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="Elite Mentorship Cohort">Elite Mentorship Cohort</option>
                <option value="Standard Mentorship (Monthly)">Standard Mentorship (Monthly)</option>
                <option value="Personal Guide 1-on-1">Personal Guide 1-on-1</option>
                <option value="Test Series + Mentorship Pack">Test Series + Mentorship Pack</option>
              </select>
            </div>
          </div>

          {/* Custom Questions / Background */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-400" /> Tell us about your goals or challenges (Optional)
            </label>
            <textarea
              name="questions"
              rows={3}
              placeholder="e.g. Facing issues with physics score consistency..."
              value={formData.questions}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-700 transition resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:from-blue-700 active:to-indigo-700 disabled:opacity-50 text-white font-semibold rounded-xl shadow-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Submitting Application...</span>
              </div>
            ) : (
              'Submit Application'
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default MentorshipForm;
