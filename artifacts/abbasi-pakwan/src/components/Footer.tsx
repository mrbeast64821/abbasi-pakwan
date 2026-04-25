import { Link } from "wouter";
import { Phone, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import CalligraphySign from "./cinematic/CalligraphySign";

export default function Footer() {
  return (
    <footer className="bg-[#3D0000] text-yellow-100">
      {/* Gold top border */}
      <div className="h-1 bg-gradient-to-r from-yellow-800 via-yellow-400 to-yellow-800" />

      {/* Auto-writing Ustad signature */}
      <div className="bg-gradient-to-b from-[#3D0000] to-[#2a0000] py-10 px-4 border-b border-yellow-900/40 flex flex-col items-center">
        <p className="text-yellow-400/70 text-xs tracking-[0.4em] uppercase mb-3">Sealed by the Ustad</p>
        <CalligraphySign className="max-w-md" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">A</span>
              </div>
              <div>
                <div className="text-yellow-400 font-serif font-bold text-lg leading-tight">
                  Abbasi Pakwan Center
                </div>
                <div className="text-yellow-200/60 text-xs tracking-widest">KAHUTA</div>
              </div>
            </div>
            <p className="text-yellow-200/70 text-sm leading-relaxed mb-4">
              Fresh, Hygienic Pakistani Food & Professional Catering Services — serving the community with love since years.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-yellow-900/40 hover:bg-yellow-500/30 flex items-center justify-center transition-colors"
              >
                <Facebook size={16} className="text-yellow-400" />
              </a>
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-yellow-900/40 hover:bg-yellow-500/30 flex items-center justify-center transition-colors"
              >
                <Instagram size={16} className="text-yellow-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-yellow-400 font-serif font-semibold text-base mb-4 pb-2 border-b border-yellow-800/50">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Digital Menu" },
                { href: "/services", label: "Our Services" },
                { href: "/gallery", label: "Gallery" },
                { href: "/booking", label: "Book / Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-yellow-200/70 hover:text-yellow-400 text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="text-yellow-600 text-xs">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-yellow-400 font-serif font-semibold text-base mb-4 pb-2 border-b border-yellow-800/50">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-yellow-500 mt-0.5 shrink-0" />
                <span className="text-yellow-200/70 text-sm leading-relaxed">
                  Kallar Bypass Rd, opposite Boys High School ground, Kahuta, 47330
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-yellow-500 shrink-0" />
                <a
                  href="tel:03424235740"
                  className="text-yellow-200/70 hover:text-yellow-400 text-sm transition-colors"
                >
                  0342-4235740
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-yellow-500 shrink-0" />
                <div className="text-yellow-200/70 text-sm">
                  <div>Open: 7 AM – 8 PM Daily</div>
                  <div className="text-yellow-300/50 text-xs">Delivery: 9 AM – 5 PM</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours & CTA */}
          <div>
            <h3 className="text-yellow-400 font-serif font-semibold text-base mb-4 pb-2 border-b border-yellow-800/50">
              Order Now
            </h3>
            <p className="text-yellow-200/70 text-sm mb-4">
              Call or WhatsApp us to place your order for delivery or dine-in.
            </p>
            <a
              href="https://wa.me/923424235740"
              data-testid="link-whatsapp-footer"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold text-sm px-4 py-3 rounded-lg transition-colors w-full mb-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Order
            </a>
            <a
              href="tel:03424235740"
              data-testid="link-call-footer"
              className="flex items-center justify-center gap-2 border border-yellow-600 text-yellow-400 hover:bg-yellow-500/10 font-semibold text-sm px-4 py-3 rounded-lg transition-colors w-full"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-yellow-900/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-yellow-200/40 text-xs">
            © {new Date().getFullYear()} Abbasi Pakwan Center Kahuta. All rights reserved.
          </p>
          <p className="text-yellow-200/40 text-xs">
            Under Ustad Saleem Abbasi & Chef Ustad Muhammad Shakoor Khan
          </p>
        </div>
      </div>
    </footer>
  );
}
