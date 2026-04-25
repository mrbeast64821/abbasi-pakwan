import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, LogIn } from "lucide-react";
import { useSound } from "@/components/cinematic/SoundProvider";
import { useAuthModal } from "@/components/cinematic/AuthModal";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Digital Menu" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Book Now" },
  { href: "/signup", label: "Royal Sign-Up" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { playHover, playClick, playGlitch, playBassDrop } = useSound();
  const { open: openAuth } = useAuthModal();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsOpen((v) => {
      const next = !v;
      if (next) playGlitch();
      else playClick();
      return next;
    });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#6B0000]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" data-testid="link-logo">
            <motion.div
              whileHover={{ scale: 1.1, rotate: -8 }}
              transition={{ type: "spring", stiffness: 400, damping: 12 }}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center shadow-md"
              style={{ boxShadow: "0 0 18px rgba(218,165,32,0.4)" }}
            >
              <span className="text-white font-serif font-bold text-lg">A</span>
            </motion.div>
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
            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <motion.span
                    onMouseEnter={playHover}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className={`relative inline-flex px-4 py-2 rounded-md text-sm font-medium tracking-wide cursor-pointer overflow-hidden glitch-link ${
                      isActive
                        ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                        : "text-yellow-100 hover:text-yellow-300"
                    }`}
                    data-text={link.label}
                  >
                    {link.label}
                  </motion.span>
                </Link>
              );
            })}
          </div>

          {/* Right cluster: Sign-in + Call */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              onClick={() => openAuth("login")}
              onMouseEnter={playHover}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              data-testid="button-signin-nav"
              className="flex items-center gap-2 text-yellow-200 hover:text-yellow-300 text-sm font-medium px-3 py-2 rounded-full border border-yellow-500/30 hover:border-yellow-400 hover:bg-yellow-500/10 transition-colors"
            >
              <LogIn size={14} />
              Sign In
            </motion.button>
            <motion.a
              href="tel:03424235740"
              onMouseEnter={playHover}
              onClick={playBassDrop}
              whileHover={{ scale: 1.06, rotate: -1 }}
              whileTap={{ scale: 0.95 }}
              data-testid="link-call-now"
              className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold text-sm px-4 py-2 rounded-full shadow-md"
              style={{ boxShadow: "0 0 18px rgba(218,165,32,0.45)" }}
            >
              <Phone size={15} />
              0342-4235740
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <motion.button
            data-testid="button-menu-toggle"
            whileTap={{ scale: 0.85, rotate: 90 }}
            className="lg:hidden text-yellow-200 p-2"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu — shatter / blur slide-in */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -20, filter: "blur(12px)", clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(10px)", clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-[#6B0000]/95 backdrop-blur-md border-t border-yellow-800/30 pb-4 overflow-hidden"
              style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.6)" }}
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30, rotate: -2 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`block px-4 py-3 text-sm font-medium border-b border-yellow-900/30 transition-all glitch-link ${
                      location === link.href
                        ? "text-yellow-400 bg-yellow-500/10"
                        : "text-yellow-100 hover:text-yellow-400 hover:bg-white/5"
                    }`}
                    data-text={link.label}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="px-4 pt-4 space-y-3"
              >
                <button
                  onClick={() => {
                    setIsOpen(false);
                    openAuth("login");
                  }}
                  data-testid="button-signin-mobile"
                  className="flex items-center justify-center gap-2 w-full text-yellow-200 border border-yellow-500/40 hover:bg-yellow-500/10 font-medium text-sm px-4 py-3 rounded-full"
                >
                  <LogIn size={15} />
                  Sign In / Create Account
                </button>
                <a
                  href="tel:03424235740"
                  data-testid="link-call-mobile"
                  className="flex items-center justify-center gap-2 bg-yellow-500 text-black font-semibold text-sm px-4 py-3 rounded-full w-full"
                >
                  <Phone size={15} />
                  Call: 0342-4235740
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
