import React from "react";
import { Link } from "react-router-dom";

const team = [
  {
    name: "Dr. Sarah Johnson",
    role: "Senior Physiotherapist",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&q=80",
  },
  {
    name: "Dr. Mark Williams",
    role: "Sports Rehab Specialist",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80",
  },
  {
    name: "Dr. Priya Sharma",
    role: "Geriatric Therapist",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
  },
];

export default function TeamSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">
            Our Team
          </span>
          <h2 className="text-4xl font-bold font-heading text-gray-800 mt-2">
            Meet Our Therapists
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map((m) => (
            <div key={m.name} className="text-center group">
              <div className="w-36 h-36 mx-auto rounded-full overflow-hidden mb-4 border-4 border-[#e8f8f8] group-hover:border-[#2abfbf] transition">
                <img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-gray-800">{m.name}</h3>
              <p className="text-[#2abfbf] text-sm">{m.role}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/our-team"
            className="inline-flex items-center gap-2 border-2 border-[#2abfbf] text-[#2abfbf] px-6 py-2.5 rounded-full font-semibold hover:bg-[#2abfbf] hover:text-white transition"
          >
            Meet Full Team
          </Link>
        </div>
      </div>
    </section>
  );
}