import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Volume2, VolumeX } from "lucide-react";

type Ctx = {
  enabled: boolean;
  toggle: () => void;
  playHover: () => void;
  playClick: () => void;
  playEnter: () => void;
};

const SoundCtx = createContext<Ctx>({
  enabled: false,
  toggle: () => {},
  playHover: () => {},
  playClick: () => {},
  playEnter: () => {},
});

export const useSound = () => useContext(SoundCtx);

// Tiny synthesized sound engine using Web Audio API — zero asset cost, no licensing.
function makeOsc(ac: AudioContext, freq: number, type: OscillatorType, dur: number, gain = 0.04, slide?: number) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, ac.currentTime);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, ac.currentTime + dur);
  g.gain.setValueAtTime(0, ac.currentTime);
  g.gain.linearRampToValueAtTime(gain, ac.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g).connect(ac.destination);
  o.start();
  o.stop(ac.currentTime + dur + 0.05);
}

export default function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const acRef = useRef<AudioContext | null>(null);
  const lastHoverRef = useRef(0);

  useEffect(() => {
    const stored = localStorage.getItem("abbasi_sound");
    if (stored === "on") setEnabled(true);
  }, []);

  const ensureCtx = useCallback(() => {
    if (!enabled) return null;
    if (!acRef.current) {
      try {
        acRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch {
        return null;
      }
    }
    if (acRef.current && acRef.current.state === "suspended") acRef.current.resume();
    return acRef.current;
  }, [enabled]);

  const toggle = useCallback(() => {
    setEnabled((v) => {
      const next = !v;
      localStorage.setItem("abbasi_sound", next ? "on" : "off");
      return next;
    });
  }, []);

  const playHover = useCallback(() => {
    const now = performance.now();
    if (now - lastHoverRef.current < 60) return;
    lastHoverRef.current = now;
    const ac = ensureCtx();
    if (!ac) return;
    makeOsc(ac, 1400, "sine", 0.06, 0.025, 1900);
  }, [ensureCtx]);

  const playClick = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    makeOsc(ac, 700, "triangle", 0.09, 0.05, 360);
  }, [ensureCtx]);

  const playEnter = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    // Deep bass "gong" stack
    makeOsc(ac, 180, "sine", 1.6, 0.18, 90);
    makeOsc(ac, 360, "triangle", 1.0, 0.08, 220);
    makeOsc(ac, 80, "sine", 1.8, 0.12, 50);
    setTimeout(() => makeOsc(ac, 540, "sine", 0.8, 0.06, 320), 60);
  }, [ensureCtx]);

  return (
    <SoundCtx.Provider value={{ enabled, toggle, playHover, playClick, playEnter }}>
      {children}
      <button
        onClick={toggle}
        data-testid="button-sound-toggle"
        aria-label={enabled ? "Mute sounds" : "Enable cinematic sounds"}
        className="fixed bottom-6 left-6 z-[9998] w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur border border-yellow-500/40 text-yellow-400 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
      >
        {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
    </SoundCtx.Provider>
  );
}
