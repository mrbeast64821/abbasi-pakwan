import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MapPin, Clock, ChevronRight, Star, UtensilsCrossed, Sparkles } from "lucide-react";
import MagneticHeading, { MagneticNode } from "@/components/cinematic/MagneticHeading";
import GlassCard from "@/components/cinematic/GlassCard";
import ScrollReveal from "@/components/cinematic/ScrollReveal";
import CinematicHeroBg from "@/components/cinematic/CinematicHeroBg";
import LiquidDistort from "@/components/cinematic/LiquidDistort";
import { useSound } from "@/components/cinematic/SoundProvider";
import GuestCounter from "@/components/cinematic/GuestCounter";
import FreshDegCountdown from "@/components/cinematic/FreshDegCountdown";
import TasteQuiz from "@/components/cinematic/TasteQuiz";
import Tilt3D from "@/components/cinematic/Tilt3D";
import { SteamingDeg, ChefKnife, FallingRice } from "@/components/cinematic/AnimeCookingLoop";

const features = [
  { icon: "🍛", title: "Authentic Pakistani", desc: "Traditional recipes passed down through generations, cooked with love and authentic spices." },
  { icon: "🥘", title: "Degi Pakwan", desc: "Grand-scale cooking in traditional degs for weddings, funerals, and large gatherings." },
  { icon: "🎊", title: "Wedding Catering", desc: "Complete catering packages for weddings — Walima, Baraat, and all celebrations." },
  { icon: "🚗", title: "Home Delivery", desc: "Fresh food delivered to your doorstep from 9 AM to 5 PM daily." },
];

const chefs = [
  { name: "Ustad Saleem Abbasi", title: "Master Chef & Founder", expertise: "Pakistani cuisine, Degi Pakwan, Wedding Catering", years: "20+" },
  { name: "Chef Ustad Muhammad Shakoor Khan", title: "Head Chef", expertise: "BBQ, Chinese, Special Pakistani Dishes", years: "15+" },
];

const testimonials = [
  { name: "Ahmed Raza", text: "Abbasi Pakwan catered our wedding Walima. The food was absolutely incredible — guests couldn't stop praising the Qorma and Biryani!", rating: 5 },
  { name: "Fatima Khan", text: "Best Chicken Karahi in Kahuta. Fresh ingredients, hygienic, and the taste is outstanding. Our family orders regularly.", rating: 5 },
  { name: "Tariq Mehmood", text: "Professional catering for our event. Ustad Saleem made sure everything was perfect. Highly recommend for all events!", rating: 5 },
];

