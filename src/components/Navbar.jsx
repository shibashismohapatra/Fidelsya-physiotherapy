import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import useAppStore from "../store/useAppStore";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Our Team", path: "/our-team" },
  { label: "FAQs", path: "/faqs" },
  { label: "Blog", path: "/blog" },
  {
    label: "Reviews",
    path: "/reviews",
    badge: "⭐", // small star badge to attract attention
  },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const location = useLocation();
  const { mobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useAppStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    closeMobileMenu();
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/90 backdrop-blur"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none">
            <span className="text-[#2abfbf] font-bold text-xl tracking-tight font-heading">
              F i d e l s y a
            </span>
            <span className="text-gray-500 text-[10px] tracking-[0.2em] uppercase font-body">
              Physiotherapy
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium transition-colors flex items-center gap-1 ${
                  location.pathname === link.path
                    ? "text-[#2abfbf]"
                    : "text-gray-600 hover:text-[#2abfbf]"
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="text-[10px] leading-none">{link.badge}</span>
                )}
                {link.path === "/reviews" && location.pathname !== "/reviews" && (
                  <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-[#2abfbf] rounded-full animate-pulse"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Phone Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+916372569846"
              className="flex items-center gap-2 bg-[#2abfbf] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#1a9999] transition"
            >
              <Phone size={14} />
              +91 63725 69846
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button className="md:hidden text-gray-600" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-2 py-2.5 text-sm font-medium border-b border-gray-50 ${
                location.pathname === link.path
                  ? "text-[#2abfbf]"
                  : "text-gray-600"
              }`}
            >
              {link.label}
              {link.badge && <span className="text-[11px]">{link.badge}</span>}
              {link.path === "/reviews" && (
                <span className="ml-auto text-[10px] bg-[#e8f8f8] text-[#2abfbf] px-2 py-0.5 rounded-full font-semibold">
                  New
                </span>
              )}
            </Link>
          ))}

          <a
            href="tel:+916372569846"
            className="mt-3 flex items-center gap-2 bg-[#2abfbf] text-white px-4 py-2 rounded-full text-sm font-semibold w-fit"
          >
            <Phone size={14} />
            +91 63725 69846
          </a>
        </div>
      )}
    </nav>
  );
}