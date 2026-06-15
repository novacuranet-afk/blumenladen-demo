"use client";

import Image from "next/image";
import { Star, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { business } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1487530811015-780780169c58?w=1920&q=85"
          alt="Blütenreich Blumenladen Heidelberg"
          fill
          priority
          className="object-cover"
        />
        {/* Light overlay from left */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-white/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Label */}
          <p
            className="text-xs md:text-sm tracking-[0.25em] font-medium mb-6 uppercase"
            style={{ color: "#3D7A3D" }}
          >
            Blumenladen & Floristik · Heidelberg
          </p>

          {/* H1 */}
          <h1
            className="font-[family-name:var(--font-lora)] italic text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.15] text-[#1C1C1C] mb-6"
          >
            Weil jeder Moment
            <br />
            <span style={{ color: "#3D7A3D" }}>einen Strauß</span>
            <br />
            verdient.
          </h1>

          <p className="text-[#1C1C1C]/65 mb-8 text-lg leading-relaxed">
            {business.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-8">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.floor(business.rating) ? "#E8A0A8" : "none"}
                  stroke="#E8A0A8"
                />
              ))}
            </div>
            <span className="text-[#1C1C1C] font-semibold">{business.rating}</span>
            <span className="text-[#1C1C1C]/50 text-sm">({business.reviews} Bewertungen)</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="px-8 py-3.5 text-white font-medium rounded transition-opacity hover:opacity-90 text-center"
              style={{ backgroundColor: "#3D7A3D" }}
            >
              Leistungen ansehen
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 border-2 font-medium rounded hover:bg-[#3D7A3D]/5 transition-colors text-center"
              style={{ borderColor: "#3D7A3D", color: "#3D7A3D" }}
            >
              Kontakt aufnehmen
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#3D7A3D]/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
