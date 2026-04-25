import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Ctx = {
  enabled: boolean;
  toggle: () => void;
  playHover: () => void;
  playClick: () => void;
  playEnter: () => void;
  playBassDrop: () => void;
  playPop: () => void;
  playSizzle: (durationSec?: number) => void;
  playGlitch: () => void;
  playFanfare: () => void;
  playStamp: () => void;
  playThud: () => void;
  vibrate: (pattern?: number | number[]) => void;
};

const SoundCtx = createContext<Ctx>({
  enabled: false,
  toggle: () => {},
  playHover: () => {},
  playClick: () => {},
  playEnter: () => {},
  playBassDrop: () => {},
  playPop: () => {},
  playSizzle: () => {},
  playGlitch: () => {},
  playFanfare: () => {},
  playStamp: () => {},
  playThud: () => {},
  vibrate: () => {},
});

export const useSound = () => useContext(SoundCtx);

function makeOsc(
  ac: AudioContext,
  freq: number,
  type: OscillatorType,
  dur: number,
  gain = 0.04,
  slide?: number,
  destination?: AudioNode,
) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, ac.currentTime);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, ac.currentTime + dur);
  g.gain.setValueAtTime(0, ac.currentTime);
  g.gain.linearRampToValueAtTime(gain, ac.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g).connect(destination ?? ac.destination);
  o.start();
  o.stop(ac.currentTime + dur + 0.05);
}

