import React from "react";

const team = [
  { name: "Dr. Sarah Johnson", role: "Senior Physiotherapist", exp: "10 years", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80" },
  { name: "Dr. Mark Williams", role: "Sports Rehab Specialist", exp: "8 years", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80" },
  { name: "Dr. Priya Sharma", role: "Geriatric Therapist", exp: "12 years", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80" },
  { name: "Dr. James Lee", role: "Neurological Rehab", exp: "9 years", img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80" },
  { name: "Dr. Aisha Patel", role: "Post-Surgical Specialist", exp: "7 years", img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&q=80" },
  { name: "Dr. Tom Reed", role: "Sports Physiotherapist", exp: "6 years", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80" },
];

export default function OurTeam() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#f0fafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">Our Team</span>
          <h1 className="text-5xl font-bold font-heading text-gray-800 mt-2">Meet Our Experts</h1>
          <p className="text-gray-500 mt-3">25+ experienced therapists dedicated to your recovery.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((m) => (
            <div key={m.name} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="h-64 overflow-hidden">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-5 text-center">
                <h3 className="font-bold text-gray-800 text-lg">{m.name}</h3>
                <p className="text-[#2abfbf] text-sm font-medium mt-1">{m.role}</p>
                <p className="text-gray-400 text-xs mt-1">{m.exp} experience</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}