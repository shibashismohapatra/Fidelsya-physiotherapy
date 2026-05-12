// import React, { useState } from "react";
// import { ArrowRight, Phone, Calendar, Star, Users, Award, CheckCircle, ChevronRight } from "lucide-react";

// const WHATSAPP_NUMBER = "916372569846"; // 👈 Apna number daal do

// const services = [
//   { id: 1, name: "Back & Neck Pain", emoji: "🦴", msg: "Hello! I'd like to book an appointment for *Back & Neck Pain* treatment at Fidelsy Physiotherapy." },
//   { id: 2, name: "Sports Injury", emoji: "🏃", msg: "Hello! I'd like to book an appointment for *Sports Injury* treatment at Fidelsy Physiotherapy." },
//   { id: 3, name: "Post-Surgery Rehab", emoji: "🏥", msg: "Hello! I'd like to book an appointment for *Post-Surgery Rehabilitation* at Fidelsy Physiotherapy." },
//   { id: 4, name: "Dry Needling", emoji: "💉", msg: "Hello! I'd like to book an appointment for *Dry Needling Therapy* at Fidelsy Physiotherapy." },
//   { id: 5, name: "Geriatric Care", emoji: "👴", msg: "Hello! I'd like to book an appointment for *Geriatric Physiotherapy* at Fidelsy Physiotherapy." },
//   { id: 6, name: "Other / Not Sure", emoji: "💬", msg: "Hello! I'd like to learn more about the services at Fidelsy Physiotherapy and book an appointment." },
// ];

// export default function HeroSection() {
//   const [hoveredService, setHoveredService] = useState(null);

//   const bookService = (service) => {
//     const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.msg)}`;
//     window.open(url, "_blank");
//   };

//   const bookGeneral = () => {
//     const msg = "Hello! I'd like to book an appointment at Fidelsy Physiotherapy. Please let me know your available slots.";
//     window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-[#e8f8f8] via-[#f4fbfb] to-white flex items-center pt-16 overflow-hidden">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-12">

//           {/* ═══════════════════════════════════════
//               LEFT CONTENT
//           ═══════════════════════════════════════ */}
//           <div className="lg:col-span-5 space-y-6">
//             <div className="inline-flex items-center gap-2 border border-[#2abfbf]/40 text-[#2abfbf] text-xs font-semibold px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-sm">
//               <span className="w-2 h-2 bg-[#2abfbf] rounded-full animate-pulse"></span>
//               ✨ Move Freely. Live Fully.
//             </div>

//             <h1 className="font-heading text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
//               Feel Better.
//               <br />
//               <span className="text-[#2abfbf]">Move Better.</span>
//               <br />
//               Live Better.
//             </h1>

//             <p className="text-gray-500 text-base leading-relaxed max-w-md">
//               Expert physiotherapy care in Kolkata — helping you heal, strengthen, and get back to doing what you love. Trusted by <strong className="text-gray-700">10,000+</strong> patients.
//             </p>

//             {/* CTA Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3">
//               <button
//                 onClick={bookGeneral}
//                 className="inline-flex items-center justify-center gap-2 bg-[#2abfbf] hover:bg-[#1a9999] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5"
//               >
//                 <Calendar size={18} />
//                 Book Appointment
//                 <ArrowRight size={14} />
//               </button>

//               <a
//                 href="tel:+916372569846"
//                 className="inline-flex items-center justify-center gap-2 border-2 border-[#2abfbf] text-[#2abfbf] hover:bg-[#2abfbf] hover:text-white font-semibold px-6 py-3.5 rounded-full transition-all duration-300 text-sm"
//               >
//                 <Phone size={16} />
//                 Call Now
//               </a>
//             </div>

