import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Crown, Mail, User, Phone, Lock, ChevronRight, Feather } from "lucide-react";
import { useSound } from "@/components/cinematic/SoundProvider";
import { useGoldDust } from "@/components/cinematic/GoldDustOverlay";
import GlitchIn from "@/components/cinematic/GlitchIn";

const HERO_IMG = "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1600&q=85";

export default function SignUp() {
  const { playHover, playFanfare, playGlitch, playPop, playBassDrop } = useSound();
  const { explode } = useGoldDust();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    document.body.classList.add("royal-page");
    playFanfare();
    return () => {
      document.body.classList.remove("royal-page");
    };
  }, [playFanfare]);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    playFanfare();
    playBassDrop();
    const r = formRef.current?.getBoundingClientRect();
    explode(r ? r.left + r.width / 2 : undefined, r ? r.top + r.height / 2 : undefined);
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen pt-16 overflow-hidden bg-gradient-to-br from-[#1a0000] via-[#2d0000] to-[#0a0000]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(2px) saturate(1.1)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/80" />

      {[
        { left: "8%", top: "15%", size: 220, delay: 0 },
        { left: "82%", top: "12%", size: 160, delay: 0.4 },
        { left: "5%", top: "70%", size: 140, delay: 0.8 },
        { left: "85%", top: "65%", size: 200, delay: 1.2 },
      ].map((o, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className="absolute rounded-full pointer-events-none"
          style={{
            left: o.left,
            top: o.top,
            width: o.size,
            height: o.size,
            background: "radial-gradient(circle, rgba(218,165,32,0.28), rgba(218,165,32,0))",
            filter: "blur(2px)",
          }}
          animate={{ y: [0, -16, 0], scale: [1, 1.08, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 6 + i, repeat: Infinity, delay: o.delay, ease: "easeInOut" }}
        />
      ))}

      <GlitchIn>
        <section className="relative z-10 max-w-5xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2 text-center lg:text-left">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: [0.5, 1.4, 0.5, 1] }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mx-auto lg:mx-0 mb-5 float-y"
              style={{
                background: "radial-gradient(circle at 30% 30%, #ffe9a8, #c8960c)",
                boxShadow: "0 0 40px rgba(218,165,32,0.6), inset 0 0 20px rgba(255,235,150,0.5)",
              }}
            >
              <Crown size={36} className="text-[#3d0000]" />
            </motion.div>

            <p className="text-yellow-400/80 text-xs tracking-[0.4em] uppercase mb-2">The Royal Entry</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-white font-bold mb-3 leading-tight">
              Sign your name in the <span className="gold-gradient">Royal Guest Book</span>
            </h1>
            <div className="font-amiri text-yellow-300 text-xl mb-4">شاہی مہمان کتاب</div>
            <p className="text-yellow-100/75 text-sm sm:text-base leading-relaxed mb-6">
              Become a member of the House of Abbasi. Get exclusive access to private dawats, golden-tier
              catering offers, fresh-deg notifications and the Ustad's secret menu.
            </p>
            <div className="flex items-center gap-3 text-yellow-200/60 text-sm justify-center lg:justify-start">
              <Feather size={16} className="text-yellow-400 ink-drip" />
              Quill in hand · ink still wet
            </div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl p-7 sm:p-9"
              style={{
                background: "linear-gradient(135deg, rgba(40,8,8,0.9), rgba(20,4,4,0.95))",
                border: "1px solid rgba(218,165,32,0.4)",
                boxShadow: "0 0 60px rgba(218,165,32,0.25), inset 0 0 24px rgba(218,165,32,0.08)",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  padding: 1.5,
                  background: "linear-gradient(135deg, #b8860b, #f5d060, #b8860b, #8b6914)",
                  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />

              {!submitted ? (
                <form ref={formRef} onSubmit={submit} className="space-y-4 relative">
                  <div className="text-yellow-400/80 text-xs tracking-[0.3em] uppercase mb-2">
                    ✦ Sign with the Golden Pen ✦
                  </div>

                  <Field
                    icon={<User size={16} />}
                    label="Your Royal Name"
                    name="name"
                    placeholder="e.g. Ahmed Raza Khan"
                    value={form.name}
                    onChange={update("name")}
                    onFocusSound={playPop}
                    onHoverSound={playHover}
                    required
                  />
                  <Field
                    icon={<Mail size={16} />}
                    label="Royal Email"
                    name="email"
                    type="email"
                    placeholder="ahmed@royal-court.pk"
                    value={form.email}
                    onChange={update("email")}
                    onFocusSound={playPop}
                    onHoverSound={playHover}
                    required
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field
                      icon={<Phone size={16} />}
                      label="Phone / WhatsApp"
                      name="phone"
                      type="tel"
                      placeholder="0342-XXXXXXX"
                      value={form.phone}
                      onChange={update("phone")}
                      onFocusSound={playPop}
                      onHoverSound={playHover}
                    />
                    <Field
                      icon={<Lock size={16} />}
                      label="Secret Passphrase"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={form.password}
                      onChange={update("password")}
                      onFocusSound={playPop}
                      onHoverSound={playHover}
                      required
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04, rotate: -0.6 }}
                    whileTap={{ scale: 0.96 }}
                    onMouseEnter={() => { playHover(); playGlitch(); }}
                    data-testid="button-signup-submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 text-black font-bold tracking-widest uppercase text-sm py-4 rounded-full mt-2"
                    style={{
                      boxShadow: "0 0 30px rgba(218,165,32,0.55), 0 0 60px rgba(218,165,32,0.2)",
                    }}
                  >
                    Enter the Royal Guest Book
                    <ChevronRight size={18} />
                  </motion.button>

                  <p className="text-yellow-200/50 text-xs text-center mt-2">
                    Already a royal guest?{" "}
                    <Link href="/" className="text-yellow-400 hover:underline">
                      Return to the palace
                    </Link>
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.5, 1.4, 0.5, 1] }}
                  className="text-center py-8 relative"
                >
                  <motion.div
                    animate={{ rotate: [0, -8, 8, -4, 0] }}
                    transition={{ duration: 1.2 }}
                    className="text-6xl mb-3"
                  >
                    👑
                  </motion.div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold mb-2">
                    Welcome, <span className="text-yellow-400">{form.name || "Royal Guest"}</span>
                  </h2>
                  <div className="font-amiri text-yellow-300 text-lg mb-4">
                    آپ کا خیر مقدم — Aap ka khair maqdam
                  </div>
                  <p className="text-yellow-200/70 text-sm max-w-sm mx-auto mb-6">
                    Your name has been inked into the Royal Guest Book. The Ustad will personally
                    welcome you on your first dawat.
                  </p>
                  <Link
                    href="/menu"
                    data-testid="link-signup-explore"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold px-6 py-3 rounded-full"
                    style={{ boxShadow: "0 0 24px rgba(218,165,32,0.5)" }}
                  >
                    Explore the Royal Menu
                    <ChevronRight size={16} />
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      </GlitchIn>
    </div>
  );
}

function Field({
  icon,
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  onFocusSound,
  onHoverSound,
  required,
}: {
  icon: React.ReactNode;
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocusSound?: () => void;
  onHoverSound?: () => void;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 text-yellow-300/80 text-xs tracking-widest uppercase mb-1.5">
        <span className="text-yellow-400">{icon}</span>
        {label}
      </span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocusSound}
        onMouseEnter={onHoverSound}
        placeholder={placeholder}
        required={required}
        data-testid={`input-signup-${name}`}
        className="gold-neon-input w-full px-4 py-3 rounded-lg font-medium text-sm"
      />
    </label>
  );
}
