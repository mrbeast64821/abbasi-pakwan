import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChefHat, Sparkles } from "lucide-react";
import { useSound } from "./SoundProvider";
import { useGoldDust } from "./GoldDustOverlay";

const QUESTIONS: { q: string; choices: { label: string; emoji: string; key: string }[] }[] = [
  {
    q: "Pick your throne — which dish would you sit on a golden plate?",
    choices: [
      { label: "Beef Biryani", emoji: "🍛", key: "biryani" },
      { label: "Chicken Karahi", emoji: "🥘", key: "karahi" },
      { label: "Mutton Qorma", emoji: "🍲", key: "qorma" },
      { label: "Seekh Kabab", emoji: "🍢", key: "bbq" },
    ],
  },
  {
    q: "Choose your spice level — how loud should the flavor roar?",
    choices: [
      { label: "Royal Mild — silk on the tongue", emoji: "🌸", key: "qorma" },
      { label: "Balanced Heat — classic warmth", emoji: "🌶️", key: "biryani" },
      { label: "Bold Fire — make me sweat", emoji: "🔥", key: "karahi" },
      { label: "Smoky Char — kissed by flame", emoji: "💨", key: "bbq" },
    ],
  },
  {
    q: "What's the soundtrack of your perfect feast?",
    choices: [
      { label: "Wedding band & dholki", emoji: "🥁", key: "biryani" },
      { label: "Friday family lunch", emoji: "🍽️", key: "qorma" },
      { label: "Late-night cravings with friends", emoji: "🌙", key: "karahi" },
      { label: "Garden BBQ in winter", emoji: "🔥", key: "bbq" },
    ],
  },
];

const RESULTS: Record<string, { title: string; sub: string; icon: string; line: string }> = {
  biryani: { title: "Beef Biryani King", sub: "بریانی کا بادشاہ", icon: "👑", line: "You rule weddings, walimas and grand celebrations. The deg bows to you." },
  karahi: { title: "Karahi Conqueror", sub: "کڑاہی کا فاتح", icon: "🔥", line: "Bold, smoky and unstoppable — your flavor commands the room." },
  qorma: { title: "Qorma Connoisseur", sub: "قورمے کا شائق", icon: "✨", line: "Refined, royal, slow-cooked — you are the silk of every dawat." },
  bbq: { title: "BBQ Maharaj", sub: "باربی کیو کا سردار", icon: "🍢", line: "Charcoal in your veins, smoke in your soul — the grill is your throne." },
};

const FOOD_RAIN = ["🍛", "🥘", "🍲", "🍢", "👑", "✨", "🔥", "🌶️", "🥄"];

export default function TasteQuiz({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [tally, setTally] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const { playPop, playGlitch, playBassDrop, playSizzle, vibrate } = useSound();
  const { explode } = useGoldDust();

  const choose = (key: string) => {
    playGlitch();
    vibrate(12);
    const next = { ...tally, [key]: (tally[key] ?? 0) + 1 };
    setTally(next);
    if (step + 1 >= QUESTIONS.length) {
      setTimeout(() => {
        setDone(true);
        playBassDrop();
        playSizzle(0.8);
        explode(window.innerWidth / 2, window.innerHeight / 2);
      }, 240);
    } else {
      setTimeout(() => setStep(step + 1), 220);
    }
  };

  const resultKey = (Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0]) ?? "biryani";
  const result = RESULTS[resultKey];

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      data-testid="overlay-taste-quiz"
    >
      <motion.div
        initial={{ scale: 0.85, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-xl w-full rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-[#2d0000] via-[#1a0000] to-[#3d0000] border border-yellow-500/40"
        style={{ boxShadow: "0 0 60px rgba(218,165,32,0.45), inset 0 0 30px rgba(218,165,32,0.12)" }}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-yellow-200/60 hover:text-yellow-200 p-2"
          data-testid="button-close-quiz"
          aria-label="Close quiz"
        >
          <X size={18} />
        </button>

        {!done ? (
          <>
            <div className="flex items-center gap-2 text-yellow-400/80 text-xs tracking-[0.3em] uppercase mb-2">
              <ChefHat size={14} />
              Find Your Taste · {step + 1} / {QUESTIONS.length}
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold mb-1">
              {QUESTIONS[step].q}
            </h3>
            <div className="h-1 bg-yellow-900/40 rounded-full overflow-hidden mb-6">
              <motion.div
                className="h-full bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600"
                animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AnimatePresence mode="wait">
                {QUESTIONS[step].choices.map((c, i) => (
                  <motion.button
                    key={`${step}-${c.key}-${i}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    whileHover={{ scale: 1.04, rotate: i % 2 ? 1 : -1 }}
                    whileTap={{ scale: 0.95 }}
                    onMouseEnter={playPop}
                    onClick={() => choose(c.key)}
                    data-testid={`button-quiz-choice-${i}`}
                    className="text-left px-4 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-yellow-600/30 text-yellow-100 font-semibold flex items-center gap-3"
                  >
                    <span className="text-3xl">{c.emoji}</span>
                    <span className="text-sm">{c.label}</span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="text-center relative">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 22 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-2xl"
                  style={{ left: `${(i * 11 + 7) % 100}%`, top: "-10%" }}
                  initial={{ y: -40, opacity: 0, rotate: 0 }}
                  animate={{ y: 520, opacity: [0, 1, 1, 0], rotate: 360 }}
                  transition={{
                    duration: 2.4 + (i % 5) * 0.3,
                    delay: i * 0.08,
                    repeat: Infinity,
                    ease: "easeIn",
                  }}
                >
                  {FOOD_RAIN[i % FOOD_RAIN.length]}
                </motion.span>
              ))}
            </div>
            <motion.div
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.5, 1.4, 0.5, 1] }}
              className="text-7xl mb-4"
            >
              {result.icon}
            </motion.div>
            <p className="text-yellow-400/80 text-xs tracking-[0.3em] uppercase mb-2 flex items-center justify-center gap-2">
              <Sparkles size={14} /> Your Royal Taste
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-white font-bold mb-1">
              You are a <span className="text-yellow-400">{result.title}</span>!
            </h3>
            <div className="font-amiri text-yellow-300 text-xl mb-3">{result.sub}</div>
            <p className="text-yellow-200/70 text-sm max-w-sm mx-auto mb-6">{result.line}</p>
            <button
              onClick={onClose}
              data-testid="button-quiz-claim"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold px-6 py-3 rounded-full"
              style={{ boxShadow: "0 0 24px rgba(218,165,32,0.5)" }}
            >
              Claim My Throne
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