//             {/* Trust Badges */}
//             <div className="pt-5 border-t border-gray-200/60">
//               <div className="flex items-center gap-2 mb-3">
//                 <div className="flex">
//                   {[1,2,3,4,5].map(i => (
//                     <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
//                   ))}
//                 </div>
//                 <span className="text-sm text-gray-600 font-medium">4.9/5 from 500+ Patients</span>
//               </div>
//               <div className="grid grid-cols-3 gap-3">
//                 {[
//                   { icon: Users, label: "10k+ Patients" },
//                   { icon: Award, label: "12+ Years" },
//                   { icon: CheckCircle, label: "Certified Experts" },
//                 ].map(({ icon: Icon, label }) => (
//                   <div key={label} className="flex items-center gap-2 bg-white/60 rounded-xl px-3 py-2 border border-gray-100">
//                     <Icon size={16} className="text-[#2abfbf]" />
//                     <span className="text-xs text-gray-600 font-medium">{label}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* ═══════════════════════════════════════
//               CENTER — PHOTO COLLAGE
//           ═══════════════════════════════════════ */}
//           <div className="lg:col-span-4 relative">
//             {/* Main large image */}
//             <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
//               <img
//                 src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80"
//                 alt="Physiotherapist treating patient"
//                 className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

//               {/* Overlay bottom badge */}
//               <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-3 flex items-center gap-3 shadow-lg">
//                 <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#2abfbf] flex-shrink-0">
//                   <img
//                     src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&q=80"
//                     alt="Doctor"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-xs font-bold text-gray-800">Dr. Fidelsy's Clinic</p>
//                   <p className="text-xs text-gray-500">Senior Physiotherapist</p>
//                 </div>
//                 <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
//                   <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
//                   <span className="text-[10px] font-semibold text-green-700">Open</span>
//                 </div>
//               </div>
//             </div>

//             {/* Small floating image top-left */}
//             <div className="absolute -left-6 top-8 w-28 h-28 rounded-2xl overflow-hidden border-4 border-white shadow-xl hidden lg:block hover:scale-105 transition-transform duration-300">
//               <img
//                 src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80"
//                 alt="Therapy session"
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             {/* Small floating image bottom-right */}
//             <div className="absolute -right-6 top-16 w-28 h-28 rounded-2xl overflow-hidden border-4 border-white shadow-xl hidden lg:block hover:scale-105 transition-transform duration-300">
//               <img
//                 src="https://images.unsplash.com/photo-1573883430697-4c3479aae6b9?w=200&q=80"
//                 alt="Rehabilitation exercise"
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             {/* Available badge */}
//             <div className="absolute -top-3 -right-3 bg-white rounded-full px-3 py-1.5 shadow-lg hidden lg:flex items-center gap-1.5 border border-gray-100">
//               <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
//               <span className="text-xs font-semibold text-gray-700">Available Today</span>
//             </div>
//           </div>

