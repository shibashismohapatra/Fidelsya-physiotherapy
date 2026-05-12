import React from "react";
import { MapPin, Phone, Mail, Globe } from "lucide-react";

const WHATSAPP_NUMBER = "916372569846";
const WHATSAPP_MSG = encodeURIComponent("Hello! I'd like to get in touch with Flexiva Physiotherapy.");

export default function Contact() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#f0fafa]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">Contact</span>
          <h1 className="text-5xl font-bold font-heading text-gray-800 mt-2">Get In Touch</h1>
          <p className="text-gray-500 mt-3">We're here to help you heal. Reach out anytime.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {[
              { icon: MapPin, label: "Address", value: "123/A, School Road, Texas" },
              { icon: Phone, label: "Phone", value: "(1233) 254-1564" },
              { icon: Mail, label: "Email", value: "helloflexiva@gmail.com" },
              { icon: Globe, label: "Website", value: "www.flexiva.com" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm">
                <div className="w-10 h-10 bg-[#e8f8f8] rounded-xl flex items-center justify-center flex-shrink-0">
                  <c.icon size={18} className="text-[#2abfbf]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">{c.label}</div>
                  <div className="text-gray-800 font-medium mt-0.5">{c.value}</div>
                </div>
              </div>
            ))}
            
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-3.5 rounded-full font-semibold hover:bg-[#1ebe5d] transition w-fit"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="white" width="20" height="20">
                <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.651 4.797 1.784 6.817L2 30l7.41-1.746A13.93 13.93 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm6.273 19.882c-.344-.172-2.03-1.002-2.344-1.115-.314-.113-.543-.172-.772.172-.23.344-.886 1.115-1.086 1.344-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.765-1.706-1.022-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.702.155-.154.344-.4.516-.6.172-.2.23-.344.344-.572.114-.23.057-.43-.029-.602-.086-.172-.772-1.86-1.058-2.548-.279-.67-.562-.58-.772-.59l-.657-.01c-.23 0-.6.085-.915.43-.314.343-1.2 1.172-1.2 2.858s1.229 3.315 1.4 3.544c.172.23 2.42 3.695 5.865 5.18.82.354 1.46.565 1.96.723.823.261 1.572.224 2.164.136.66-.099 2.03-.83 2.315-1.633.286-.802.286-1.49.2-1.633-.085-.143-.314-.23-.657-.4z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Inquiry Form */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold font-heading text-gray-800 mb-6">Send us a Message</h2>
            <div className="space-y-4">
              {["Full Name", "Email Address", "Phone Number"].map((f) => (
                <div key={f}>
                  <label className="text-sm text-gray-500 mb-1 block">{f}</label>
                  <input
                    type="text"
                    placeholder={f}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2abfbf] transition"
                  />
                </div>
              ))}
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us how we can help..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2abfbf] transition resize-none"
                />
              </div>
              <button className="w-full bg-[#2abfbf] text-white py-3 rounded-full font-semibold hover:bg-[#1a9999] transition">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}