import React, { useState } from "react";
import { X, ChevronRight } from "lucide-react";

const WHATSAPP_NUMBER = "916372569846"; // 👈 APNA NUMBER YAHAN DAAL DO

const services = [
  { id: 1, name: "Back & Neck Pain", emoji: "🦴", msg: "Hello! I'd like to book an appointment for *Back & Neck Pain* treatment at Fidelsy Physiotherapy. Please share your available slots." },
  { id: 2, name: "Sports Injury", emoji: "🏃", msg: "Hello! I'd like to book an appointment for *Sports Injury* treatment at Fidelsy Physiotherapy. Please share your available slots." },
  { id: 3, name: "Post-Surgery Rehab", emoji: "🏥", msg: "Hello! I'd like to book an appointment for *Post-Surgery Rehabilitation* at Fidelsy Physiotherapy. Please share your available slots." },
  { id: 4, name: "Dry Needling Therapy", emoji: "💉", msg: "Hello! I'd like to book an appointment for *Dry Needling Therapy* at Fidelsy Physiotherapy. Please share your available slots." },
  { id: 5, name: "Geriatric Physiotherapy", emoji: "👴", msg: "Hello! I'd like to book an appointment for *Geriatric Physiotherapy* at Fidelsy Physiotherapy. Please share your available slots." },
  { id: 6, name: "Knee / Joint Pain", emoji: "🦵", msg: "Hello! I'd like to book an appointment for *Knee / Joint Pain* treatment at Fidelsy Physiotherapy. Please share your available slots." },
  { id: 7, name: "Home Visit Session", emoji: "🏠", msg: "Hello! I'd like to enquire about a *Home Visit Physiotherapy Session* from Fidelsy Physiotherapy. Please let me know the details and cost." },
  { id: 8, name: "Not Sure / Ask First", emoji: "💬", msg: "Hello! I'd like to know more about the physiotherapy services at Fidelsy Physiotherapy before booking. Can you help me understand which treatment would be best for me?" },
];

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  const bookService = (service) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(service.msg)}`;
    window.open(url, "_blank");
    setOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Floating Panel */}
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#25D366] to-[#128C7E] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 32 32" fill="white" width="22" height="22">
                  <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.651 4.797 1.784 6.817L2 30l7.41-1.746A13.93 13.93 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm0 25.452a11.41 11.41 0 01-5.816-1.594l-.416-.247-4.397 1.036 1.065-4.272-.272-.44A11.42 11.42 0 014.55 16.003c0-6.32 5.133-11.452 11.453-11.452S27.45 9.683 27.45 16.003 22.323 27.452 16.003 27.452zm6.273-8.57c-.344-.172-2.03-1.002-2.344-1.115-.314-.113-.543-.172-.772.172-.23.344-.886 1.115-1.086 1.344-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.765-1.706-1.022-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.702.155-.154.344-.4.516-.6.172-.2.23-.344.344-.572.114-.23.057-.43-.029-.602-.086-.172-.772-1.86-1.058-2.548-.279-.67-.562-.58-.772-.59l-.657-.01c-.23 0-.6.085-.915.43-.314.343-1.2 1.172-1.2 2.858s1.229 3.315 1.4 3.544c.172.23 2.42 3.695 5.865 5.18.82.354 1.46.565 1.96.723.823.261 1.572.224 2.164.136.66-.099 2.03-.83 2.315-1.633.286-.802.286-1.49.2-1.633-.085-.143-.314-.23-.657-.4z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm">Book via WhatsApp</p>
                <p className="text-white/70 text-[11px]">Select your service below</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Service List */}
          <div className="p-3 max-h-96 overflow-y-auto">
            <p className="text-xs text-gray-400 font-medium px-2 py-2 uppercase tracking-wider">
              Which service do you need?
            </p>
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => bookService(service)}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left hover:bg-green-50 transition-all duration-150 group"
              >
                <span className="text-xl w-8 flex-shrink-0">{service.emoji}</span>
                <span className="flex-1 text-sm font-medium text-gray-700 group-hover:text-[#128C7E]">
                  {service.name}
                </span>
                <ChevronRight size={14} className="text-gray-300 group-hover:text-[#25D366] group-hover:translate-x-0.5 transition-all" />
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-center text-[11px] text-gray-400">
              ⚡ We reply within <strong className="text-gray-600">5 minutes</strong>
            </p>
          </div>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${
          open
            ? "bg-gray-600 px-4 py-3.5"
            : "bg-[#25D366] hover:bg-[#1ebe5d] px-5 py-3.5"
        }`}
        title="Book on WhatsApp"
      >
        {open ? (
          <X size={22} />
        ) : (
          <>
            <svg viewBox="0 0 32 32" fill="white" width="24" height="24">
              <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.651 4.797 1.784 6.817L2 30l7.41-1.746A13.93 13.93 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm0 25.452a11.41 11.41 0 01-5.816-1.594l-.416-.247-4.397 1.036 1.065-4.272-.272-.44A11.42 11.42 0 014.55 16.003c0-6.32 5.133-11.452 11.453-11.452S27.45 9.683 27.45 16.003 22.323 27.452 16.003 27.452zm6.273-8.57c-.344-.172-2.03-1.002-2.344-1.115-.314-.113-.543-.172-.772.172-.23.344-.886 1.115-1.086 1.344-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.765-1.706-1.022-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.702.155-.154.344-.4.516-.6.172-.2.23-.344.344-.572.114-.23.057-.43-.029-.602-.086-.172-.772-1.86-1.058-2.548-.279-.67-.562-.58-.772-.59l-.657-.01c-.23 0-.6.085-.915.43-.314.343-1.2 1.172-1.2 2.858s1.229 3.315 1.4 3.544c.172.23 2.42 3.695 5.865 5.18.82.354 1.46.565 1.96.723.823.261 1.572.224 2.164.136.66-.099 2.03-.83 2.315-1.633.286-.802.286-1.49.2-1.633-.085-.143-.314-.23-.657-.4z" />
            </svg>
            <span className="text-sm font-semibold">Book Now</span>
          </>
        )}
      </button>
    </>
  );
}