//           {/* ═══════════════════════════════════════
//               RIGHT — SERVICE QUICK BOOK PANEL
//           ═══════════════════════════════════════ */}
//           <div className="lg:col-span-3">
//             <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
//               {/* Panel Header */}
//               <div className="bg-gradient-to-r from-[#2abfbf] to-[#1a9999] p-5">
//                 <div className="flex items-center gap-2 mb-1">
//                   <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
//                     <svg viewBox="0 0 32 32" fill="white" width="18" height="18">
//                       <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.651 4.797 1.784 6.817L2 30l7.41-1.746A13.93 13.93 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm0 25.452a11.41 11.41 0 01-5.816-1.594l-.416-.247-4.397 1.036 1.065-4.272-.272-.44A11.42 11.42 0 014.55 16.003c0-6.32 5.133-11.452 11.453-11.452S27.45 9.683 27.45 16.003 22.323 27.452 16.003 27.452zm6.273-8.57c-.344-.172-2.03-1.002-2.344-1.115-.314-.113-.543-.172-.772.172-.23.344-.886 1.115-1.086 1.344-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.765-1.706-1.022-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.702.155-.154.344-.4.516-.6.172-.2.23-.344.344-.572.114-.23.057-.43-.029-.602-.086-.172-.772-1.86-1.058-2.548-.279-.67-.562-.58-.772-.59l-.657-.01c-.23 0-.6.085-.915.43-.314.343-1.2 1.172-1.2 2.858s1.229 3.315 1.4 3.544c.172.23 2.42 3.695 5.865 5.18.82.354 1.46.565 1.96.723.823.261 1.572.224 2.164.136.66-.099 2.03-.83 2.315-1.633.286-.802.286-1.49.2-1.633-.085-.143-.314-.23-.657-.4z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <p className="text-white font-bold text-sm">Book via WhatsApp</p>
//                     <p className="text-white/70 text-[10px]">Select your treatment</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Services List */}
//               <div className="p-4 space-y-2">
//                 {services.map((service) => (
//                   <button
//                     key={service.id}
//                     onClick={() => bookService(service)}
//                     onMouseEnter={() => setHoveredService(service.id)}
//                     onMouseLeave={() => setHoveredService(null)}
//                     className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group
//                       ${hoveredService === service.id
//                         ? "bg-[#e8f8f8] border border-[#2abfbf]/30 shadow-sm"
//                         : "bg-gray-50 border border-transparent hover:bg-[#e8f8f8]"
//                       }`}
//                   >
//                     <span className="text-xl w-7 flex-shrink-0">{service.emoji}</span>
//                     <span className="flex-1 text-sm font-medium text-gray-700 group-hover:text-[#1a9999]">
//                       {service.name}
//                     </span>
//                     <ChevronRight
//                       size={14}
//                       className={`flex-shrink-0 transition-all duration-200 ${
//                         hoveredService === service.id ? "text-[#2abfbf] translate-x-0.5" : "text-gray-300"
//                       }`}
//                     />
//                   </button>
//                 ))}
//               </div>

//               {/* Bottom note */}
//               <div className="px-4 pb-4">
//                 <p className="text-center text-[10px] text-gray-400">
//                   💬 We reply within <strong className="text-gray-600">5 minutes</strong> on WhatsApp
//                 </p>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from "react";
import { ArrowRight, Phone, Calendar, Star, Users, Award, ShieldCheck, X } from "lucide-react";

const WHATSAPP_NUMBER = "916372569846";
const WHATSAPP_MSG = encodeURIComponent(
  "Hello! I'd like to book an appointment at Fidelsy Physiotherapy. Please share your available slots."
);

const marqueeItems = [
  "✦ Free First Consultation",
  "✦ 10,000+ Patients Treated",
  "✦ Certified Physiotherapists",
  "✦ Home Visit Available",
  "✦ 12+ Years of Excellence",
  "✦ Post-Surgery Specialists",
  "✦ Sports Injury Experts",
  "✦ Same-Day Appointments",
  "✦ Trusted by 500+ Families",
  "✦ Insurance Accepted",
];

const stats = [
  { value: "10K+", label: "Patients Healed", icon: Users },
  { value: "4.9★", label: "Google Rating", icon: Star },
  { value: "12+", label: "Years Experience", icon: Award },
  { value: "100%", label: "Certified Experts", icon: ShieldCheck },
];

