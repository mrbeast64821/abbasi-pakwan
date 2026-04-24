import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, AlertCircle } from "lucide-react";
import GlitchIn from "@/components/cinematic/GlitchIn";
import GoldPulseCard from "@/components/cinematic/GoldPulseCard";
import { useSound } from "@/components/cinematic/SoundProvider";

const CHICKEN_PRICE_NOTE = "Price depends on chicken market rate";

const menuCategories = [
  {
    id: "salan",
    name: "Salan",
    urdu: "سالن",
    icon: "🍛",
    description: "Rich, aromatic gravies cooked with fresh spices and finest ingredients",
    color: "from-red-800 to-red-950",
    items: [
      { name: "Chicken Karahi", urdu: "چکن کڑاہی", emoji: "🍲", desc: "Sizzling wok-cooked chicken with tomatoes and green chillies", price: "Rs. 1,250", priceNote: CHICKEN_PRICE_NOTE, highlight: true },
      { name: "Chicken Qorma", urdu: "چکن قورمہ", emoji: "🍛", desc: "Tender chicken in rich, creamy qorma gravy with whole spices", price: "Rs. 1,250", priceNote: CHICKEN_PRICE_NOTE, highlight: true },
      { name: "Beef Qorma", urdu: "بیف قورمہ", emoji: "🥩", desc: "Slow-cooked beef in aromatic qorma masala — a wedding classic", price: "Market Rate", priceNote: null, highlight: false },
      { name: "White Qorma", urdu: "سفید قورمہ", emoji: "🤍", desc: "Delicate white qorma with cream, yogurt, and subtle spices", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Butter White Karahi", urdu: "بٹر وائٹ کڑاہی", emoji: "🧈", desc: "Creamy white karahi cooked in butter — mild and rich", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Fish Fry", urdu: "فش فرائی", emoji: "🐟", desc: "Crispy golden spiced fish fry — a Kahuta specialty", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Chicken Pakora", urdu: "چکن پکوڑہ", emoji: "🍗", desc: "Juicy chicken pieces in crispy besan batter, freshly fried", price: "Market Rate", priceNote: CHICKEN_PRICE_NOTE, highlight: false },
      { name: "Palak Gosht", urdu: "پالک گوشت", emoji: "🥬", desc: "Tender mutton cooked with fresh spinach and fragrant spices", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Chicken Haleem", urdu: "چکن حلیم", emoji: "🫕", desc: "Slow-cooked chicken and lentil haleem — hearty and wholesome", price: "Market Rate", priceNote: CHICKEN_PRICE_NOTE, highlight: false },
    ],
  },
  {
    id: "rice",
    name: "Chawal",
    urdu: "چاول",
    icon: "🍚",
    description: "Fragrant, perfectly cooked rice dishes for every occasion and palate",
    color: "from-yellow-700 to-yellow-900",
    items: [
      { name: "Chicken Pulao / Biryani", urdu: "چکن پلاؤ / بریانی", emoji: "🍚", desc: "Aromatic chicken pulao or layered biryani with whole spices", price: "Market Rate", priceNote: CHICKEN_PRICE_NOTE, highlight: false },
      { name: "Beef Pulao", urdu: "بیف پلاؤ", emoji: "🥘", desc: "Hearty beef pulao slow-cooked in rich meat broth", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Sindhi Biryani", urdu: "سندھی بریانی", emoji: "🌶️", desc: "Authentic Sindhi-style biryani with potatoes and sour notes", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Chana Pulao", urdu: "چنا پلاؤ", emoji: "🫘", desc: "Fragrant pulao cooked with chickpeas and aromatic whole spices", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Chinese Rice / Manchurian", urdu: "چائنیز رائس / منچورین", emoji: "🥡", desc: "Stir-fried rice with vegetables and sauce, or veg Manchurian", price: "Rs. 2,000", priceNote: null, highlight: true },
      { name: "Egg Fried Rice", urdu: "انڈہ فرائیڈ رائس", emoji: "🍳", desc: "Fluffy fried rice scrambled with fresh eggs and spices", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Sabzi Pulao", urdu: "سبزی پلاؤ", emoji: "🥦", desc: "Light and healthy pulao cooked with seasonal vegetables", price: "Rs. 2,000", priceNote: null, highlight: true },
      { name: "Kabuli Pulao", urdu: "کابلی پلاؤ", emoji: "🫚", desc: "Afghan-style pulao with raisins, carrots, and tender meat", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Bannu Pulao", urdu: "بنوں پلاؤ", emoji: "✨", desc: "Famous KPK-style Bannu Pulao — uniquely fragrant and flavourful", price: "Market Rate", priceNote: null, highlight: false },
    ],
  },
  {
    id: "meetha",
    name: "Meetha",
    urdu: "میٹھا",
    icon: "🍮",
    description: "Traditional Pakistani desserts prepared fresh to sweeten every occasion",
    color: "from-amber-700 to-amber-900",
    items: [
      { name: "Zarda (Simple)", urdu: "زردہ (سادہ)", emoji: "🌟", desc: "Sweet saffron rice with cardamom — a traditional classic", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Zarda (Special)", urdu: "زردہ (اسپیشل)", emoji: "👑", desc: "Special Zarda loaded with nuts, raisins, and silver leaf", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Mutanjan", urdu: "مٹنجن", emoji: "🎊", desc: "Traditional sweet rice with mixed flavours — a wedding staple", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Custard", urdu: "کسٹرڈ", emoji: "🍮", desc: "Silky, chilled custard — light and creamy", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Fruit Trifle", urdu: "فروٹ ٹرائفل", emoji: "🍓", desc: "Layered trifle with fresh seasonal fruits and whipped cream", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Halwa (Simple)", urdu: "حلوہ (سادہ)", emoji: "🍯", desc: "Traditional suji halwa cooked in pure ghee", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Halwa (Makhandi)", urdu: "حلوہ (مکھنڈی)", emoji: "🧡", desc: "Rich makhandi halwa — slow-cooked for deep flavour", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Kheer / Phirni", urdu: "کھیر / پھرنی", emoji: "🥛", desc: "Creamy rice pudding with cardamom and rose water", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Gajar Halwa", urdu: "گاجر کا حلوہ", emoji: "🥕", desc: "Slow-cooked carrot halwa in pure ghee with nuts", price: "Contact for Price", priceNote: null, highlight: false },
      { name: "Gajrela", urdu: "گاجریلہ", emoji: "🍧", desc: "Chilled grated carrot dessert with khoya and cream", price: "Contact for Price", priceNote: null, highlight: false },
    ],
  },
  {
    id: "starters",
    name: "Starters / Others",
    urdu: "اسٹارٹر / دیگر",
    icon: "🥗",
    description: "Starters, sides, drinks and breads to complete your meal",
    color: "from-green-800 to-green-950",
    items: [
      { name: "Fresh Salad", urdu: "تازہ سلاد", emoji: "🥗", desc: "Crisp garden salad with seasonal fresh vegetables", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Russian Salad", urdu: "رشین سلاد", emoji: "🫙", desc: "Creamy Russian salad — a crowd favourite at every event", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Special Chaat", urdu: "اسپیشل چاٹ", emoji: "🌮", desc: "Tangy, spicy chaat with house special masala", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Poori", urdu: "پوری", emoji: "🫓", desc: "Soft, puffed deep-fried bread — served warm", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Kashmiri Chai", urdu: "کشمیری چائے", emoji: "🍵", desc: "Iconic pink Kashmiri chai with cardamom and cream", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Qahwa", urdu: "قہوہ", emoji: "☕", desc: "Aromatic green tea with cardamom, cinnamon, and almonds", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Cold Drinks", urdu: "کولڈ ڈرنکس", emoji: "🥤", desc: "Chilled bottled soft drinks and beverages", price: "Market Rate", priceNote: null, highlight: false },
      { name: "Nan", urdu: "نان", emoji: "🫔", desc: "Freshly baked traditional naan bread", price: "Market Rate", priceNote: null, highlight: false },
    ],
  },
];

const WA_ICON = (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Menu() {
  const { playHover, playSizzle, playBassDrop, vibrate } = useSound();
  const [activeCategory, setActiveCategory] = useState("salan");
  const current = menuCategories.find((c) => c.id === activeCategory)!;
  const onCallClick = () => { playBassDrop(); vibrate([12, 30, 18]); };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <GlitchIn>
      <section className="relative py-20 bg-gradient-to-br from-[#2D0000] via-[#5C0000] to-[#3D0000] text-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23DAA520' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">ہمارا مینو</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-2">
            Digital <span className="text-yellow-400">Menu</span>
          </h1>
          <div className="font-amiri text-xl text-yellow-300/80 mb-4">مینو</div>
          <div className="section-divider mb-5" />
          {/* Prominent Call Button in hero */}
          <motion.a
            href="tel:03424235740"
            data-testid="link-call-hero-menu"
            whileHover={{ scale: 1.07, rotate: -1 }}
            whileTap={{ scale: 0.94 }}
            onMouseEnter={playHover}
            onClick={onCallClick}
            className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-7 py-3.5 rounded-full shadow-xl text-base ring-4 ring-yellow-400/30"
          >
            <Phone size={18} />
            Call: 0342-4235740
          </motion.a>
        </div>
      </section>
      </GlitchIn>

      {/* ===== CHICKEN RATE POLICY — Very Visible Box ===== */}
      <div className="bg-gradient-to-r from-amber-600 to-yellow-500 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-black/20 flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle size={20} className="text-white" />
            </div>
            <div>
              <p className="text-black font-bold text-sm sm:text-base leading-snug">
                🐔 Chicken Rate Policy — قیمتوں کا اصول
              </p>
              <p className="text-black/90 text-sm mt-0.5 leading-relaxed">
                <span className="font-semibold">Prices are subject to chicken market rates.</span> If chicken prices go down, our dish prices will also decrease. We believe in fair and transparent pricing.
              </p>
              <p className="font-amiri text-black/80 text-sm mt-0.5">
                قیمتیں چکن مارکیٹ ریٹ کے مطابق ہیں۔ چکن سستا ہونے پر ہمارے ڈشز کی قیمتیں بھی کم ہو جائیں گی۔
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <section className="bg-[#1a0000] sticky top-16 z-30 border-b border-yellow-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-1 py-3 scrollbar-hide">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                data-testid={`tab-menu-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-yellow-500 text-black shadow-lg"
                    : "text-yellow-200/70 hover:text-yellow-400 hover:bg-white/10"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="font-amiri text-xs opacity-70">{cat.urdu}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-12 bg-[#faf5ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center text-3xl shadow-lg shrink-0`}
            >
              {current.icon}
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">
                  {current.name}
                </h2>
                <span className="font-amiri text-xl text-red-700/70">{current.urdu}</span>
              </div>
              <p className="text-gray-500 text-sm mt-1">{current.description}</p>
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {current.items.map((item, i) => (
              <GoldPulseCard
                key={`${current.id}-${i}`}
                index={i}
                hoverTilt={0.4}
                testId={`card-menu-item-${i}`}
                className={`bg-white rounded-xl p-4 shadow-sm border steam-on-idle group flex flex-col gap-3 ${
                  item.highlight
                    ? "border-yellow-400 ring-1 ring-yellow-300"
                    : "border-yellow-100"
                }`}
              >
                {/* Top row: emoji + name + price */}
                <div className="flex items-start gap-3 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-50 to-yellow-50 border border-yellow-200 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                    {item.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-red-700 transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <p className="font-amiri text-red-700/70 text-sm leading-tight mt-0.5">
                      {item.urdu}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>

                {/* Price badge + note */}
                <div className="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-gray-100">
                  <span
                    className={`inline-flex items-center font-bold text-sm px-3 py-1 rounded-full ${
                      item.price === "Market Rate"
                        ? "bg-gray-100 text-gray-600"
                        : item.price === "Contact for Price"
                        ? "bg-blue-50 text-blue-700 border border-blue-200"
                        : "bg-gradient-to-r from-red-700 to-red-800 text-white shadow-sm"
                    }`}
                  >
                    {item.price === "Market Rate" ? "📊 " : item.price === "Contact for Price" ? "📞 " : "💰 "}
                    {item.price}
                  </span>
                  {item.priceNote && (
                    <span className="text-yellow-700 text-xs italic leading-tight text-right max-w-[120px]">
                      ⚠ {item.priceNote}
                    </span>
                  )}
                </div>
              </GoldPulseCard>
            ))}
          </div>

          {/* Floating Call CTA below grid */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 bg-white border-2 border-yellow-400 rounded-2xl p-6 shadow-md">
            <div className="text-center sm:text-left">
              <p className="font-serif text-lg font-bold text-gray-900">Want to know exact prices?</p>
              <p className="text-gray-500 text-sm">Call us — we'll tell you the latest rates & confirm your order.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <motion.a
                href="tel:03424235740"
                data-testid="link-call-price"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onMouseEnter={() => { playHover(); playSizzle(0.4); }}
                onClick={onCallClick}
                className="inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-bold px-6 py-3 rounded-full shadow-lg text-sm ring-2 ring-red-700/30 hover:ring-red-500/50"
              >
                <Phone size={16} />
                Call 0342-4235740
              </motion.a>
              <motion.a
                href="https://wa.me/923424235740"
                data-testid="link-wa-price"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onMouseEnter={playHover}
                onClick={onCallClick}
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-full text-sm"
              >
                {WA_ICON}
                WhatsApp
              </motion.a>
            </div>
          </div>

          {/* Order Note */}
          <div className="mt-6 bg-gradient-to-r from-red-700 to-red-900 rounded-2xl p-6 sm:p-8 text-white text-center">
            <div className="text-3xl mb-3">📞</div>
            <h3 className="font-serif text-2xl font-bold mb-1">Place Your Order</h3>
            <p className="font-amiri text-red-200/70 text-base mb-2">آرڈر دیں</p>
            <p className="text-red-100/80 text-sm mb-6 max-w-md mx-auto">
              Delivery available <strong>9 AM – 5 PM</strong> · Dine-in <strong>7 AM – 8 PM</strong> · Daily
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.a
                href="tel:03424235740"
                data-testid="link-call-menu"
                whileHover={{ scale: 1.06, rotate: -1 }}
                whileTap={{ scale: 0.94 }}
                onMouseEnter={() => { playHover(); playSizzle(0.5); }}
                onClick={onCallClick}
                className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-3.5 rounded-full shadow-xl text-base"
              >
                <Phone size={18} />
                Call: 0342-4235740
              </motion.a>
              <motion.a
                href="https://wa.me/923424235740"
                data-testid="link-whatsapp-menu"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.06, rotate: 1 }}
                whileTap={{ scale: 0.94 }}
                onMouseEnter={playHover}
                onClick={onCallClick}
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-semibold px-8 py-3.5 rounded-full text-base"
              >
                {WA_ICON}
                WhatsApp Order
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* Catering Note */}
      <GlitchIn>
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 gold-pulse">
            <div className="text-3xl mb-3">🍽️</div>
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-1">
              Catering for Large Events
            </h3>
            <p className="font-amiri text-red-700/60 text-base mb-3">بڑے پروگراموں کے لیے کیٹرنگ</p>
            <p className="text-gray-600 text-sm mb-6">
              All menu items are available for bulk catering — Weddings, Funerals, Corporate Events, and all gatherings. Contact us for customized packages and pricing.
            </p>
            <motion.a
              href="tel:03424235740"
              data-testid="link-catering-menu"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              onMouseEnter={playHover}
              onClick={onCallClick}
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-bold px-10 py-3.5 rounded-full shadow-lg text-base"
            >
              <Phone size={18} />
              Call: 0342-4235740
            </motion.a>
          </div>
        </div>
      </section>
      </GlitchIn>
    </div>
  );
}
