import { useState } from "react";
import { Phone } from "lucide-react";

const menuCategories = [
  {
    id: "salan",
    name: "Salan",
    urdu: "سالن",
    icon: "🍛",
    description: "Rich, aromatic gravies cooked with fresh spices and finest ingredients",
    color: "from-red-800 to-red-950",
    items: [
      { name: "Chicken Qorma", desc: "Tender chicken in rich, creamy qorma gravy" },
      { name: "Chicken Karahi", desc: "Freshly cooked karahi with tomatoes and spices" },
      { name: "Beef Qorma", desc: "Slow-cooked beef in aromatic qorma masala" },
      { name: "Fish Fry", desc: "Crispy spiced fish fry — a Kahuta specialty" },
      { name: "White Qorma", desc: "Delicate white qorma with cream and subtle spices" },
    ],
  },
  {
    id: "rice",
    name: "Rice Dishes",
    urdu: "چاول",
    icon: "🍚",
    description: "Fragrant, perfectly cooked rice dishes for every palate",
    color: "from-yellow-700 to-yellow-900",
    items: [
      { name: "Chicken Pulao", desc: "Aromatic chicken pulao with whole spices" },
      { name: "Chicken Biryani", desc: "Layered biryani with marinated chicken" },
      { name: "Beef Pulao", desc: "Hearty beef pulao with rich broth" },
      { name: "Sindhi Biryani", desc: "Authentic Sindhi-style biryani with potatoes" },
      { name: "Chinese Rice", desc: "Stir-fried rice with vegetables and sauces" },
      { name: "Egg Fried Rice", desc: "Fluffy fried rice with scrambled eggs" },
    ],
  },
  {
    id: "meetha",
    name: "Sweet (Meetha)",
    urdu: "میٹھا",
    icon: "🍮",
    description: "Traditional Pakistani desserts to sweeten your meal",
    color: "from-amber-700 to-amber-900",
    items: [
      { name: "Zarda", desc: "Sweet saffron rice with nuts and raisins" },
      { name: "Mutanjan", desc: "Traditional sweet rice — a wedding classic" },
      { name: "Custard", desc: "Creamy, chilled custard with fruit" },
      { name: "Fruit Trifle", desc: "Layered trifle with fresh fruits and cream" },
      { name: "Kheer", desc: "Traditional rice pudding with cardamom" },
      { name: "Gajar Halwa", desc: "Slow-cooked carrot halwa with ghee and nuts" },
    ],
  },
  {
    id: "starters",
    name: "Starters & Salad",
    urdu: "سلاد و اسٹارٹر",
    icon: "🥗",
    description: "Fresh starters and salads to begin your meal",
    color: "from-green-800 to-green-950",
    items: [
      { name: "Fresh Salad", desc: "Crisp garden salad with seasonal vegetables" },
      { name: "Russian Salad", desc: "Creamy Russian salad — a party favorite" },
      { name: "Special Chaat", desc: "Tangy, spicy chaat with special masala" },
      { name: "Raita", desc: "Cooling yogurt raita with cucumber and mint" },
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
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23DAA520' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">Our Menu</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Digital <span className="text-yellow-400">Menu</span>
          </h1>
          <div className="section-divider mb-4" />
          <p className="text-yellow-200/70 text-base">
            Freshly prepared, hygienic, and full of authentic Pakistani flavor
          </p>
        </div>
      </section>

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
                <span className="text-xs opacity-60">{cat.urdu}</span>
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
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center text-3xl shadow-lg shrink-0`}>
              {current.icon}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">{current.name}</h2>
                <span className="font-amiri text-xl text-red-700/60">{current.urdu}</span>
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
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-md">
                  <span className="text-yellow-400 text-sm font-bold font-serif">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-red-700 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Note */}
          <div className="mt-10 bg-gradient-to-r from-red-700 to-red-900 rounded-2xl p-6 sm:p-8 text-white text-center">
            <div className="text-3xl mb-3">📞</div>
            <h3 className="font-serif text-2xl font-bold mb-2">Place Your Order</h3>
            <p className="text-red-100/80 text-sm mb-6 max-w-md mx-auto">
              Prices are available on call. Order via phone or WhatsApp for delivery (9 AM – 5 PM) or dine-in (7 AM – 8 PM).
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
            <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">
              Catering for Large Events
            </h3>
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
