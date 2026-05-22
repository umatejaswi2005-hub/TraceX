import React from 'react';

const testimonialsData = [
  {
    text: "TraceX helped me understand the IIT JEE preparation roadmap and guided me towards better study planning.",
    author: "Engineering Aspirant",
  },
  {
    text: "The NEET mentorship session gave me clarity regarding medical admissions and preparation strategy.",
    author: "Medical Aspirant",
  },
  {
    text: "The CUET counselling session helped me shortlist universities and understand the admission process clearly.",
    author: "Undergraduate Student",
  },
  {
    text: "The mentor from IISER provided valuable guidance regarding research careers and IISER Aptitude Test preparation.",
    author: "Science Student",
  },
];

const Testimonials: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-slate-100">
      <h1 className="text-4xl font-bold text-center mb-6">What Students Say About TraceX</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {testimonialsData.map((t, idx) => (
          <div key={idx} className="bg-slate-900/70 backdrop-blur-lg rounded-xl p-6 shadow-lg transition hover:shadow-xl">
            <p className="text-lg italic text-slate-300 mb-4">\u201C{t.text}\u201D</p>
            <p className="text-right font-semibold text-slate-200">— {t.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
