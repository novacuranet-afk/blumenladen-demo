"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { business } from "@/lib/data";

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28" style={{ backgroundColor: "#F0F5F0" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-xs tracking-[0.2em] uppercase mb-3 font-medium"
            style={{ color: "#3D7A3D" }}
          >
            Was unsere Kunden sagen
          </p>
          <h2
            className="font-[family-name:var(--font-lora)] italic text-4xl md:text-5xl font-semibold text-[#1C1C1C]"
          >
            Bewertungen
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="#E8A0A8" stroke="#E8A0A8" />
              ))}
            </div>
            <span className="text-[#1C1C1C] font-semibold">{business.rating} / 5</span>
            <span className="text-[#1C1C1C]/50 text-sm">({business.reviews} Bewertungen)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {business.testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-xl p-7 shadow-sm"
            >
              <div className="flex mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} size={14} fill="#E8A0A8" stroke="#E8A0A8" />
                ))}
              </div>
              <blockquote className="text-[#1C1C1C]/65 text-sm leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <p className="font-semibold text-sm text-[#1C1C1C]">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