export default function Home() {
  const { playBassDrop, playHover, playSizzle, playPop, vibrate } = useSound();
  const [quizOpen, setQuizOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <CinematicHeroBg image="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1600&q=85">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-800 via-yellow-400 to-yellow-800 z-[6]" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-800 via-yellow-400 to-yellow-800 z-[6]" />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-24"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-yellow-400/60" />
            <span className="text-yellow-400 text-sm tracking-[0.3em] uppercase font-light">Est. Kahuta</span>
            <div className="h-px w-16 bg-yellow-400/60" />
          </div>

          <MagneticHeading
            text="Abbasi Pakwan Center"
            as="h1"
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-2xl"
            ghostClassName="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-yellow-400/30 leading-tight"
          />

          <div className="font-amiri text-xl sm:text-2xl text-yellow-300 mb-3 tracking-wide">عباسی پکوان سینٹر</div>

          <div className="section-divider mb-6" />

          <p className="text-lg sm:text-xl text-yellow-100/90 font-light mb-3 tracking-wide">
            Fresh, Hygienic Pakistani Food & Professional Catering Services
          </p>
          <p className="text-base text-yellow-200/70 mb-6">
            Under the expert hands of{" "}
            <span className="text-yellow-400 font-medium">Ustad Saleem Abbasi</span> &{" "}
            <span className="text-yellow-400 font-medium">Chef Ustad Muhammad Shakoor Khan</span>
          </p>

          <div className="flex justify-center mb-8">
            <GuestCounter start={445} />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <MagneticNode>
              <motion.div
                whileHover={{ scale: 1.08, rotate: -1 }}
                whileTap={{ scale: 0.94 }}
                onMouseEnter={() => { playHover(); playSizzle(0.5); }}
                onClick={playBassDrop}
              >
                <Link
                  href="/booking"
                  data-testid="link-book-catering"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-bold px-8 py-4 rounded-full text-base"
                  style={{ boxShadow: "0 0 30px rgba(218,165,32,0.45), 0 0 60px rgba(218,165,32,0.18)" }}
                >
                  Book Catering
                  <ChevronRight size={18} />
                </Link>
              </motion.div>
            </MagneticNode>
            <MagneticNode>
              <motion.a
                href="tel:03424235740"
                data-testid="link-call-hero"
                whileHover={{ scale: 1.08, rotate: 1 }}
                whileTap={{ scale: 0.94 }}
                onMouseEnter={playHover}
                onClick={playBassDrop}
                className="inline-flex items-center gap-2 border-2 border-yellow-400 text-yellow-300 hover:bg-yellow-400/20 font-semibold px-8 py-4 rounded-full text-base"
                style={{ boxShadow: "inset 0 0 12px rgba(218,165,32,0.2)" }}
              >
                <Phone size={18} />
                Call for Delivery
              </motion.a>
            </MagneticNode>
            <MagneticNode>
              <motion.button
                type="button"
                onClick={() => { setQuizOpen(true); playPop(); vibrate(20); }}
                onMouseEnter={() => { playHover(); }}
                whileHover={{ scale: 1.08, rotate: -0.5 }}
                whileTap={{ scale: 0.94 }}
                data-testid="button-open-taste-quiz"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-red-700 to-red-900 text-yellow-200 font-semibold px-8 py-4 rounded-full text-base border border-yellow-500/50"
                style={{ boxShadow: "0 0 24px rgba(218,165,32,0.4)" }}
              >
                <Sparkles size={18} className="text-yellow-300" />
                Find Your Taste
              </motion.button>
            </MagneticNode>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 float-y">
              <Clock size={14} className="text-yellow-400" />
              <span className="text-yellow-100 text-sm">Open 7 AM – 8 PM</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 float-y float-y-delay">
              <MapPin size={14} className="text-yellow-400" />
              <span className="text-yellow-100 text-sm">Kahuta, 47330</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 float-y float-y-slow">
              <UtensilsCrossed size={14} className="text-yellow-400" />
              <span className="text-yellow-100 text-sm">Delivery 9 AM – 5 PM</span>
            </div>
          </div>

          <div className="flex justify-center">
            <FreshDegCountdown />
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-[6]">
          <div className="w-6 h-10 rounded-full border-2 border-yellow-400/60 flex justify-center pt-2">
            <div className="w-1 h-3 bg-yellow-400/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>
      </CinematicHeroBg>

      <section className="py-16 bg-gradient-to-b from-[#1a0000] to-[#2d0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-500/80 text-sm tracking-[0.3em] uppercase mb-3">Our Pride</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              Specialties of <span className="gold-gradient">Abbasi Pakwan</span>
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Tilt3D
              intensity={14}
              className="relative rounded-2xl overflow-hidden cursor-pointer steam-on-idle group"
              style={{ minHeight: "280px" }}
              testId="card-wedding-banner"
            >
              <LiquidDistort intensity={10} speed={3} className="absolute inset-0">
                <div
                  className="absolute inset-0 bg-cover bg-center breathing"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1547573854-74d2a71d0826?w=800&q=80')` }}
                />
              </LiquidDistort>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              <div className="absolute inset-0 border-2 border-yellow-600/30 rounded-2xl pointer-events-none" />
              <div className="relative z-10 flex flex-col justify-end p-8 h-full" style={{ minHeight: "280px" }}>
                <div className="inline-block bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs tracking-widest uppercase px-3 py-1 rounded-full mb-3 w-fit">Premium Service</div>
                <h3 className="font-serif text-3xl font-bold text-white mb-2">Wedding Catering</h3>
                <p className="text-yellow-100/80 text-sm mb-4">Grand celebrations deserve grand food. From Walima to Baraat — we make your day unforgettable.</p>
                <Link href="/services" data-testid="link-wedding-catering" className="inline-flex items-center gap-2 text-yellow-400 font-semibold text-sm hover:gap-3 transition-all">
                  Learn More <ChevronRight size={16} />
                </Link>
              </div>
            </Tilt3D>

            <Tilt3D
              intensity={14}
              className="relative rounded-2xl overflow-hidden cursor-pointer steam-on-idle group"
              style={{ minHeight: "280px" }}
              testId="card-degi-banner"
            >
              <LiquidDistort intensity={12} speed={4} className="absolute inset-0">
                <div
                  className="absolute inset-0 bg-cover bg-center breathing"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80')` }}
                />
              </LiquidDistort>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              <div className="absolute inset-0 border-2 border-yellow-600/30 rounded-2xl pointer-events-none" />
              <div className="relative z-10 flex flex-col justify-end p-8 h-full" style={{ minHeight: "280px" }}>
                <div className="inline-block bg-red-700/30 border border-red-500/40 text-red-300 text-xs tracking-widest uppercase px-3 py-1 rounded-full mb-3 w-fit">Traditional</div>
                <h3 className="font-serif text-3xl font-bold text-white mb-2">Degi Pakwan</h3>
                <p className="text-yellow-100/80 text-sm mb-4">Authentic slow-cooked degi cuisine — Qorma, Biryani, Pulao in traditional degs for every occasion.</p>
                <Link href="/menu" data-testid="link-degi-pakwan" className="inline-flex items-center gap-2 text-yellow-400 font-semibold text-sm hover:gap-3 transition-all">
                  View Menu <ChevronRight size={16} />
                </Link>
              </div>
            </Tilt3D>
          </div>
        </div>
      </section>

      {/* Anime cooking loops — fills the visual space between sections */}
      <section className="py-16 bg-gradient-to-b from-[#2d0000] via-[#1a0000] to-[#2d0000] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <p className="text-yellow-500/80 text-sm tracking-[0.3em] uppercase mb-3">In the Royal Kitchen</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
              Watch the <span className="gold-gradient">Magic</span> Unfold
            </h2>
            <div className="section-divider mb-3" />
            <p className="text-yellow-200/65 text-sm max-w-xl mx-auto">
              Slow-cooked degs steaming in the dawn, knives dancing on cedar boards, basmati rice cascading like gold rain.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-end">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <SteamingDeg />
                <div className="font-serif text-yellow-300 text-lg mt-4">The Steaming Deg</div>
                <div className="font-amiri text-yellow-200/60 text-sm">دیگ کی خوشبو</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="text-center">
                <ChefKnife />
                <div className="font-serif text-yellow-300 text-lg mt-4">The Ustad's Blade</div>
                <div className="font-amiri text-yellow-200/60 text-sm">استاد کی چھری</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="text-center">
                <FallingRice />
                <div className="font-serif text-yellow-300 text-lg mt-4">The Golden Rice</div>
                <div className="font-amiri text-yellow-200/60 text-sm">سنہری چاول</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-red-700/70 text-sm tracking-[0.3em] uppercase mb-3">Why Choose Us</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              The Abbasi Pakwan <span className="text-red-700">Experience</span>
            </h2>
            <div className="section-divider mb-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <Tilt3D
                key={i}
                intensity={12}
                className="bg-white rounded-xl p-6 shadow-md border border-yellow-100 text-center group float-y"
                testId={`card-feature-${i}`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                  {feat.icon}
                </div>
                <h3 className="font-serif font-bold text-gray-900 text-lg mb-2">{feat.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feat.desc}</p>
              </Tilt3D>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#6B0000] to-[#3D0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">The Maestros</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              Our Master <span className="text-yellow-400">Chefs</span>
            </h2>
            <div className="section-divider mb-4" />
            <p className="text-yellow-200/70 max-w-xl mx-auto text-sm">
              Decades of culinary expertise, passion for authentic taste, and commitment to hygiene make Abbasi Pakwan the most trusted name in Kahuta.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {chefs.map((chef, i) => (
              <Tilt3D
                key={i}
                intensity={20}
                className="bg-white/10 backdrop-blur-sm border border-yellow-600/30 rounded-2xl p-8 text-center transition-colors"
                testId={`card-chef-${i}`}
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center mx-auto mb-4 shadow-xl float-y">
                  <UtensilsCrossed size={32} className="text-white" />
                </div>
                <div className="inline-block bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs tracking-widest uppercase px-3 py-1 rounded-full mb-3">
                  {chef.years} Years Experience
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-1">{chef.name}</h3>
                <p className="text-yellow-400 text-sm mb-3">{chef.title}</p>
                <p className="text-yellow-200/60 text-sm">{chef.expertise}</p>
              </Tilt3D>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#1a0000] to-[#0a0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">Happy Customers</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              What People <span className="text-yellow-400">Say</span>
            </h2>
            <div className="section-divider mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <GlassCard className="p-6 bg-gradient-to-br from-[#1a0000]/85 to-[#3d0000]/75">
                  <div data-testid={`card-testimonial-${i}`}>
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={16} fill="#DAA520" className="text-yellow-500" />
                      ))}
                    </div>
                    <p className="text-yellow-100/85 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center text-black font-bold text-sm">
                        {t.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-yellow-200 text-sm">{t.name}</span>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-red-700/70 text-sm tracking-[0.3em] uppercase mb-3">Find Us</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Visit Us in <span className="text-red-700">Kahuta</span>
              </h2>
              <div className="section-divider mb-6" style={{ margin: "0 0 24px 0" }} />

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-red-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-0.5">Address</p>
                    <p className="text-gray-600 text-sm">Kallar Bypass Rd, opposite Boys High School ground, Kahuta, 47330</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-red-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-0.5">Phone / WhatsApp</p>
                    <a href="tel:03424235740" className="text-red-700 font-medium hover:underline">0342-4235740</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-red-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-0.5">Timings</p>
                    <p className="text-gray-600 text-sm">Dine-in: 7 AM – 8 PM (Daily)</p>
                    <p className="text-gray-600 text-sm">Delivery: 9 AM – 5 PM (Daily)</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:03424235740" data-testid="link-call-info" className="flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-full transition-colors">
                  <Phone size={16} />
                  Call Now
                </a>
                <a href="https://wa.me/923424235740" data-testid="link-whatsapp-info" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-full transition-colors">
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200">
              <iframe
                title="Abbasi Pakwan Center Kahuta Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3315.1!2d73.3899!3d33.5800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df85e0000001%3A0x1!2sKahuta%2C+Pakistan!5e0!3m2!1sen!2s!4v1"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="iframe-map"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-[#6B0000] via-[#8B0000] to-[#6B0000] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Order or Book Catering?
          </h2>
          <p className="text-yellow-200/80 mb-8">
            Call us now or book your event catering. We guarantee fresh, hygienic, and delicious food for every occasion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:03424235740" data-testid="link-call-cta" className="inline-flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-full transition-all shadow-xl text-base">
              <Phone size={18} />
              Call: 0342-4235740
            </a>
            <Link href="/booking" data-testid="link-book-cta" className="inline-flex items-center justify-center gap-2 border-2 border-yellow-400 text-yellow-300 hover:bg-yellow-400/20 font-semibold px-8 py-4 rounded-full transition-all text-base">
              Book an Event
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {quizOpen && <TasteQuiz onClose={() => setQuizOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
