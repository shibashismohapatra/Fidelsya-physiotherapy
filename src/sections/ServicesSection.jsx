import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "916372569846";

const services = [
  {
    id: 1,
    title: "Back & Neck Pain Relief",
    tagline: "Restore your spine, reclaim your day",
    desc: "Targeted manual therapy and exercise programs for chronic and acute spinal conditions — slipped disc, sciatica, cervical pain, and more.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&q=80",
    accent: "#2abfbf",
    badge: "Most Popular",
    whatsapp: "Hello! I'd like to book an appointment for Back & Neck Pain treatment. Please share your available slots.",
  },
  {
    id: 2,
    title: "Sports Injury Rehab",
    tagline: "Get back in the game, stronger",
    desc: "Advanced sports rehab for athletes — ACL tears, shoulder injuries, ankle sprains, and performance recovery programs tailored for your sport.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80",
    accent: "#1a9999",
    badge: "Athletes",
    whatsapp: "Hello! I'd like to book an appointment for Sports Injury Rehabilitation. Please share your available slots.",
  },
  {
    id: 3,
    title: "Post-Surgical Recovery",
    tagline: "Heal faster, move better",
    desc: "Structured rehabilitation after knee replacement, hip surgery, or spinal procedures — scientifically designed to restore full function safely.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80",
    accent: "#158080",
    badge: "Surgery Care",
    whatsapp: "Hello! I'd like to book a Post-Surgery Rehabilitation session. Please share your available slots.",
  },
  {
    id: 4,
    title: "Dry Needling Therapy",
    tagline: "Release tension, eliminate pain",
    desc: "Precision dry needling to deactivate trigger points, relieve chronic muscle pain, and restore natural movement patterns in stubborn areas.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=500&q=80",
    accent: "#0d6666",
    badge: "Advanced",
    whatsapp: "Hello! I'd like to book a Dry Needling Therapy session. Please share your available slots.",
  },
  {
    id: 5,
    title: "Geriatric Physiotherapy",
    tagline: "Gentle care for golden years",
    desc: "Compassionate, evidence-based physiotherapy for older adults — improving balance, preventing falls, managing arthritis and post-stroke recovery.",
    image: "https://images.unsplash.com/photo-1573883430697-4c3479aae6b9?w=500&q=80",
    accent: "#2abfbf",
    badge: "Senior Care",
    whatsapp: "Hello! I'd like to book a Geriatric Physiotherapy session. Please share your available slots.",
  },
  {
    id: 6,
    title: "Home Visit Sessions",
    tagline: "Expert care at your doorstep",
    desc: "Can't travel? Our physiotherapists come to you. Professional home-visit sessions for post-surgery patients, elderly, or those with mobility limitations.",
    image: "https://images.unsplash.com/photo-1576765607924-3f7b8410a787?w=500&q=80",
    accent: "#1a9999",
    badge: "Home Care",
    whatsapp: "Hello! I'd like to enquire about a Home Visit Physiotherapy Session. Please share details and availability.",
  },
];

export default function ServicesSection() {
  const [hovered, setHovered] = useState(null);

  const bookService = (msg) => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-64 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, #f0fafa, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
            style={{ background: "#e8f8f8", color: "#1a9999" }}
          >
            Our Services
          </span>
          <h2
            className="font-bold text-gray-900 mb-4"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
            }}
          >
            World-Class Physiotherapy,
            <br />
            <span style={{ color: "#2abfbf" }}>Right Here in Odisha</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Evidence-based treatments by certified experts. Book on WhatsApp — we respond in under 5 minutes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500"
              style={{
                boxShadow: hovered === service.id
                  ? "0 24px 64px rgba(42,191,191,0.18), 0 8px 24px rgba(0,0,0,0.1)"
                  : "0 4px 20px rgba(0,0,0,0.07)",
                transform: hovered === service.id ? "translateY(-6px)" : "translateY(0)",
                border: "1px solid",
                borderColor: hovered === service.id ? "rgba(42,191,191,0.3)" : "rgba(0,0,0,0.06)",
              }}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: "200px" }}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                  style={{
                    transform: hovered === service.id ? "scale(1.08)" : "scale(1)",
                    filter: "brightness(0.88) saturate(1.1)",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.55) 100%)",
                  }}
                />
                <div className="absolute top-3 left-3">
                  <span
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white uppercase tracking-wider"
                    style={{ background: service.accent }}
                  >
                    {service.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 bg-white">
                <p className="text-xs font-semibold mb-1" style={{ color: service.accent }}>
                  {service.tagline}
                </p>
                <h3 className="font-bold text-gray-900 mb-2 text-base leading-tight">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.desc}</p>

                <button
                  onClick={() => bookService(service.whatsapp)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
                  style={{
                    background: hovered === service.id ? service.accent : "#f0fafa",
                    color: hovered === service.id ? "#fff" : service.accent,
                  }}
                >
                  <svg viewBox="0 0 32 32" fill="currentColor" width="15" height="15">
                    <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.651 4.797 1.784 6.817L2 30l7.41-1.746A13.93 13.93 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm0 25.452a11.41 11.41 0 01-5.816-1.594l-.416-.247-4.397 1.036 1.065-4.272-.272-.44A11.42 11.42 0 014.55 16.003c0-6.32 5.133-11.452 11.453-11.452S27.45 9.683 27.45 16.003 22.323 27.452 16.003 27.452zm6.273-8.57c-.344-.172-2.03-1.002-2.344-1.115-.314-.113-.543-.172-.772.172-.23.344-.886 1.115-1.086 1.344-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.765-1.706-1.022-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.702.155-.154.344-.4.516-.6.172-.2.23-.344.344-.572.114-.23.057-.43-.029-.602-.086-.172-.772-1.86-1.058-2.548-.279-.67-.562-.58-.772-.59l-.657-.01c-.23 0-.6.085-.915.43-.314.343-1.2 1.172-1.2 2.858s1.229 3.315 1.4 3.544c.172.23 2.42 3.695 5.865 5.18.82.354 1.46.565 1.96.723.823.261 1.572.224 2.164.136.66-.099 2.03-.83 2.315-1.633.286-.802.286-1.49.2-1.633-.085-.143-.314-.23-.657-.4z" />
                  </svg>
                  Book on WhatsApp
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-semibold text-sm px-7 py-3.5 rounded-full transition-all duration-300"
            style={{ border: "2px solid #2abfbf", color: "#1a9999" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#2abfbf"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1a9999"; }}
          >
            View All Services <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}