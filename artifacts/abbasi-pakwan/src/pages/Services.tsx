import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle, Phone, ChevronRight } from "lucide-react";
import GlitchIn from "@/components/cinematic/GlitchIn";
import GoldPulseCard from "@/components/cinematic/GoldPulseCard";
import { useSound } from "@/components/cinematic/SoundProvider";

const services = [
  {
    icon: "💒",
    title: "Wedding Catering",
    subtitle: "Walima, Baraat & Mehndi",
    desc: "Make your most special day truly unforgettable. We provide comprehensive catering services for all wedding functions — Walima, Baraat, Mehndi, and Engagement. From intimate gatherings to grand celebrations of 1000+ guests.",
    features: [
      "Complete degi cooking on-site",
      "Traditional Qorma, Biryani, Pulao",
      "Customized menu to your preference",
      "Professional service staff",
      "Hygienic food preparation",
      "Timely delivery and setup",
    ],
    bg: "from-red-700 to-red-900",
  },
  {
    icon: "🕌",
    title: "Funeral & Religious Events",
    subtitle: "Khatam, Fatiha & Gatherings",
    desc: "We understand the sensitivity of such moments. Our team provides respectful, dignified catering for Khatam events, Fatiha gatherings, and other religious occasions with traditional Pakistani food prepared with care.",
    features: [
      "Simple and traditional menus",
      "Large-quantity cooking",
      "Respectful and professional team",
      "Traditional rice dishes",
      "Salad and sides included",
      "Affordable packages",
    ],
    bg: "from-gray-700 to-gray-900",
  },
  {
    icon: "🎉",
    title: "All Events & Gatherings",
    subtitle: "Corporate, Family & Social Events",
    desc: "From birthday parties and family reunions to corporate dinners and community events — we cater to all gatherings big and small with our authentic Pakistani menu.",
    features: [
      "Flexible menu options",
      "BBQ & Tikka available",
      "Chinese dishes available",
      "Custom guest count",
      "On-site cooking available",
      "Take-away packages",
    ],
    bg: "from-yellow-700 to-yellow-900",
  },
];

const cuisines = [
  {
    name: "Pakistani",
    icon: "🇵🇰",
    items: ["Qorma", "Karahi", "Biryani", "Pulao", "Daal", "Nihari"],
    color: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-800",
  },
  {
    name: "BBQ",
    icon: "🔥",
    items: ["Seekh Kabab", "Chicken Tikka", "Bihari Kabab", "Boti", "Malai Boti", "Grill"],
    color: "bg-orange-50 border-orange-200",
    badge: "bg-orange-100 text-orange-800",
  },
  {
    name: "Chinese",
    icon: "🥡",
    items: ["Fried Rice", "Chinese Karahi", "Noodles", "Spring Rolls", "Manchurian", "Chowmein"],
    color: "bg-red-50 border-red-200",
    badge: "bg-red-100 text-red-800",
  },
];

const whyUs = [
  { title: "Fresh Daily Ingredients", desc: "We source fresh ingredients every day — no freezing, no shortcuts." },
  { title: "Hygienic Preparation", desc: "Our kitchen maintains the highest standards of cleanliness and food safety." },
  { title: "Expert Chefs", desc: "Ustad Saleem Abbasi and Chef Shakoor Khan bring decades of expertise." },
  { title: "Timely Service", desc: "We value your time. Events are catered on schedule, always." },
  { title: "Affordable Pricing", desc: "Premium quality at fair prices — transparent quotes, no hidden charges." },
  { title: "Trusted in Kahuta", desc: "Serving the Kahuta community for years — a name you can trust." },
];