function makeNoiseBuffer(ac: AudioContext, dur: number) {
  const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

export default function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const acRef = useRef<AudioContext | null>(null);
  const lastHoverRef = useRef(0);
  const lastSizzleRef = useRef(0);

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

  const vibrate = useCallback((pattern: number | number[] = 18) => {
    try {
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(pattern);
      }
    } catch {}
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
    vibrate(12);
  }, [ensureCtx, vibrate]);

  const playEnter = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    makeOsc(ac, 180, "sine", 1.6, 0.18, 90);
    makeOsc(ac, 360, "triangle", 1.0, 0.08, 220);
    makeOsc(ac, 80, "sine", 1.8, 0.12, 50);
    setTimeout(() => makeOsc(ac, 540, "sine", 0.8, 0.06, 320), 60);
    vibrate([20, 40, 60]);
  }, [ensureCtx, vibrate]);

  const playBassDrop = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    makeOsc(ac, 220, "sine", 0.7, 0.22, 38);
    makeOsc(ac, 110, "sine", 0.9, 0.18, 28);
    makeOsc(ac, 1200, "square", 0.05, 0.04, 220);
    const noise = ac.createBufferSource();
    noise.buffer = makeNoiseBuffer(ac, 0.25);
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(900, ac.currentTime);
    lp.frequency.exponentialRampToValueAtTime(120, ac.currentTime + 0.25);
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.18, ac.currentTime);
    ng.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.3);
    noise.connect(lp).connect(ng).connect(ac.destination);
    noise.start();
    noise.stop(ac.currentTime + 0.3);
    vibrate([8, 30, 18]);
  }, [ensureCtx, vibrate]);

  const playPop = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    makeOsc(ac, 380, "sine", 0.18, 0.10, 1600);
    makeOsc(ac, 120, "sine", 0.20, 0.08, 70);
    vibrate(15);
  }, [ensureCtx, vibrate]);

  const playSizzle = useCallback((durationSec = 0.8) => {
    const now = performance.now();
    if (now - lastSizzleRef.current < 200) return;
    lastSizzleRef.current = now;
    const ac = ensureCtx();
    if (!ac) return;
    const noise = ac.createBufferSource();
    noise.buffer = makeNoiseBuffer(ac, durationSec);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(3500, ac.currentTime);
    bp.frequency.linearRampToValueAtTime(2400, ac.currentTime + durationSec);
    bp.Q.value = 1.2;
    const g = ac.createGain();
    g.gain.setValueAtTime(0, ac.currentTime);
    g.gain.linearRampToValueAtTime(0.06, ac.currentTime + 0.05);
    g.gain.linearRampToValueAtTime(0.05, ac.currentTime + durationSec - 0.1);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + durationSec);
    noise.connect(bp).connect(g).connect(ac.destination);
    noise.start();
    noise.stop(ac.currentTime + durationSec + 0.05);
  }, [ensureCtx]);

  const playGlitch = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    makeOsc(ac, 1800, "square", 0.04, 0.04, 220);
    setTimeout(() => makeOsc(ac, 900, "square", 0.04, 0.03, 1500), 30);
    setTimeout(() => makeOsc(ac, 320, "sawtooth", 0.06, 0.04, 80), 70);
    vibrate([5, 10, 5]);
  }, [ensureCtx, vibrate]);

  // Royal trumpet fanfare — major arpeggio with brassy timbre
  const playFanfare = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    const root = 392;
    const notes = [root, root, root * 1.25, root * 1.5, root * 2];
    const times = [0, 0.18, 0.36, 0.54, 0.78];
    const durs = [0.16, 0.16, 0.16, 0.18, 0.9];
    notes.forEach((f, i) => {
      window.setTimeout(() => {
        if (!ac) return;
        const dur = durs[i];
        const o1 = ac.createOscillator();
        o1.type = "sawtooth";
        o1.frequency.value = f;
        const o2 = ac.createOscillator();
        o2.type = "square";
        o2.frequency.value = f * 2;
        const lp = ac.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(2400, ac.currentTime);
        lp.Q.value = 4;
        const g = ac.createGain();
        g.gain.setValueAtTime(0, ac.currentTime);
        g.gain.linearRampToValueAtTime(0.10, ac.currentTime + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0008, ac.currentTime + dur);
        o1.connect(lp);
        o2.connect(lp);
        lp.connect(g).connect(ac.destination);
        o1.start();
        o2.start();
        o1.stop(ac.currentTime + dur + 0.05);
        o2.stop(ac.currentTime + dur + 0.05);
      }, times[i] * 1000);
    });
    vibrate([20, 40, 20, 40, 60]);
  }, [ensureCtx, vibrate]);

  // Wax seal stamp — wood thud + leathery slap
  const playStamp = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    const noise = ac.createBufferSource();
    noise.buffer = makeNoiseBuffer(ac, 0.3);
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(220, ac.currentTime);
    bp.frequency.exponentialRampToValueAtTime(80, ac.currentTime + 0.25);
    bp.Q.value = 6;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.32, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.3);
    noise.connect(bp).connect(g).connect(ac.destination);
    noise.start();
    noise.stop(ac.currentTime + 0.32);
    makeOsc(ac, 90, "sine", 0.35, 0.30, 38);
    vibrate([40, 60, 40]);
  }, [ensureCtx, vibrate]);

  const playThud = useCallback(() => {
    const ac = ensureCtx();
    if (!ac) return;
    makeOsc(ac, 70, "sine", 0.45, 0.32, 30);
    const noise = ac.createBufferSource();
    noise.buffer = makeNoiseBuffer(ac, 0.18);
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(200, ac.currentTime);
    lp.frequency.exponentialRampToValueAtTime(60, ac.currentTime + 0.18);
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.26, ac.currentTime);
    ng.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.2);
    noise.connect(lp).connect(ng).connect(ac.destination);
    noise.start();
    noise.stop(ac.currentTime + 0.22);
    vibrate([60, 40, 30]);
  }, [ensureCtx, vibrate]);

  return (
    <SoundCtx.Provider
      value={{
        enabled,
        toggle,
        playHover,
        playClick,
        playEnter,
        playBassDrop,
        playPop,
        playSizzle,
        playGlitch,
        playFanfare,
        playStamp,
        playThud,
        vibrate,
      }}
    >
      {children}
    </SoundCtx.Provider>
  );
}
