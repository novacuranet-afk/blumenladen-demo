"use client";

import { motion } from "framer-motion";
import { business } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28" style={{ backgroundColor: "#FAFAF7" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-xs tracking-[0.2em] uppercase mb-3 font-medium"
            style={{ color: "#3D7A3D" }}
          >
            Was wir anbieten
          </p>
          <h2
            className="font-[family-name:var(--font-lora)] italic text-4xl md:text-5xl font-semibold text-[#1C1C1C]"
          >
            Unsere Leistungen
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {business.services.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-lg p-6 border-l-4 hover:shadow-md transition-shadow"
              style={{ borderLeftColor: "#3D7A3D" }}
            >
              <h3
                className="font-[family-name:var(--font-lora)] text-lg font-semibold text-[#1C1C1C] mb-2"
              >
                {service.name}
              </h3>
              <p className="text-sm text-[#1C1C1C]/55 mb-3 leading-relaxed">{service.desc}</p>
              <span
                className="text-sm font-semibold"
                style={{ color: "#3D7A3D" }}
              >
                {service.price}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block px-8 py-3.5 text-white font-medium rounded transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#3D7A3D" }}
          >
            Individuelle Anfrage stellen
          </a>
        </div>
      </div>
    </section>
  );
}
