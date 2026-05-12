import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Globe, Facebook, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a2e2e] text-gray-300 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="mb-3">
              <span className="text-[#2abfbf] font-bold text-2xl font-heading block">
                Fidelsya
              </span>
              <span className="text-gray-400 text-xs tracking-widest uppercase">
                Physiotherapy
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Personalized treatments to restore mobility, reduce pain, and
              enhance your quality of life.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#2abfbf] flex items-center justify-center text-white text-xs font-bold hover:bg-[#1a9999] transition"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#2abfbf] flex items-center justify-center text-white text-xs font-bold hover:bg-[#1a9999] transition"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#2abfbf] flex items-center justify-center text-white text-xs font-bold hover:bg-[#1a9999] transition"
                aria-label="LinkedIn"
              >
                li
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#2abfbf] flex items-center justify-center text-white text-xs font-bold hover:bg-[#1a9999] transition"
                aria-label="Twitter/X"
              >
                x
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-base">Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Back and Neck Pain Relief",
                "Therapy & Dry Needling",
                "Post-Surgical Recovery",
                "Geriatric Physiotherapy",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="hover:text-[#2abfbf] transition"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-base">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", path: "/" },
                { label: "About", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Our Team", path: "/our-team" },
                { label: "FAQs", path: "/faqs" },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="hover:text-[#2abfbf] transition"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-base">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-[#2abfbf] mt-0.5 flex-shrink-0" />
                <span>123/A, School Road, Texas</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-[#2abfbf] flex-shrink-0" />
                <a href="tel:+916372569846" className="hover:text-[#2abfbf] transition">
                  (1233) 254-1564
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-[#2abfbf] flex-shrink-0" />
                <a href="mailto:helloFidelsya@gmail.com" className="hover:text-[#2abfbf] transition">
                  helloFidelsya@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe size={15} className="text-[#2abfbf] flex-shrink-0" />
                <a href="https://www.Fidelsya.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2abfbf] transition">
                  www.Fidelsya.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-5 text-center text-xs text-gray-500">
          © 2025 Fidelsya Physiotherapy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}