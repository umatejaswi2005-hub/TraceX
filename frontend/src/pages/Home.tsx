import React, { useState } from 'react';
import AppointmentForm from '../components/AppointmentForm';
import ContactForm from '../components/ContactForm';
import MentorshipForm from '../components/MentorshipForm';
import { Calendar, Mail, Award, ArrowRight, Star, Users, CheckCircle, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'appointment' | 'mentorship' | 'contact'>('appointment');

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 text-center z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-semibold text-purple-400 mb-6 tracking-wide uppercase">
          <SparklesIcon className="w-3.5 h-3.5" /> Empowering the Next Generation of Achievers
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-b from-slate-50 via-slate-100 to-slate-400 bg-clip-text text-transparent mb-6 max-w-4xl mx-auto">
          Trace your path to success with expert mentorship.
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          1-on-1 personalized counseling, target board exams, and competitive preparation led by alumni from top-tier institutions.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#interactive-console"
            className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 active:from-purple-700 active:to-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition duration-200"
          >
            Get Started Now
          </a>
          <Link
            to="/services"
            className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold rounded-xl transition duration-200"
          >
            Explore Services
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto py-8 border-y border-slate-900 bg-slate-950/40 backdrop-blur-sm rounded-2xl px-6">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-50 mb-1">500+</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider font-semibold">Mentored Students</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-purple-400 mb-1">99.8%</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider font-semibold">Satisfaction Rate</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-emerald-400 mb-1">20+</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider font-semibold">IITian Advisors</p>
          </div>
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-blue-400 mb-1">100%</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider font-semibold">Personalized Focus</p>
          </div>
        </div>
      </div>

      {/* Interactive Form Console */}
      <div id="interactive-console" className="max-w-7xl mx-auto px-6 py-16 z-10 w-full scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">
            Take Action Today
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto">
            Choose standard session booking, full mentorship cohort applications, or submit a custom inquiry.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-slate-900/80 border border-slate-800 rounded-2xl gap-1">
            <button
              onClick={() => setActiveTab('appointment')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition duration-200 ${
                activeTab === 'appointment'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Calendar className="w-4 h-4" /> Book Session
            </button>
            <button
              onClick={() => setActiveTab('mentorship')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition duration-200 ${
                activeTab === 'mentorship'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Award className="w-4 h-4" /> Mentorship Cohort
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition duration-200 ${
                activeTab === 'contact'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Mail className="w-4 h-4" /> Drop Message
            </button>
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="relative w-full max-w-2xl mx-auto">
          {activeTab === 'appointment' && (
            <div className="animate-fade-in">
              <AppointmentForm />
            </div>
          )}
          {activeTab === 'mentorship' && (
            <div className="animate-fade-in">
              <MentorshipForm />
            </div>
          )}
          {activeTab === 'contact' && (
            <div className="animate-fade-in">
              <ContactForm />
            </div>
          )}
        </div>
      </div>

      {/* Feature Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 z-10 w-full">
        <h2 className="text-3xl font-bold text-center text-slate-100 mb-12">Why Students Trust TraceX</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm hover:border-slate-700/80 transition duration-200">
            <Users className="w-10 h-10 text-purple-400 mb-4" />
            <h4 className="text-lg font-bold mb-2">IIT & NIT Alumni Mentors</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Get coached directly by engineers and researchers who have aced JEE, NEET, and standard boards with top percentiles.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm hover:border-slate-700/80 transition duration-200">
            <Shield className="w-10 h-10 text-blue-400 mb-4" />
            <h4 className="text-lg font-bold mb-2">Personalized Strategy</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              No general advice. We customize revision charts, topic prioritization, and daily schedules tailored specifically for you.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm hover:border-slate-700/80 transition duration-200">
            <Star className="w-10 h-10 text-emerald-400 mb-4" />
            <h4 className="text-lg font-bold mb-2">End-to-End Tracking</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Monitor test scores, focus alignment, application statuses, and interview prep in our live dashboard environments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" />
    <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" />
  </svg>
);

export default Home;
