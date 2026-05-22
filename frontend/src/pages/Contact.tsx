import React from 'react';
import { Mail, Phone, MessageCircle, Youtube, Instagram, Facebook, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-slate-100">
      <h1 className="text-4xl font-bold text-center mb-6">Contact TraceX</h1>
      <p className="text-center text-slate-300 mb-8 max-w-2xl mx-auto">
        Have questions regarding academic planning, career guidance, competitive exams, university admissions, or higher education opportunities? Our team is here to support students and parents with personalized mentorship, academic guidance, and informed career counselling to help you make confident decisions about your future.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-slate-900/70 backdrop-blur-lg rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-slate-200">Contact Information</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-purple-400" />
              <span>contact@tracex.in</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-purple-400" />
              <span>+91 8919 820691</span>
            </li>
          </ul>
        </div>
        <div className="bg-slate-900/70 backdrop-blur-lg rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <h2 className="text-2xl font-semibold mb-4 text-slate-200">Connect with Us</h2>
          <div className="flex space-x-4 text-purple-400">
            <a href="https://wa.me/918919820691" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <MessageCircle className="w-6 h-6" />
            </a>
            <a href="https://instagram.com/tracex" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="https://youtube.com/tracex" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <Youtube className="w-6 h-6" />
            </a>
            <a href="https://facebook.com/tracex" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
