import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, ChevronRight } from "lucide-react";
import { useSound } from "./SoundProvider";

type Mode = "login" | "signup";

type Ctx = {
  open: (mode?: Mode) => void;
  close: () => void;
};

const AuthModalCtx = createContext<Ctx>({ open: () => {}, close: () => {} });
export const useAuthModal = () => useContext(AuthModalCtx);

export default function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("login");
  const { playPop, playClick, playHover } = useSound();

  const open = (m: Mode = "login") => {
    setMode(m);
    setIsOpen(true);
    playPop();
  };
  const close = () => setIsOpen(false);

  // Lock body scroll when open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Esc to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    // Front-end demo only — wire to a real auth backend (e.g. Replit Auth) before going live.
    alert(
      mode === "login"
        ? "Login is a visual demo for now. Connect Abbasi Pakwan to an authentication backend to enable real sign-ins."
        : "Sign-up is a visual demo for now. Connect Abbasi Pakwan to an authentication backend to enable real account creation.",
    );
  };

  return (
    <AuthModalCtx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="auth-backdrop"
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/70 px-4"
            style={{ WebkitBackdropFilter: "blur(20px)" }}
            onClick={close}
          >
            <motion.div
              key="auth-card"
              initial={{ opacity: 0, scale: 0.85, y: 30, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, rgba(40,5,5,0.85), rgba(15,0,0,0.92))",
                border: "1px solid rgba(218,165,32,0.45)",
                boxShadow:
                  "0 0 60px rgba(218,165,32,0.35), 0 0 120px rgba(139,0,0,0.4), inset 0 0 40px rgba(218,165,32,0.08)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
              }}
            >
              {/* Inner gold stroke + glow ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  boxShadow:
                    "inset 0 0 0 1px rgba(218,165,32,0.25), inset 0 0 30px rgba(218,165,32,0.12)",
                  animation: "authGlow 3s ease-in-out infinite",
                }}
              />

              {/* Close */}
              <button
                onClick={close}
                onMouseEnter={playHover}
                data-testid="button-auth-close"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 border border-yellow-500/30 text-yellow-300 flex items-center justify-center transition-all hover:rotate-90"
                aria-label="Close"
              >
                <X size={16} />
              </button>

              <div className="p-8 sm:p-10">
                <div className="text-center mb-6">
                  <div className="inline-block w-14 h-14 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center text-black font-serif font-bold text-2xl shadow-lg mb-3">
                    A
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold tracking-wide">
                    {mode === "login" ? "Welcome Back" : "Join Abbasi Pakwan"}
                  </h2>
                  <p className="text-yellow-200/70 text-sm mt-1">
                    {mode === "login"
                      ? "Sign in to track orders & save favourites"
                      : "Create an account for faster catering bookings"}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  {mode === "signup" && (
                    <Field icon={<User size={16} />} type="text" placeholder="Full name" testid="input-auth-name" required />
                  )}
                  <Field icon={<Mail size={16} />} type="email" placeholder="Email address" testid="input-auth-email" required />
                  <Field icon={<Lock size={16} />} type="password" placeholder="Password" testid="input-auth-password" required />

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onMouseEnter={playHover}
                    data-testid="button-auth-submit"
                    className="w-full mt-4 py-3 rounded-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 text-black font-bold tracking-wider flex items-center justify-center gap-2 shadow-lg"
                    style={{
                      boxShadow:
                        "0 0 30px rgba(218,165,32,0.45), inset 0 0 12px rgba(255,235,140,0.4)",
                    }}
                  >
                    {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
                    <ChevronRight size={16} />
                  </motion.button>
                </form>

                <div className="mt-5 text-center text-sm text-yellow-200/70">
                  {mode === "login" ? (
                    <>
                      New here?{" "}
                      <button
                        type="button"
                        onClick={() => setMode("signup")}
                        onMouseEnter={playHover}
                        data-testid="button-auth-switch-signup"
                        className="text-yellow-400 hover:text-yellow-300 font-medium underline-offset-4 hover:underline"
                      >
                        Create an account
                      </button>
                    </>
                  ) : (
                    <>
                      Already a member?{" "}
                      <button
                        type="button"
                        onClick={() => setMode("login")}
                        onMouseEnter={playHover}
                        data-testid="button-auth-switch-login"
                        className="text-yellow-400 hover:text-yellow-300 font-medium underline-offset-4 hover:underline"
                      >
                        Sign in
                      </button>
                    </>
                  )}
                </div>

                <p className="mt-4 text-[11px] text-yellow-200/40 text-center leading-relaxed">
                  Demo authentication UI — accounts are not yet stored. Connect a backend to enable live sign-in.
                </p>
              </div>

              <style>{`
                @keyframes authGlow {
                  0%,100% { box-shadow: inset 0 0 0 1px rgba(218,165,32,0.25), inset 0 0 30px rgba(218,165,32,0.10); }
                  50%     { box-shadow: inset 0 0 0 1px rgba(255,215,80,0.50), inset 0 0 50px rgba(218,165,32,0.22); }
                }
              `}</style>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthModalCtx.Provider>
  );
}

function Field({
  icon,
  type,
  placeholder,
  testid,
  required,
}: {
  icon: ReactNode;
  type: string;
  placeholder: string;
  testid: string;
  required?: boolean;
}) {
  return (
    <div className="relative group">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-500/70 group-focus-within:text-yellow-400 transition-colors">
        {icon}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        data-testid={testid}
        className="w-full bg-black/40 border border-yellow-700/40 focus:border-yellow-400 focus:bg-black/60 text-yellow-50 placeholder-yellow-200/40 rounded-full pl-10 pr-4 py-3 text-sm outline-none transition-all"
        style={{ boxShadow: "inset 0 0 12px rgba(0,0,0,0.5)" }}
      />
    </div>
  );
}
