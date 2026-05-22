import React from 'react';
import MentorCard from '../components/MentorCard';

const mentorsData = [
  {
    name: 'Rahul Verma',
    institution: 'IIT Madras',
    stream: 'Computer Science',
    state: 'Tamil Nadu',
    photo: '',
  },
  {
    name: 'Dr. Kavya Sharma',
    institution: 'AIIMS Delhi',
    stream: 'MBBS',
    state: 'Delhi',
    photo: '',
  },
  {
    name: 'Arjun Nair',
    institution: 'IISER Kolkata',
    stream: 'Statistics',
    state: 'Kolkata',
    photo: '',
  },
];

const Mentors: React.FC = () => {
  const [universityFilter, setUniversityFilter] = React.useState('');
  const [streamFilter, setStreamFilter] = React.useState('');
  const [stateFilter, setStateFilter] = React.useState('');

  const filtered = mentorsData.filter((m) => {
    const uniMatch = universityFilter ? m.institution.includes(universityFilter) : true;
    const streamMatch = streamFilter ? m.stream.includes(streamFilter) : true;
    const stateMatch = stateFilter ? m.state.includes(stateFilter) : true;
    return uniMatch && streamMatch && stateMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 text-slate-100">
      <h1 className="text-4xl font-bold text-center mb-4">Meet Our Mentors</h1>
      <p className="max-w-3xl mx-auto text-center text-slate-300 mb-8">
        TraceX mentors come from top institutions across India and provide practical guidance for competitive exams, academic planning, university admissions, and career development.
        Whether you are preparing for State Level Entrance test or a Central Level University test, our mentors help students navigate their academic journey with confidence.
      </p>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
        <select
          value={universityFilter}
          onChange={(e) => setUniversityFilter(e.target.value)}
          className="bg-slate-800 text-slate-200 rounded px-4 py-2"
        >
          <option value="">All Universities</option>
          <option value="IIT Madras">IIT Madras</option>
          <option value="AIIMS Delhi">AIIMS Delhi</option>
          <option value="IISER Kolkata">IISER Kolkata</option>
        </select>
        <select
          value={streamFilter}
          onChange={(e) => setStreamFilter(e.target.value)}
          className="bg-slate-800 text-slate-200 rounded px-4 py-2"
        >
          <option value="">All Streams</option>
          <option value="Computer Science">Computer Science</option>
          <option value="MBBS">MBBS</option>
          <option value="Statistics">Statistics</option>
        </select>
        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="bg-slate-800 text-slate-200 rounded px-4 py-2"
        >
          <option value="">All States</option>
          <option value="Tamil Nadu">Tamil Nadu</option>
          <option value="Delhi">Delhi</option>
          <option value="Kolkata">Kolkata</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((mentor) => (
          <MentorCard
            key={mentor.name}
            name={mentor.name}
            institution={mentor.institution}
            stream={mentor.stream}
            state={mentor.state}
            photo={mentor.photo}
            onBook={() => alert(`Book appointment with ${mentor.name}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Mentors;
