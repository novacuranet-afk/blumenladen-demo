"use client";

import { Phone, MapPin, Clock, AtSign } from "lucide-react";
import { business } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28" style={{ backgroundColor: "#FAFAF7" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-xs tracking-[0.2em] uppercase mb-3 font-medium"
            style={{ color: "#3D7A3D" }}
          >
            Besuchen Sie uns
          </p>
          <h2
            className="font-[family-name:var(--font-lora)] italic text-4xl md:text-5xl font-semibold text-[#1C1C1C]"
          >
            Kontakt & Anfahrt
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <MapPin size={20} className="shrink-0 mt-0.5" style={{ color: "#3D7A3D" }} />
              <div>
                <h3 className="font-semibold text-[#1C1C1C] mb-1">Adresse</h3>
                <address className="not-italic text-[#1C1C1C]/60 text-sm leading-relaxed">
                  {business.address}
                </address>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone size={20} className="shrink-0 mt-0.5" style={{ color: "#3D7A3D" }} />
              <div>
                <h3 className="font-semibold text-[#1C1C1C] mb-1">Telefon</h3>
                <a
                  href={`tel:${business.phone.replace(/\s/g, "")}`}
                  className="text-sm transition-colors"
                  style={{ color: "#1C1C1C" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#3D7A3D")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#1C1C1C")}
                >
                  {business.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock size={20} className="shrink-0 mt-0.5" style={{ color: "#3D7A3D" }} />
              <div>
                <h3 className="font-semibold text-[#1C1C1C] mb-2">Öffnungszeiten</h3>
                <table className="text-sm">
                  <tbody>
                    {business.hours.map((h) => (
                      <tr key={h.day}>
                        <td className="pr-6 py-0.5 text-[#1C1C1C]/60 font-medium">{h.day}</td>
                        <td
                          className="py-0.5 font-medium"
                          style={{
                            color: h.time === "Geschlossen" ? "#9CA3AF" : "#1C1C1C",
                          }}
                        >
                          {h.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-4">
              <AtSign size={20} className="shrink-0 mt-0.5" style={{ color: "#3D7A3D" }} />
              <div>
                <h3 className="font-semibold text-[#1C1C1C] mb-1">Instagram</h3>
                <a
                  href={`https://instagram.com/${business.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#1C1C1C]/60 hover:text-[#3D7A3D] transition-colors"
                >
                  @{business.instagram}
                </a>
              </div>
            </div>

            <a
              href={`tel:${business.phone.replace(/\s/g, "")}`}
              className="inline-block px-8 py-3.5 text-white font-medium rounded transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#3D7A3D" }}
            >
              Jetzt anrufen
            </a>
          </div>

          {/* Map */}
          <div className="rounded-xl overflow-hidden h-80 lg:h-auto min-h-[320px]">
            <iframe
              title="Blütenreich Standort"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2596.5!2d8.699!3d49.413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4797c0!2sSofienstra%C3%9Fe+8%2C+69115+Heidelberg!5e0!3m2!1sde!2sde!4v1234567891"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
