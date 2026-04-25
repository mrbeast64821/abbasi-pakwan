import { useSound } from "./SoundProvider";
import { Volume2, VolumeX } from "lucide-react";

const BARS = 5;

export default function AudioVisualizer() {
  const { enabled, toggle } = useSound();
  return (
    <button
      onClick={toggle}
      data-testid="button-audio-visualizer"
      aria-label={enabled ? "Mute royal ambient music" : "Enable royal ambient music"}
      title={enabled ? "Mute · sounds + music ON" : "Enable cinematic sound + ambient music"}
      className="fixed bottom-6 left-6 z-[9998] h-11 px-3 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur border border-yellow-500/40 text-yellow-400 flex items-center gap-2 transition-all hover:scale-105 shadow-lg"
      style={{ boxShadow: enabled ? "0 0 22px rgba(218,165,32,0.45)" : undefined }}
    >
      {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
      <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
        {Array.from({ length: BARS }).map((_, i) => (
          <span
            key={i}
            className="w-[3px] rounded-sm bg-gradient-to-t from-yellow-700 via-yellow-300 to-yellow-100"
            style={{
              height: enabled ? "100%" : "20%",
              opacity: enabled ? 1 : 0.4,
              animation: enabled
                ? `barPulse ${0.55 + i * 0.13}s ease-in-out ${i * 0.07}s infinite alternate`
                : "none",
              transformOrigin: "bottom",
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes barPulse {
          0%   { transform: scaleY(0.25); }
          100% { transform: scaleY(1); }
        }
      `}</style>
    </button>
  );
}
