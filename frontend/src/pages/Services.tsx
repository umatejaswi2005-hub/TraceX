import React from 'react';
import { Compass, BookOpen, GraduationCap, Award, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[45%] h-[45%] rounded-full bg-emerald-900/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-20 z-10 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-slate-100 to-slate-400 bg-clip-text text-transparent mb-6">
            Our Mentorship Services
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            From targeted academic prep to holistic college counseling, we provide customized support designed to unlock student capabilities.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Card 1 */}
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md hover:border-purple-500/30 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center border border-purple-500/20 mb-6">
                <Compass className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-100">Career Counseling</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Unsure about which engineering stream or medical science path to select? Our counselors use psychometrics and interactive mapping to align your skills with top job market trajectories.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Multi-dimensional aptitude analysis
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> One-on-one session with top industry experts
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> 5-year academic progress blueprint
                </li>
              </ul>
            </div>
            <Link
              to="/#interactive-console"
              className="mt-4 px-6 py-2.5 bg-slate-950 border border-slate-800 hover:border-purple-500/40 text-slate-200 hover:text-white rounded-xl text-center text-sm font-semibold transition"
            >
              Book Consultation
            </Link>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md hover:border-blue-500/30 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20 mb-6">
                <BookOpen className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-100">Exam Preparation</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Comprehensive tracking and testing strategies for acing national competitive examinations (JEE Main/Advanced, NEET UG) and high school board assessments.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Customized revision scheduling algorithms
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Weekly evaluation and mock error tracing
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Speed-solving templates and time hacks
                </li>
              </ul>
            </div>
            <Link
              to="/#interactive-console"
              className="mt-4 px-6 py-2.5 bg-slate-950 border border-slate-800 hover:border-blue-500/40 text-slate-200 hover:text-white rounded-xl text-center text-sm font-semibold transition"
            >
              Apply for Mentorship
            </Link>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md hover:border-emerald-500/30 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20 mb-6">
                <GraduationCap className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-100">College Application Guidance</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Step-by-step guidance on writing statements of purpose (SOP), choosing universities, requesting letters of recommendation (LOR), and navigating counseling portals.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> SOP review and personalized drafting feedback
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> JOSAA, CSAB, and State admission trackers
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Interview simulations with previous rank holders
                </li>
              </ul>
            </div>
            <Link
              to="/#interactive-console"
              className="mt-4 px-6 py-2.5 bg-slate-950 border border-slate-800 hover:border-emerald-500/40 text-slate-200 hover:text-white rounded-xl text-center text-sm font-semibold transition"
            >
              Book Consultation
            </Link>
          </div>

          {/* Card 4 */}
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md hover:border-yellow-500/30 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center border border-yellow-500/20 mb-6">
                <Award className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-100">Profile Building Support</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Enhance your academic portfolio early. We support candidates in finding research opportunities, choosing hackathons, starting science clubs, and creating open-source projects.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" /> Hackathon planning and coding sprint blueprints
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" /> Science fair and Olympiad project reviews
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" /> Dynamic portfolios with live project hosting
                </li>
              </ul>
            </div>
            <Link
              to="/#interactive-console"
              className="mt-4 px-6 py-2.5 bg-slate-950 border border-slate-800 hover:border-yellow-500/40 text-slate-200 hover:text-white rounded-xl text-center text-sm font-semibold transition"
            >
              Submit Inquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
