"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { business } from "@/lib/data";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Leistungen", href: "#services" },
    { label: "Über uns", href: "#about" },
    { label: "Bewertungen", href: "#reviews" },
    { label: "Kontakt", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <span
              className="font-[family-name:var(--font-lora)] italic text-xl md:text-2xl font-semibold"
              style={{ color: "#3D7A3D" }}
            >
              Blütenreich
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-[#1C1C1C]/70 hover:text-[#3D7A3D] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Phone + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${business.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm text-[#1C1C1C]/60 hover:text-[#3D7A3D] transition-colors"
            >
              <Phone size={14} />
              {business.phone}
            </a>
            <a
              href="#contact"
              className="px-4 py-2 text-sm font-medium rounded text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#3D7A3D" }}
            >
              Kontakt
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            style={{ color: "#3D7A3D" }}
            aria-label="Menü öffnen"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className="block text-[#1C1C1C]/70 hover:text-[#3D7A3D] transition-colors py-1"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 space-y-3">
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-[#1C1C1C]/60"
              >
                <Phone size={14} />
                {business.phone}
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block text-center px-4 py-2 text-sm font-medium rounded text-white"
                style={{ backgroundColor: "#3D7A3D" }}
              >
                Kontakt
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
