import React from "react";
import { Activity, Zap, Heart, Users, Brain, Bone } from "lucide-react";

const services = [
  { icon: Activity, title: "Back & Neck Pain Relief", desc: "Targeted therapy for chronic and acute spinal conditions to restore comfort and mobility." },
  { icon: Zap, title: "Therapy & Dry Needling", desc: "Advanced dry needling techniques to release muscle tension and reduce chronic pain." },
  { icon: Heart, title: "Post-Surgical Recovery", desc: "Structured rehabilitation programs to accelerate healing after surgery." },
  { icon: Users, title: "Geriatric Physiotherapy", desc: "Gentle, effective care tailored for older adults to maintain independence and strength." },
  { icon: Brain, title: "Neurological Rehabilitation", desc: "Specialized therapy for stroke, Parkinson's, and other neurological conditions." },
  { icon: Bone, title: "Sports Injury Rehab", desc: "Comprehensive treatment for athletes to recover fast and return stronger." },
];

export default function Services() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#f0fafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">Services</span>
          <h1 className="text-5xl font-bold font-heading text-gray-800 mt-2">Our Services</h1>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Comprehensive physiotherapy services designed to restore your mobility and quality of life.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 bg-[#e8f8f8] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#2abfbf] transition">
                <s.icon size={22} className="text-[#2abfbf] group-hover:text-white transition" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}