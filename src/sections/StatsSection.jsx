import React from "react";

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "10k+", label: "Patients we served" },
  { value: "25%", label: "Patients Referred Other" },
  { value: "25+", label: "Experienced Therapists" },
];

export default function StatsSection() {
  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-[#2abfbf] font-heading">
                {s.value}
              </div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}