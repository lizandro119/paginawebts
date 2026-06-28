/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import PaymentMethods from "./components/PaymentMethods";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const sections = ["inicio", "productos", "nosotros", "elegirnos", "galeria", "contacto"];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-white selection:text-black antialiased overflow-x-hidden">
      {/* Fixed Sticky Header Navigation */}
      <Header activeSection={activeSection} />

      {/* Main Sections */}
      <main id="main-content">
        {/* Hero Section */}
        <Hero />

        {/* Products Grid Section */}
        <Products />

        {/* Nosotros / Story Section */}
        <AboutUs />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Trust Payments Badge Section */}
        <PaymentMethods />

        {/* Clothes Action Gallery */}
        <Gallery />

        {/* Contact info, Map, and Custom WhatsApp Quotation Calculator */}
        <Contact />
      </main>

      {/* Footer Sitemap */}
      <Footer />

      {/* Sticky Floating CTAs (WhatsApp & Back-to-Top) */}
      <WhatsAppButton />
    </div>
  );
}
