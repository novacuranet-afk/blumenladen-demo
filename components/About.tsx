"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { business } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28" style={{ backgroundColor: "#F0F5F0" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="Blütenreich Floristin bei der Arbeit"
                fill
                className="object-cover"
              />
            </div>
            {/* Accent badge */}
            <div
              className="absolute -bottom-5 -right-5 rounded-xl px-6 py-4 shadow-lg"
              style={{ backgroundColor: "#E8A0A8" }}
            >
              <p className="font-[family-name:var(--font-lora)] italic text-3xl font-bold text-white leading-none">
                ♡
              </p>
              <p className="text-white text-xs mt-1 font-medium">mit Liebe gemacht</p>
            </div>
          </motion.div>

          {/* Text right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-xs tracking-[0.2em] uppercase mb-4 font-medium"
              style={{ color: "#3D7A3D" }}
            >
              Über uns
            </p>
            <h2
              className="font-[family-name:var(--font-lora)] italic text-4xl md:text-5xl font-semibold text-[#1C1C1C] leading-tight mb-6"
            >
              Blumen mit Seele
            </h2>
            <div className="space-y-4 text-[#1C1C1C]/65 leading-relaxed">
              <p>
                Blütenreich ist mehr als ein Blumenladen — es ist ein Ort, an dem Momente
                entstehen. Seit der Eröffnung in Heidelberg steht unser Team täglich früh
                auf, um die frischesten Blumen vom Großmarkt zu holen und daraus etwas
                Besonderes zu schaffen.
              </p>
              <p>
                Ob ein schneller Strauß für den besten Freund, aufwendige Hochzeitsblumen
                oder würdevolle Trauerfloristik — wir nehmen uns die Zeit, zuzuhören und
                zu verstehen, was wirklich gebraucht wird.
              </p>
              <p>
                Jeder Strauß ist ein Unikat. Und jeder Moment verdient das Schönste.
              </p>
            </div>

            {/* Values */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {business.values.map((v) => (
                <div
                  key={v.title}
                  className="bg-white rounded-lg p-5"
                >
                  <div className="text-2xl mb-3">{v.icon}</div>
                  <h3
                    className="font-semibold text-sm mb-1"
                    style={{ color: "#3D7A3D" }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/50">{v.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
