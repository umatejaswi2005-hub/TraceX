import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

interface MentorCardProps {
  photo?: string; // URL to photo, optional
  name: string;
  institution: string;
  stream: string;
  state: string;
  onBook?: () => void;
}

const MentorCard: React.FC<MentorCardProps> = ({ photo, name, institution, stream, state, onBook }) => {
  return (
    <div className="bg-slate-900/70 backdrop-blur-lg rounded-xl shadow-xl p-6 flex flex-col items-center text-center transition-transform hover:scale-[1.02]">
      {photo ? (
        <img src={photo} alt={name} className="w-24 h-24 rounded-full object-cover mb-4" />
      ) : (
        <FaUserCircle className="w-24 h-24 text-purple-400 mb-4" />
      )}
      <h3 className="text-lg font-semibold text-slate-100 mb-2">{name}</h3>
      <p className="text-sm text-slate-400">
        {institution} | {stream} | {state}
      </p>
      <button
        onClick={onBook}
        className="mt-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full hover:opacity-90 transition"
      >
        Book Appointment
      </button>
    </div>
  );
};

export default MentorCard;
