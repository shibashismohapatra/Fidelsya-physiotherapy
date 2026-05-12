import React, { useState, useEffect } from "react";
import { X, Calendar, Phone, Gift, Clock, ChevronRight } from "lucide-react";

const WHATSAPP_NUMBER = "916372569846";

export default function WelcomePopup() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    // Show popup after 1.5s, once per session
    const shown = sessionStorage.getItem("popupShown");
    if (!shown) {
      const t = setTimeout(() => {
        setVisible(true);
        sessionStorage.setItem("popupShown", "true");
      }, 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const close = () => {
    setClosing(true);
    setTimeout(() => setVisible(false), 300);
  };

  const bookNow = () => {
    const msg = encodeURIComponent(
      "Hello! I saw your FREE first consultation offer on the website. I'd like to book my appointment. Please share your available slots."
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    close();
  };

  if (!visible) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{
          background: "rgba(4,14,14,0.75)",
          backdropFilter: "blur(6px)",
          animation: closing ? "fadeOut 0.3s ease forwards" : "fadeIn 0.4s ease forwards",
        }}
        onClick={close}
      >
        <style>{`
          @keyframes fadeIn  { from { opacity:0 } to { opacity:1 } }
          @keyframes fadeOut { from { opacity:1 } to { opacity:0 } }
          @keyframes slideUp {
            from { opacity:0; transform: translateY(40px) scale(0.97); }
            to   { opacity:1; transform: translateY(0) scale(1); }
          }
          @keyframes slideDown {
            from { opacity:1; transform: translateY(0) scale(1); }
            to   { opacity:0; transform: translateY(30px) scale(0.97); }
          }
          @keyframes shimmer {
            0%   { background-position: -200% center; }
            100% { background-position:  200% center; }
          }
          .popup-badge {
            background: linear-gradient(90deg, #1a8888, #2abfbf, #7ddddd, #2abfbf, #1a8888);
            background-size: 200% auto;
            animation: shimmer 3s linear infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        `}</style>

        {/* Modal box */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md overflow-hidden rounded-3xl shadow-2xl"
          style={{
            background: "linear-gradient(145deg, #071f1f 0%, #0c2e2e 100%)",
            border: "1px solid rgba(42,191,191,0.25)",
            animation: closing ? "slideDown 0.3s ease forwards" : "slideUp 0.4s ease forwards",
            boxShadow: "0 0 60px rgba(42,191,191,0.15), 0 40px 80px rgba(0,0,0,0.7)",
          }}
        >
          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.5)",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
          >
            <X size={15} />
          </button>

          {/* Top image strip */}
          <div className="relative h-36 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1573883430697-4c3479aae6b9?w=600&q=80"
              alt="Physiotherapy"
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.55) saturate(1.2)" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to bottom, transparent 30%, #071f1f 100%)",
              }}
            />

            {/* Offer badge */}
            <div className="absolute top-4 left-5">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{ background: "rgba(42,191,191,0.2)", border: "1px solid rgba(42,191,191,0.4)" }}
              >
                <Gift size={12} style={{ color: "#2abfbf" }} />
                <span className="popup-badge">Limited Time Offer</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 pb-6 -mt-2">
            {/* Main offer text */}
            <div className="text-center mb-6">
              <h2
                className="font-bold leading-tight mb-2"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "1.8rem",
                  color: "#eef8f8",
                }}
              >
                Get Your{" "}
                <span style={{ color: "#2abfbf" }}>1st Consultation</span>
                <br />
                Absolutely FREE
              </h2>
              <p style={{ color: "#7a9898", fontSize: "13px", lineHeight: 1.6 }}>
                Book today and get a FREE assessment session (worth ₹500) with our senior physiotherapist.
              </p>
            </div>

            {/* Offer highlights */}
            <div
              className="rounded-2xl p-4 mb-5 space-y-2.5"
              style={{ background: "rgba(42,191,191,0.06)", border: "1px solid rgba(42,191,191,0.15)" }}
            >
              {[
                { icon: Gift,  text: "Free first consultation (₹500 waived)" },
                { icon: Clock, text: "Same-day appointment slots available" },
                { icon: Phone, text: "Reply within 5 minutes on WhatsApp" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(42,191,191,0.15)" }}
                  >
                    <Icon size={13} style={{ color: "#2abfbf" }} />
                  </div>
                  <span style={{ color: "#aacccc", fontSize: "12.5px", fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={bookNow}
              className="w-full flex items-center justify-center gap-3 font-bold py-4 rounded-2xl text-white text-sm transition-all duration-300 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                boxShadow: "0 8px 24px rgba(37,211,102,0.35)",
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 12px 32px rgba(37,211,102,0.5)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "0 8px 24px rgba(37,211,102,0.35)"}
            >
              <svg viewBox="0 0 32 32" fill="white" width="18" height="18">
                <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.651 4.797 1.784 6.817L2 30l7.41-1.746A13.93 13.93 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm0 25.452a11.41 11.41 0 01-5.816-1.594l-.416-.247-4.397 1.036 1.065-4.272-.272-.44A11.42 11.42 0 014.55 16.003c0-6.32 5.133-11.452 11.453-11.452S27.45 9.683 27.45 16.003 22.323 27.452 16.003 27.452zm6.273-8.57c-.344-.172-2.03-1.002-2.344-1.115-.314-.113-.543-.172-.772.172-.23.344-.886 1.115-1.086 1.344-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.765-1.706-1.022-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.702.155-.154.344-.4.516-.6.172-.2.23-.344.344-.572.114-.23.057-.43-.029-.602-.086-.172-.772-1.86-1.058-2.548-.279-.67-.562-.58-.772-.59l-.657-.01c-.23 0-.6.085-.915.43-.314.343-1.2 1.172-1.2 2.858s1.229 3.315 1.4 3.544c.172.23 2.42 3.695 5.865 5.18.82.354 1.46.565 1.96.723.823.261 1.572.224 2.164.136.66-.099 2.03-.83 2.315-1.633.286-.802.286-1.49.2-1.633-.085-.143-.314-.23-.657-.4z" />
              </svg>
              Claim Free Consultation on WhatsApp
              <ChevronRight size={16} />
            </button>

            {/* Dismiss */}
            <button
              onClick={close}
              className="w-full mt-3 text-center text-xs py-2 transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.25)" }}
              onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.25)"}
            >
              No thanks, I'll pay full price
            </button>
          </div>
        </div>
      </div>
    </>
  );
}