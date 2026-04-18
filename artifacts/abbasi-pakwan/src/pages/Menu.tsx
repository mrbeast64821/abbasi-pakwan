import { useState } from "react";
import { Phone, Info } from "lucide-react";

const menuCategories = [
  {
    id: "salan",
    name: "Salan",
    urdu: "سالن",
    icon: "🍛",
    description: "Rich, aromatic gravies cooked with fresh spices and finest ingredients",
    color: "from-red-800 to-red-950",
    items: [
      { name: "Chicken Karahi", urdu: "چکن کڑاہی", emoji: "🍲", desc: "Sizzling wok-cooked chicken with tomatoes and green chillies" },
      { name: "Chicken Qorma", urdu: "چکن قورمہ", emoji: "🍛", desc: "Tender chicken in rich, creamy qorma gravy with whole spices" },
      { name: "Beef Qorma", urdu: "بیف قورمہ", emoji: "🥩", desc: "Slow-cooked beef in aromatic qorma masala — a wedding classic" },
      { name: "White Qorma", urdu: "سفید قورمہ", emoji: "🤍", desc: "Delicate white qorma with cream, yogurt, and subtle spices" },
      { name: "Butter White Karahi", urdu: "بٹر وائٹ کڑاہی", emoji: "🧈", desc: "Creamy white karahi cooked in butter — mild and rich" },
      { name: "Fish Fry", urdu: "فش فرائی", emoji: "🐟", desc: "Crispy golden spiced fish fry — a Kahuta specialty" },
      { name: "Chicken Pakora", urdu: "چکن پکوڑہ", emoji: "🍗", desc: "Juicy chicken pieces in crispy besan batter, freshly fried" },
      { name: "Palak Gosht", urdu: "پالک گوشت", emoji: "🥬", desc: "Tender mutton cooked with fresh spinach and fragrant spices" },
      { name: "Chicken Haleem", urdu: "چکن حلیم", emoji: "🫕", desc: "Slow-cooked chicken and lentil haleem — hearty and wholesome" },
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
      { name: "Chicken Pulao / Biryani", urdu: "چکن پلاؤ / بریانی", emoji: "🍚", desc: "Aromatic chicken pulao or layered biryani with whole spices" },
      { name: "Beef Pulao", urdu: "بیف پلاؤ", emoji: "🥘", desc: "Hearty beef pulao slow-cooked in rich meat broth" },
      { name: "Sindhi Biryani", urdu: "سندھی بریانی", emoji: "🌶️", desc: "Authentic Sindhi-style biryani with potatoes and sour notes" },
      { name: "Chana Pulao", urdu: "چنا پلاؤ", emoji: "🫘", desc: "Fragrant pulao cooked with chickpeas and aromatic whole spices" },
      { name: "Chinese Rice", urdu: "چائنیز رائس", emoji: "🥡", desc: "Stir-fried rice with vegetables, soy sauce, and seasonings" },
      { name: "Egg Fried Rice", urdu: "انڈہ فرائیڈ رائس", emoji: "🍳", desc: "Fluffy fried rice scrambled with fresh eggs and spices" },
      { name: "Sabzi Pulao", urdu: "سبزی پلاؤ", emoji: "🥦", desc: "Light and healthy pulao cooked with seasonal vegetables" },
      { name: "Kabuli Pulao", urdu: "کابلی پلاؤ", emoji: "🫚", desc: "Afghan-style pulao with raisins, carrots, and tender meat" },
      { name: "Bannu Pulao", urdu: "بنوں پلاؤ", emoji: "✨", desc: "Famous KPK-style Bannu Pulao — uniquely fragrant and flavourful" },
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
      { name: "Zarda (Simple)", urdu: "زردہ (سادہ)", emoji: "🌟", desc: "Sweet saffron rice with cardamom — a traditional classic" },
      { name: "Zarda (Special)", urdu: "زردہ (اسپیشل)", emoji: "👑", desc: "Special Zarda loaded with nuts, raisins, and silver leaf" },
      { name: "Mutanjan", urdu: "مٹنجن", emoji: "🎊", desc: "Traditional sweet rice with mixed flavours — a wedding staple" },
      { name: "Custard", urdu: "کسٹرڈ", emoji: "🍮", desc: "Silky, chilled custard — light and creamy" },
      { name: "Fruit Trifle", urdu: "فروٹ ٹرائفل", emoji: "🍓", desc: "Layered trifle with fresh seasonal fruits and whipped cream" },
      { name: "Halwa (Simple)", urdu: "حلوہ (سادہ)", emoji: "🍯", desc: "Traditional suji halwa cooked in pure ghee" },
      { name: "Halwa (Makhandi)", urdu: "حلوہ (مکھنڈی)", emoji: "🧡", desc: "Rich makhandi halwa — slow-cooked for deep flavour" },
      { name: "Kheer / Phirni", urdu: "کھیر / پھرنی", emoji: "🥛", desc: "Creamy rice pudding with cardamom and rose water" },
      { name: "Gajar Halwa", urdu: "گاجر کا حلوہ", emoji: "🥕", desc: "Slow-cooked carrot halwa in pure ghee with nuts" },
      { name: "Gajrela", urdu: "گاجریلہ", emoji: "🍧", desc: "Chilled grated carrot dessert with khoya and cream" },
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
      { name: "Fresh Salad", urdu: "تازہ سلاد", emoji: "🥗", desc: "Crisp garden salad with seasonal fresh vegetables" },
      { name: "Russian Salad", urdu: "رشین سلاد", emoji: "🫙", desc: "Creamy Russian salad — a crowd favourite at every event" },
      { name: "Special Chaat", urdu: "اسپیشل چاٹ", emoji: "🌮", desc: "Tangy, spicy chaat with house special masala" },
      { name: "Poori", urdu: "پوری", emoji: "🫓", desc: "Soft, puffed deep-fried bread — served warm" },
      { name: "Kashmiri Chai", urdu: "کشمیری چائے", emoji: "🍵", desc: "Iconic pink Kashmiri chai with cardamom and cream" },
      { name: "Qahwa", urdu: "قہوہ", emoji: "☕", desc: "Aromatic green tea with cardamom, cinnamon, and almonds" },
      { name: "Cold Drinks", urdu: "کولڈ ڈرنکس", emoji: "🥤", desc: "Chilled bottled soft drinks and beverages" },
      { name: "Nan", urdu: "نان", emoji: "🫔", desc: "Freshly baked traditional naan bread" },
    ],
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("salan");

  const current = menuCategories.find((c) => c.id === activeCategory)!;

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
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
          <div className="section-divider mb-4" />
          <p className="text-yellow-200/70 text-base">
            Freshly prepared, hygienic, and full of authentic Pakistani flavour
          </p>
        </div>
      </section>

      {/* Pricing Policy Note */}
      <div className="bg-yellow-50 border-b border-yellow-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-start gap-3">
            <Info size={18} className="text-yellow-700 mt-0.5 shrink-0" />
            <div>
              <p className="text-yellow-800 text-sm font-medium">
                <span className="font-bold">Pricing Policy:</span> Prices are subject to chicken market rates. If chicken prices go down, our dish prices will also decrease.
              </p>
              <p className="text-yellow-700/70 text-xs mt-0.5 font-amiri">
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
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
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
              <div
                key={i}
                data-testid={`card-menu-item-${i}`}
                className="bg-white rounded-xl p-5 shadow-sm border border-yellow-100 menu-item-hover group flex items-start gap-4"
              >
                {/* Emoji */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-50 to-yellow-50 border border-yellow-200 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                  {item.emoji}
                </div>
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap mb-0.5">
                    <h3 className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-red-700 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <p className="font-amiri text-red-700/70 text-sm leading-tight mb-1">
                    {item.urdu}
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Note */}
          <div className="mt-10 bg-gradient-to-r from-red-700 to-red-900 rounded-2xl p-6 sm:p-8 text-white text-center">
            <div className="text-3xl mb-3">📞</div>
            <h3 className="font-serif text-2xl font-bold mb-1">Place Your Order</h3>
            <p className="font-amiri text-red-200/70 text-base mb-2">آرڈر دیں</p>
            <p className="text-red-100/80 text-sm mb-6 max-w-md mx-auto">
              Call or WhatsApp us for delivery (9 AM – 5 PM) or dine-in (7 AM – 8 PM). Prices available on call.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:03424235740"
                data-testid="link-call-menu"
                className="inline-flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-3 rounded-full transition-colors shadow-lg"
              >
                <Phone size={16} />
                Call: 0342-4235740
              </a>
              <a
                href="https://wa.me/923424235740"
                data-testid="link-whatsapp-menu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Catering Note */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8">
            <div className="text-3xl mb-3">🍽️</div>
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-1">
              Catering for Large Events
            </h3>
            <p className="font-amiri text-red-700/60 text-base mb-3">بڑے پروگراموں کے لیے کیٹرنگ</p>
            <p className="text-gray-600 text-sm mb-4">
              All menu items are available for bulk catering — Weddings, Funerals, Corporate Events, and all gatherings. Contact us for customized packages and pricing.
            </p>
            <a
              href="tel:03424235740"
              data-testid="link-catering-menu"
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full transition-colors"
            >
              <Phone size={16} />
              Call for Catering Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
