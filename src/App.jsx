import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import WelcomePopup from "./components/WelcomePopup";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import OurTeam from "./pages/OurTeam";
import FAQs from "./pages/FAQs";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Reviews from "./pages/Reviews";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <WelcomePopup />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}