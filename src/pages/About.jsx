import React from "react";

export default function About() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#f0fafa]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">About Us</span>
          <h1 className="text-5xl font-bold font-heading text-gray-800 mt-2">Who We Are</h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80"
              alt="About Flexiva"
              className="rounded-3xl shadow-xl w-full h-80 object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 font-heading">
              12+ Years of Healing Excellence
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              At Flexiva Physiotherapy, we believe everyone deserves to move without pain.
              Our team of 25+ experienced therapists has helped over 10,000 patients restore
              mobility, reduce pain, and reclaim their quality of life.
            </p>
            <p className="text-gray-500 leading-relaxed">
              We use evidence-based, personalized treatment plans tailored to your specific
              needs — from sports injuries to post-surgical recovery and geriatric care.
            </p>
            <div className="flex gap-4 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2abfbf] font-heading">12+</div>
                <div className="text-xs text-gray-500 mt-1">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2abfbf] font-heading">10k+</div>
                <div className="text-xs text-gray-500 mt-1">Patients Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2abfbf] font-heading">25+</div>
                <div className="text-xs text-gray-500 mt-1">Expert Therapists</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}