import { Phone, MapPin } from "lucide-react";
import { business } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/10" style={{ backgroundColor: "#1C2E1C" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Logo + desc */}
          <div>
            <p className="font-[family-name:var(--font-lora)] italic text-2xl font-semibold text-white mb-3">
              Blütenreich
            </p>
            <p className="text-sm text-white/50 leading-relaxed">
              {business.description}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Kontakt
            </h3>
            <div className="space-y-2 text-sm text-white/55">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <address className="not-italic">{business.address}</address>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a
                  href={`tel:${business.phone.replace(/\s/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {business.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Öffnungszeiten
            </h3>
            <table className="text-sm">
              <tbody>
                {business.hours.map((h) => (
                  <tr key={h.day}>
                    <td className="pr-5 py-0.5 text-white/55">{h.day}</td>
                    <td
                      className="py-0.5"
                      style={{ color: h.time === "Geschlossen" ? "#9CA3AF" : "white" }}
                    >
                      {h.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {currentYear} Blütenreich Heidelberg. Alle Rechte vorbehalten.
          </p>
          <p className="text-xs text-white/30">
            Demo-Website erstellt von{" "}
            <a href="https://novacura.net" className="hover:text-white/50 transition-colors">
              Novacura
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