export default function Services() {
  const { playHover, playSizzle, playBassDrop, vibrate } = useSound();
  const onCallClick = () => { playBassDrop(); vibrate([12, 30, 18]); };
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <GlitchIn>
      <section className="relative py-20 bg-gradient-to-br from-[#2D0000] via-[#5C0000] to-[#3D0000] text-center overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">What We Offer</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="text-yellow-400">Services</span>
          </h1>
          <div className="section-divider mb-4" />
          <p className="text-yellow-200/70 text-base">
            Professional catering for weddings, funerals, and all events across Kahuta and beyond
          </p>
        </div>
      </section>
      </GlitchIn>

      {/* Service Cards */}
      <GlitchIn>
      <section className="py-16 bg-[#faf5ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((svc, i) => (
              <GoldPulseCard
                key={i}
                index={i}
                hoverTilt={0.3}
                testId={`card-service-${i}`}
                className="bg-white rounded-2xl shadow-md border border-yellow-100 overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${svc.bg}`} />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <span className="text-4xl">{svc.icon}</span>
                        <div>
                          <h2 className="font-serif text-2xl font-bold text-gray-900">{svc.title}</h2>
                          <p className="text-red-700 text-sm font-medium">{svc.subtitle}</p>
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-4 text-sm">{svc.desc}</p>
                    </div>
                    <div className="sm:w-72 shrink-0">
                      <div className="bg-[#faf5ed] rounded-xl p-4">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Includes
                        </p>
                        <ul className="space-y-2">
                          {svc.features.map((feat, j) => (
                            <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                              <CheckCircle size={15} className="text-yellow-600 shrink-0" />
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </GoldPulseCard>
            ))}
          </div>
        </div>
      </section>
      </GlitchIn>

      {/* Cuisine Types */}
      <GlitchIn>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-red-700/70 text-sm tracking-[0.3em] uppercase mb-3">Cuisine Expertise</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              We Specialize In <span className="text-red-700">3 Cuisines</span>
            </h2>
            <div className="section-divider mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cuisines.map((cuisine, i) => (
              <GoldPulseCard
                key={i}
                index={i}
                hoverTilt={i % 2 === 0 ? -0.6 : 0.6}
                testId={`card-cuisine-${i}`}
                className={`border rounded-2xl p-6 ${cuisine.color}`}
              >
                <div className="text-4xl mb-3">{cuisine.icon}</div>
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="font-serif text-xl font-bold text-gray-900">{cuisine.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cuisine.badge}`}>
                    Cuisine
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cuisine.items.map((item, j) => (
                    <span
                      key={j}
                      className="bg-white/80 border border-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GoldPulseCard>
            ))}
          </div>
        </div>
      </section>
      </GlitchIn>

      {/* Why Choose Us */}
      <GlitchIn>
      <section className="py-16 bg-gradient-to-br from-[#6B0000] to-[#3D0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">Our Promise</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose <span className="text-yellow-400">Abbasi Pakwan</span>?
            </h2>
            <div className="section-divider mb-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map((item, i) => (
              <GoldPulseCard
                key={i}
                index={i}
                hoverTilt={0.4}
                sizzle={false}
                testId={`card-why-${i}`}
                className="flex gap-4 bg-white/10 backdrop-blur-sm border border-yellow-600/20 rounded-xl p-5"
              >
                <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle size={16} className="text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1 text-sm">{item.title}</h3>
                  <p className="text-yellow-200/60 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </GoldPulseCard>
            ))}
          </div>
        </div>
      </section>
      </GlitchIn>

      {/* Book Now CTA */}
      <GlitchIn>
      <section className="py-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-4xl mb-4">🎊</div>
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-3">
            Let's Make Your Event Special
          </h2>
          <p className="text-gray-600 mb-8 text-sm">
            Contact us today to discuss your event requirements and get a customized catering package.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.07, rotate: -1 }}
              whileTap={{ scale: 0.94 }}
              onMouseEnter={() => { playHover(); playSizzle(0.5); }}
              onClick={onCallClick}
            >
              <Link
                href="/booking"
                data-testid="link-book-services"
                className="inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-bold px-8 py-4 rounded-full shadow-lg text-base"
                style={{ boxShadow: "0 0 30px rgba(218,165,32,0.35)" }}
              >
                Book Catering
                <ChevronRight size={18} />
              </Link>
            </motion.div>
            <motion.a
              href="tel:03424235740"
              data-testid="link-call-services"
              whileHover={{ scale: 1.07, rotate: 1 }}
              whileTap={{ scale: 0.94 }}
              onMouseEnter={playHover}
              onClick={onCallClick}
              className="inline-flex items-center justify-center gap-2 border-2 border-red-700 text-red-700 hover:bg-red-50 font-semibold px-8 py-4 rounded-full text-base"
            >
              <Phone size={18} />
              0342-4235740
            </motion.a>
          </div>
        </div>
      </section>
      </GlitchIn>
    </div>
  );
}
