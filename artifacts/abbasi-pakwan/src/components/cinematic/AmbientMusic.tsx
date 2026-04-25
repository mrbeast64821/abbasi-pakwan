import { useEffect, useRef, useState } from "react";
import { useSound } from "./SoundProvider";

type EngineRefs = {
  ac: AudioContext | null;
  master: GainNode | null;
  nodes: AudioNode[];
  fanfareTimer: number | null;
};

export default function AmbientMusic() {
  const { enabled } = useSound();
  const engineRef = useRef<EngineRefs>({ ac: null, master: null, nodes: [], fanfareTimer: null });
  const [, force] = useState(0);

  useEffect(() => {
    const onEntered = () => force((x) => x + 1);
    window.addEventListener("abbasi-entered", onEntered);
    return () => window.removeEventListener("abbasi-entered", onEntered);
  }, []);

  useEffect(() => {
    const entered = sessionStorage.getItem("abbasi_entered") === "1";
    if (!enabled || !entered) {
      stop();
      return;
    }
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, force]);

  function makeNoise(ac: AudioContext, dur: number) {
    const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function start() {
    const e = engineRef.current;
    if (e.ac) return;
    try {
      e.ac = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      return;
    }
    const ac = e.ac;
    if (!ac) return;
    if (ac.state === "suspended") ac.resume();

    const master = ac.createGain();
    master.gain.value = 0;
    master.gain.linearRampToValueAtTime(0.05, ac.currentTime + 4);
    master.connect(ac.destination);
    e.master = master;

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1800;
    lp.Q.value = 0.5;
    lp.connect(master);

    const drone = (freq: number, type: OscillatorType, detune = 0, gain = 0.06) => {
      const o = ac.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      o.detune.value = detune;
      const g = ac.createGain();
      g.gain.value = gain;
      const lfo = ac.createOscillator();
      lfo.frequency.value = 0.15 + Math.random() * 0.25;
      const lfoGain = ac.createGain();
      lfoGain.gain.value = freq * 0.012;
      lfo.connect(lfoGain).connect(o.frequency);
      o.connect(g).connect(lp);
      o.start();
      lfo.start();
      e.nodes.push(o, g, lfo, lfoGain);
    };

    const root = 110;
    drone(root, "sine", 0, 0.16);
    drone(root * 2, "sine", -4, 0.10);
    drone(root * 1.5, "triangle", 6, 0.07);
    drone(root * 3, "sine", 8, 0.04);
    drone(root * 2.667, "triangle", -10, 0.045);

    const rubabish = ac.createGain();
    rubabish.gain.value = 0.04;
    rubabish.connect(lp);
    const rubabBP = ac.createBiquadFilter();
    rubabBP.type = "bandpass";
    rubabBP.frequency.value = 900;
    rubabBP.Q.value = 6;
    rubabBP.connect(rubabish);
    const rubabOsc = ac.createOscillator();
    rubabOsc.type = "sawtooth";
    rubabOsc.frequency.value = root * 4;
    rubabOsc.connect(rubabBP);
    rubabOsc.start();
    e.nodes.push(rubabOsc, rubabBP, rubabish);

    const tablaInterval = window.setInterval(() => {
      if (!engineRef.current.ac || !engineRef.current.master) return;
      const t = engineRef.current.ac.currentTime;
      const noise = engineRef.current.ac.createBufferSource();
      noise.buffer = makeNoise(engineRef.current.ac, 0.16);
      const bp = engineRef.current.ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(220, t);
      bp.frequency.exponentialRampToValueAtTime(80, t + 0.16);
      bp.Q.value = 4;
      const g = engineRef.current.ac.createGain();
      g.gain.setValueAtTime(0.10, t);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.18);
      noise.connect(bp).connect(g).connect(engineRef.current.master);
      noise.start();
      noise.stop(t + 0.2);
    }, 1850);
    e.nodes.push({ disconnect: () => window.clearInterval(tablaInterval) } as any);
  }

  function stop() {
    const e = engineRef.current;
    if (!e.ac) return;
    try {
      if (e.master) e.master.gain.linearRampToValueAtTime(0, e.ac.currentTime + 0.4);
      window.setTimeout(() => {
        for (const n of e.nodes) {
          try {
            (n as any).stop?.();
            (n as any).disconnect?.();
          } catch {}
        }
        e.nodes = [];
        try { e.ac?.close(); } catch {}
        e.ac = null;
        e.master = null;
      }, 500);
    } catch {}
  }

  return null;
}
