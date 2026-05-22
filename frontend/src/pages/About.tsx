import React from 'react';
import { Target, Users, BookOpen, Smile, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-[20%] left-[-10%] w-[45%] h-[45%] rounded-full bg-violet-900/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-blue-900/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-20 z-10 w-full">
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-slate-100 to-slate-400 bg-clip-text text-transparent mb-6">
            About TraceX
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            We are a team of educators, engineers, and researchers dedicated to changing how students prepare for competitive examinations and plan their career pathways.
          </p>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
            <Target className="w-12 h-12 text-purple-400 mb-6" />
            <h3 className="text-2xl font-bold mb-4 text-slate-100">Our Mission</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              To make quality mentorship and scientific preparation strategies accessible to every single aspiring student, eliminating geographical and socioeconomic barriers.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              We empower learners not just with facts and formulae, but with spatial reasoning, logical consistency, and stress management tools designed to build lifelong learning habits.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
            <Users className="w-12 h-12 text-blue-400 mb-6" />
            <h3 className="text-2xl font-bold mb-4 text-slate-100">Our Community</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              A vibrant network of over 500+ successful alumni, top-rankers, and expert counselors collaborating to provide dynamic support structures.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              By bridging the gap between top performers and aspirants, we foster an environment of shared learning, regular feedback loops, and elite accountability.
            </p>
          </div>
        </div>

        {/* Core Values Section */}
        <h2 className="text-3xl font-bold text-center text-slate-100 mb-12">Core Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
            <h4 className="font-bold text-slate-200 mb-2">Authenticity</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Real advice from mentors who have actually walked the talk. No hyperbole, no false claims.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm">
            <BookOpen className="w-8 h-8 text-indigo-400 mb-4" />
            <h4 className="font-bold text-slate-200 mb-2">Dynamic Materials</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Our syllabus lists and planning resources adapt dynamically based on your weekly diagnostic mock assessments.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm">
            <HeartHandshake className="w-8 h-8 text-purple-400 mb-4" />
            <h4 className="font-bold text-slate-200 mb-2">Empathy</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Exam preparation can be stressful. We prioritize student mental wellness alongside academic performance.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm">
            <Smile className="w-8 h-8 text-teal-400 mb-4" />
            <h4 className="font-bold text-slate-200 mb-2">Result-Oriented</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              From study space planning to solving test templates, every action is measured to maximize score efficiency.
            </p>
          </div>
        </div>

        {/* CTA banner */}
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-purple-900/30 to-indigo-900/30 border border-slate-800/80 backdrop-blur-md text-center max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-4">Ready to accelerate your learning?</h3>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mb-8">
            Connect with a personal mentor now to formulate a customized prep guide for your target examination.
          </p>
          <Link
            to="/#interactive-console"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition duration-200"
          >
            Apply for Free Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
