import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Digital Menu" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Book Now" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#6B0000] shadow-lg"
          : "bg-gradient-to-b from-black/70 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-serif font-bold text-lg">A</span>
            </div>
            <div>
              <div className="text-yellow-400 font-serif font-bold text-base lg:text-lg leading-tight">
                Abbasi Pakwan
              </div>
              <div className="text-yellow-200/80 text-xs tracking-widest uppercase">
                Kahuta
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-200 ${
                  location === link.href
                    ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                    : "text-yellow-100 hover:text-yellow-400 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Call Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:03424235740"
              data-testid="link-call-now"
              className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold text-sm px-4 py-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Phone size={15} />
              0342-4235740
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            data-testid="button-menu-toggle"
            className="lg:hidden text-yellow-200 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-[#6B0000] border-t border-yellow-800/30 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 text-sm font-medium border-b border-yellow-900/30 transition-all ${
                  location === link.href
                    ? "text-yellow-400 bg-yellow-500/10"
                    : "text-yellow-100 hover:text-yellow-400 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 pt-4">
              <a
                href="tel:03424235740"
                data-testid="link-call-mobile"
                className="flex items-center justify-center gap-2 bg-yellow-500 text-black font-semibold text-sm px-4 py-3 rounded-full w-full"
              >
                <Phone size={15} />
                Call: 0342-4235740
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
