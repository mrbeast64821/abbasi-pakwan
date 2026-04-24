import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import GlitchIn from "@/components/cinematic/GlitchIn";
import { useSound } from "@/components/cinematic/SoundProvider";

const categories = ["All", "Food", "Events", "Catering", "Desserts"];

const galleryItems = [
  {
    url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
    title: "Chicken Biryani",
    category: "Food",
    desc: "Aromatic Chicken Biryani — our signature dish",
  },
  {
    url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80",
    title: "Degi Cooking",
    category: "Events",
    desc: "Traditional degi pakwan for a wedding event",
  },
  {
    url: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?w=600&q=80",
    title: "Wedding Banquet",
    category: "Catering",
    desc: "Grand catering setup for a Walima celebration",
  },
  {
    url: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80",
    title: "Mutton Karahi",
    category: "Food",
    desc: "Freshly cooked Mutton Karahi with spices",
  },
  {
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    title: "Gajar Halwa",
    category: "Desserts",
    desc: "Traditional Gajar Halwa — slow cooked in ghee",
  },
  {
    url: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600&q=80",
    title: "Qorma",
    category: "Food",
    desc: "Rich and creamy Qorma — wedding special",
  },
  {
    url: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=600&q=80",
    title: "Pulao Preparation",
    category: "Events",
    desc: "Cooking Beef Pulao for a large gathering",
  },
  {
    url: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80",
    title: "Seekh Kabab",
    category: "Food",
    desc: "Juicy Seekh Kababs on the grill",
  },
  {
    url: "https://images.unsplash.com/photo-1606914501449-5a96b6ce24ca?w=600&q=80",
    title: "Event Catering",
    category: "Catering",
    desc: "Professional catering service for events",
  },
  {
    url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
    title: "Zarda Sweet",
    category: "Desserts",
    desc: "Sweet saffron Zarda — a celebration essential",
  },
  {
    url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    title: "Chicken Karahi",
    category: "Food",
    desc: "Sizzling Chicken Karahi in the wok",
  },
  {
    url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    title: "Food Spread",
    category: "Catering",
    desc: "Full catering spread for a grand celebration",
  },
];

export default function Gallery() {
  const { playHover, playSizzle, playBassDrop, playPop, playGlitch, vibrate } = useSound();
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImg, setLightboxImg] = useState<(typeof galleryItems)[0] | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <GlitchIn>
      <section className="relative py-20 bg-gradient-to-br from-[#2D0000] via-[#5C0000] to-[#3D0000] text-center">
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">Visual Story</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="text-yellow-400">Gallery</span>
          </h1>
          <div className="section-divider mb-4" />
          <p className="text-yellow-200/70 text-base">
            A glimpse into the world of authentic Pakistani cuisine and our catering excellence
          </p>
        </div>
      </section>
      </GlitchIn>

      {/* Filter */}
      <section className="bg-[#1a0000] border-b border-yellow-900/30 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                data-testid={`tab-gallery-${cat.toLowerCase()}`}
                whileHover={{ scale: 1.06, y: -1 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={playHover}
                onClick={() => { playGlitch(); vibrate(8); setActiveCategory(cat); }}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? "bg-yellow-500 text-black shadow-lg"
                    : "text-yellow-200/70 hover:text-yellow-400 hover:bg-white/10"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <GlitchIn>
      <section className="py-12 bg-[#faf5ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.url}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.04, rotate: i % 2 === 0 ? -0.6 : 0.6, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onMouseEnter={() => { playHover(); playSizzle(0.4); }}
                  onClick={() => { playPop(); vibrate(15); setLightboxImg(item); }}
                  data-testid={`card-gallery-${i}`}
                  className="gold-pulse steam-on-idle relative rounded-xl overflow-hidden group cursor-pointer shadow-md"
                  style={{ aspectRatio: "4/3" }}
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                    <span className="inline-block bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs px-2 py-0.5 rounded-full mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                    <p className="text-white/60 text-xs">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              No items found in this category.
            </div>
          )}
        </div>
      </section>
      </GlitchIn>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[9998] flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
            data-testid="overlay-lightbox"
          >
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white"
              onClick={() => setLightboxImg(null)}
              data-testid="button-close-lightbox"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImg.url.replace("w=600", "w=1200")}
                alt={lightboxImg.title}
                className="w-full rounded-xl shadow-2xl"
                style={{ boxShadow: "0 0 60px rgba(218,165,32,0.5)" }}
              />
              <div className="mt-4 text-center">
                <h3 className="text-white font-serif text-xl font-bold">{lightboxImg.title}</h3>
                <p className="text-white/60 text-sm mt-1">{lightboxImg.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <GlitchIn>
      <section className="py-12 bg-white text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-serif text-2xl font-bold text-gray-900 mb-3">
            Like What You See?
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Order now or book catering for your next event. We bring the same quality to your table.
          </p>
          <motion.a
            href="tel:03424235740"
            data-testid="link-call-gallery"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            onMouseEnter={() => { playHover(); playSizzle(0.5); }}
            onClick={() => { playBassDrop(); vibrate([12, 30, 18]); }}
            className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full"
            style={{ boxShadow: "0 0 30px rgba(218,165,32,0.35)" }}
          >
            Call: 0342-4235740
          </motion.a>
        </div>
      </section>
      </GlitchIn>
    </div>
  );
}