export default function HeroSection() {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", age: "", gender: "", service: "" });

  const services = [
    "Back & Neck Pain",
    "Sports Injury",
    "Post-Surgery Rehabilitation",
    "Dry Needling Therapy",
    "Geriatric Physiotherapy",
    "Neurological Physiotherapy",
    "Home Visit Physiotherapy",
    "Other / Not Sure",
  ];

  const handleBooking = () => setShowModal(true);

  const handleSubmit = () => {
    if (!form.name || !form.service) {
      alert("Please enter your name and select a service.");
      return;
    }
    const msg = `Hello! I'd like to book an appointment at Fidelsy Physiotherapy.%0A%0A*Name:* ${form.name}%0A*Age:* ${form.age || "Not provided"}%0A*Gender:* ${form.gender || "Not provided"}%0A*Service Needed:* ${form.service}%0A%0APlease share your available slots.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setShowModal(false);
    setForm({ name: "", age: "", gender: "", service: "" });
  };

      return (
    <>
      {/* BOOKING MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={22} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 mb-1">Book an Appointment</h2>
            <p className="text-sm text-gray-500 mb-5">Fill in your details and we'll connect you via WhatsApp.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2abfbf]"
                />
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    placeholder="e.g. 35"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2abfbf]"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2abfbf]"
                  >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Needed *</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2abfbf]"
                >
                  <option value="">-- Select a Service --</option>
                  {services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="mt-6 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.14 1.546 5.873L0 24l6.288-1.524A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-4.953-1.34l-.355-.21-3.733.905.94-3.64-.232-.372A9.783 9.783 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
              </svg>
              Continue on WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* ... baaki ka existing code same rehta hai ... */}
    
      {/* ══════════════════════════════════════════
          MARQUEE STRIP
      ══════════════════════════════════════════ */}
      <div
        className="fixed left-0 right-0 z-40 overflow-hidden flex items-center"
        style={{ top: "64px", height: "36px", background: "#0d4f4f" }}
      >
        <div
          className="flex items-center whitespace-nowrap"
          style={{ animation: "marqueeScroll 45s linear infinite" }}
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex-shrink-0 px-10 font-semibold uppercase"
              style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#7ddddd" }}
            >
              {item}
            </span>
          ))}
        </div>

        <style>{`
          @keyframes marqueeScroll {
            from { transform: translateX(0); }
            to   { transform: translateX(-33.333%); }
          }
          @keyframes heroSpin {
            from { transform: rotate(0deg); }
            to   { transform: rotate(360deg); }
          }
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(24px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          .hero-text-1 { animation: fadeUp 0.7s ease both; }
          .hero-text-2 { animation: fadeUp 0.7s 0.15s ease both; }
          .hero-text-3 { animation: fadeUp 0.7s 0.3s ease both; }
          .hero-text-4 { animation: fadeUp 0.7s 0.45s ease both; }
          .hero-text-5 { animation: fadeUp 0.7s 0.6s ease both; }
        `}</style>
      </div>

      {/* ══════════════════════════════════════════
          HERO MAIN
      ══════════════════════════════════════════ */}
      <section
        className="relative flex flex-col overflow-hidden"
        style={{
          paddingTop: "100px",
          minHeight: "100vh",
          background: "linear-gradient(140deg, #071a1a 0%, #0a2828 45%, #0d3030 100%)",
        }}
      >
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: "radial-gradient(circle, #7ddddd 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Teal glow top-right */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-15%", right: "-10%",
            width: "600px", height: "600px",
            background: "radial-gradient(circle, rgba(42,191,191,0.1) 0%, transparent 65%)",
          }}
        />

        {/* Teal glow bottom-left */}
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "-15%", left: "-10%",
            width: "500px", height: "500px",
            background: "radial-gradient(circle, rgba(42,191,191,0.07) 0%, transparent 65%)",
          }}
        />

        {/* ── CONTENT ── */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-24 items-center">

              {/* LEFT */}
              <div className="space-y-8">
                {/* Pill badge */}
                <div className="hero-text-1 inline-flex items-center gap-2.5 px-4 py-2 rounded-full"
                  style={{ border: "1px solid rgba(42,191,191,0.3)", background: "rgba(42,191,191,0.08)" }}
                >
                  <span className="w-2 h-2 bg-[#2abfbf] rounded-full flex-shrink-0"
                    style={{ boxShadow: "0 0 6px #2abfbf", animation: "pulse 2s infinite" }}
                  />
                  <span style={{ color: "#7ddddd", fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em" }}
                    className="uppercase"
                  >
                    Odisha Most Trusted Physio Clinic
                  </span>
                </div>

                {/* Headline */}
                <div className="hero-text-2">
                  <h1
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)",
                      fontWeight: 700,
                      lineHeight: 1.05,
                      letterSpacing: "-0.02em",
                      color: "#eef8f8",
                    }}
                  >
                    Restore Your
                    <br />
                    <span style={{ color: "#2abfbf" }}>Pain-Free</span> Life
                    <br />
                    <span style={{ color: "#a0cccc", fontSize: "0.82em" }}>
                      With Expert Care.
                    </span>
                  </h1>
                </div>

                {/* Subtext */}
                <p className="hero-text-3 text-lg leading-relaxed max-w-lg"
                  style={{ color: "#789898" }}
                >
                  From chronic back pain to sports injuries — our certified physiotherapists
                  create <span style={{ color: "#aad8d8", fontWeight: 600 }}>personalised recovery plans</span> that
                  deliver real, lasting results.
                </p>

                {/* Social proof row */}
                <div className="hero-text-4 flex items-center gap-5">
                  <div className="flex" style={{ gap: "-12px" }}>
                    {[
                      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&q=80",
                      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=60&q=80",
                      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80",
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80",
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt=""
                        className="w-9 h-9 rounded-full object-cover"
                        style={{
                          border: "2.5px solid #0d2828",
                          marginLeft: i === 0 ? 0 : "-10px",
                        }}
                      />
                    ))}
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold"
                      style={{
                        fontSize: "9px",
                        background: "#2abfbf",
                        border: "2.5px solid #0d2828",
                        marginLeft: "-10px",
                      }}
                    >
                      +9K
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={13} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p style={{ color: "#789898", fontSize: "12px" }}>
                      Loved by <span style={{ color: "#eef8f8", fontWeight: 600 }}>10,000+</span> patients
                    </p>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="hero-text-5 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleBooking}
                    className="group inline-flex items-center justify-center gap-3 font-semibold px-8 py-4 rounded-full text-sm text-white transition-all duration-300 active:scale-95"
                    style={{
                      background: "linear-gradient(135deg, #2abfbf 0%, #1a9999 100%)",
                      boxShadow: "0 8px 32px rgba(42,191,191,0.35)",
                    }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = "0 12px 40px rgba(42,191,191,0.5)"}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = "0 8px 32px rgba(42,191,191,0.35)"}
                  >
                    <Calendar size={18} />
                    Book Free Consultation
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
                      style={{ background: "rgba(255,255,255,0.2)" }}
                    >
                      <ArrowRight size={14} />
                    </span>
                  </button>

                  <a
                    href="tel:+916372569846"
                    className="inline-flex items-center justify-center gap-3 font-semibold px-7 py-4 rounded-full text-sm transition-all duration-300"
                    style={{
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "rgba(255,255,255,0.75)",
                      background: "rgba(255,255,255,0.04)",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = "rgba(42,191,191,0.4)";
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                      e.currentTarget.style.color = "rgba(255,255,255,0.75)";
                    }}
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(42,191,191,0.2)" }}
                    >
                      <Phone size={13} style={{ color: "#2abfbf" }} />
                    </div>
                    +91 63725 69846
                  </a>
                </div>

                {/* Micro trust indicators */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {["No Wait Time", "Free 1st Consultation", "Home Visits Available"].map((t) => (
                    <div key={t} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(42,191,191,0.15)" }}
                      >
                        <div className="w-1.5 h-1.5 bg-[#2abfbf] rounded-full" />
                      </div>
                      <span style={{ color: "#7a9898", fontSize: "12px", fontWeight: 500 }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT — Image */}
              <div className="relative flex items-center justify-center">
                {/* Spinning rings */}
                <div
                  className="absolute rounded-full"
                  style={{
                    inset: "-28px",
                    border: "1px dashed rgba(42,191,191,0.2)",
                    animation: "heroSpin 35s linear infinite",
                  }}
                />
                <div
                  className="absolute rounded-full"
                  style={{
                    inset: "-56px",
                    border: "1px solid rgba(42,191,191,0.08)",
                    animation: "heroSpin 60s linear infinite reverse",
                  }}
                />

                {/* Image card */}
                <div
                  className="relative w-full max-w-[420px] overflow-hidden"
                  style={{
                    borderRadius: "2.5rem",
                    border: "1px solid rgba(42,191,191,0.18)",
                    boxShadow: "0 0 80px rgba(42,191,191,0.12), 0 48px 80px rgba(0,0,0,0.7)",
                  }}
                >
                  {!imgLoaded && (
                    <div
                      className="w-full animate-pulse"
                      style={{ height: "520px", background: "#0d3333" }}
                    />
                  )}
                  <img
                    src="https://media.istockphoto.com/id/1468021691/photo/checking-range-of-motion.jpg?s=612x612&w=0&k=20&c=2BzukL9DGVOgCEpkee7xZqPo3KmBwUP5IuIpjRa7NEc="
                    alt="Expert physiotherapy"
                    className="w-full object-cover"
                    style={{
                      height: "520px",
                      display: imgLoaded ? "block" : "none",
                      filter: "brightness(0.82) saturate(1.15)",
                    }}
                    onLoad={() => setImgLoaded(true)}
                  />

                  {/* Image gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(7,26,26,0.9) 0%, rgba(7,26,26,0.15) 55%, transparent 100%)",
                    }}
                  />

                  {/* Bottom info card */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <div
                      className="rounded-2xl p-4 flex items-center gap-3"
                      style={{
                        background: "rgba(7,20,20,0.88)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(42,191,191,0.2)",
                      }}
                    >
                      <div
                        className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0"
                        style={{ border: "2px solid #2abfbf" }}
                      >
                        <img
                          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&q=80"
                          alt="Doctor"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-white">Dr. Fidelsy's Team</p>
                        <p style={{ color: "#7ddddd", fontSize: "11px" }}>
                          Senior Physiotherapist · 12+ yrs
                        </p>
                      </div>
                      <div
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold flex-shrink-0"
                        style={{ background: "rgba(42,191,191,0.15)", color: "#2abfbf" }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#2abfbf]"
                          style={{ animation: "pulse 2s infinite" }}
                        />
                        Available
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating stat cards */}
                <div
                  className="absolute rounded-2xl p-4 hidden lg:flex flex-col items-center gap-1 shadow-2xl"
                  style={{
                    left: "-28px", top: "60px",
                    background: "rgba(7,20,20,0.92)",
                    border: "1px solid rgba(42,191,191,0.2)",
                    backdropFilter: "blur(16px)",
                    minWidth: "100px",
                  }}
                >
                  <span className="text-2xl font-bold text-white">12+</span>
                  <span className="text-center font-medium leading-tight" style={{ color: "#7ddddd", fontSize: "10px" }}>
                    Years of<br />Excellence
                  </span>
                </div>

                <div
                  className="absolute rounded-2xl p-4 hidden lg:flex flex-col items-center gap-1 shadow-2xl"
                  style={{
                    right: "-28px", top: "100px",
                    background: "rgba(7,20,20,0.92)",
                    border: "1px solid rgba(42,191,191,0.2)",
                    backdropFilter: "blur(16px)",
                    minWidth: "100px",
                  }}
                >
                  <span className="text-2xl font-bold text-white">98%</span>
                  <span className="text-center font-medium leading-tight" style={{ color: "#7ddddd", fontSize: "10px" }}>
                    Patient<br />Satisfaction
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ── STATS BAR ── */}
        <div
          className="relative z-10"
          style={{ borderTop: "1px solid rgba(42,191,191,0.12)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map(({ value, label, icon: Icon }, idx) => (
                <div
                  key={label}
                  className="flex items-center gap-4 px-6 py-6 transition-all duration-300 hover:bg-white/[0.025] cursor-default"
                  style={{
                    borderRight: idx < 3 ? "1px solid rgba(42,191,191,0.1)" : "none",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(42,191,191,0.12)" }}
                  >
                    <Icon size={18} style={{ color: "#2abfbf" }} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-xl leading-none">{value}</p>
                    <p className="font-medium mt-1" style={{ color: "#7ddddd", fontSize: "11px" }}>{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}