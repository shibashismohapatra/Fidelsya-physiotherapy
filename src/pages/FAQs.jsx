import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What is physiotherapy?", a: "Physiotherapy is a healthcare profession that uses physical methods — such as exercise, massage, and electrotherapy — to treat injuries, diseases, and deformities." },
  { q: "How many sessions will I need?", a: "The number of sessions varies depending on your condition. Some patients recover in 3–5 sessions while chronic conditions may require ongoing therapy over weeks or months." },
  { q: "Do I need a doctor's referral?", a: "No referral is needed to book an appointment at Flexiva. You can directly contact us to schedule your first assessment." },
  { q: "What should I wear to my session?", a: "Wear comfortable, loose-fitting clothing that allows the therapist to access the affected area easily." },
  { q: "Is physiotherapy painful?", a: "Some treatments may cause mild discomfort, but our therapists always work within your comfort level and adjust techniques as needed." },
  { q: "Do you accept insurance?", a: "We work with most major insurance providers. Please contact us with your insurance details and we'll verify your coverage before your appointment." },
];

export default function FAQs() {
  const [open, setOpen] = useState(null);
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#f0fafa]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">FAQs</span>
          <h1 className="text-5xl font-bold font-heading text-gray-800 mt-2">Frequently Asked Questions</h1>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center px-6 py-4 text-left"
              >
                <span className="font-semibold text-gray-800">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-[#2abfbf] transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-4 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}