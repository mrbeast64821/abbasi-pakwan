import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, CheckCircle, Send } from "lucide-react";
import GlitchIn from "@/components/cinematic/GlitchIn";
import GoldPulseCard from "@/components/cinematic/GoldPulseCard";
import { useSound } from "@/components/cinematic/SoundProvider";
import { useWaxSeal } from "@/components/cinematic/WaxSeal";

type FormData = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  location: string;
  menu: string;
  message: string;
};

const eventTypes = [
  "Wedding (Walima)",
  "Wedding (Baraat)",
  "Wedding (Mehndi)",
  "Funeral / Khatam",
  "Birthday Party",
  "Corporate Event",
  "Family Gathering",
  "Other",
];

export default function Booking() {
  const { playHover, playSizzle, playBassDrop, playEnter, playStamp, vibrate } = useSound();
  const { stamp: stampSeal } = useWaxSeal();
  const onCallClick = () => { playBassDrop(); vibrate([12, 30, 18]); };
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    eventDate: "",
    guestCount: "",
    location: "",
    menu: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.eventType) newErrors.eventType = "Please select event type";
    if (!formData.eventDate) newErrors.eventDate = "Please select event date";
    if (!formData.guestCount.trim()) newErrors.guestCount = "Guest count is required";
    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    playBassDrop();
    playStamp();
    vibrate([20, 40, 30]);
    stampSeal("ABBASI");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <GlitchIn>
      <section className="relative py-20 bg-gradient-to-br from-[#2D0000] via-[#5C0000] to-[#3D0000] text-center">
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <p className="text-yellow-400/70 text-sm tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Book & <span className="text-yellow-400">Contact</span>
          </h1>
          <div className="section-divider mb-4" />
          <p className="text-yellow-200/70 text-base">
            Book catering for your event or reach out for delivery orders
          </p>
        </div>
      </section>
      </GlitchIn>

      {/* Quick Contact Bar */}
      <section className="bg-yellow-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-black text-sm font-semibold">
            <motion.a
              href="tel:03424235740"
              data-testid="link-call-quick"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onMouseEnter={() => { playHover(); playSizzle(0.4); }}
              onClick={onCallClick}
              className="flex items-center gap-2 hover:underline"
            >
              <Phone size={16} />
              Call Now: 0342-4235740
            </motion.a>
            <span className="hidden sm:block text-black/40">|</span>
            <motion.a
              href="https://wa.me/923424235740"
              data-testid="link-wa-quick"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onMouseEnter={() => { playHover(); playSizzle(0.4); }}
              onClick={onCallClick}
              className="flex items-center gap-2 hover:underline"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp: 0342-4235740
            </motion.a>
            <span className="hidden sm:block text-black/40">|</span>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              Delivery: 9 AM – 5 PM Daily
            </div>
          </div>
        </div>
      </section>

      <GlitchIn>
      <section className="py-12 bg-[#faf5ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="gold-pulse bg-white rounded-2xl shadow-md border border-yellow-100 p-6 sm:p-8"
              >
                <h2 className="font-serif text-2xl font-bold text-gray-900 mb-1">
                  Event Booking Form
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  Fill in your details and we'll get back to you with a customized quote.
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 border-2 border-green-500 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">
                      Booking Received!
                    </h3>
                    <p className="text-gray-600 text-sm mb-6">
                      Thank you, <span className="font-semibold">{formData.name}</span>! We've received your booking request for{" "}
                      <span className="font-semibold">{formData.eventType}</span>. Our team will call you on{" "}
                      <span className="font-semibold text-red-700">{formData.phone}</span> shortly to confirm.
                    </p>
                    <motion.a
                      href="tel:03424235740"
                      data-testid="link-call-confirm"
                      whileHover={{ scale: 1.07 }}
                      whileTap={{ scale: 0.94 }}
                      onMouseEnter={() => { playHover(); playSizzle(0.5); }}
                      onClick={onCallClick}
                      className="inline-flex items-center gap-2 bg-red-700 text-white font-semibold px-8 py-3 rounded-full"
                      style={{ boxShadow: "0 0 30px rgba(218,165,32,0.35)" }}
                    >
                      <Phone size={16} />
                      Call for Immediate Confirmation
                    </motion.a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          data-testid="input-name"
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100 ${
                            errors.name ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                          }`}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          data-testid="input-phone"
                          placeholder="03XX-XXXXXXX"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100 ${
                            errors.phone ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        data-testid="input-email"
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Event Type */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Event Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleChange}
                          data-testid="select-event-type"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100 ${
                            errors.eventType ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                          }`}
                        >
                          <option value="">Select event type</option>
                          {eventTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.eventType && (
                          <p className="text-red-500 text-xs mt-1">{errors.eventType}</p>
                        )}
                      </div>

                      {/* Event Date */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Event Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleChange}
                          data-testid="input-event-date"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100 ${
                            errors.eventDate ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                          }`}
                        />
                        {errors.eventDate && (
                          <p className="text-red-500 text-xs mt-1">{errors.eventDate}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Guest Count */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Number of Guests <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="guestCount"
                          value={formData.guestCount}
                          onChange={handleChange}
                          data-testid="input-guest-count"
                          placeholder="e.g. 200"
                          min="1"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100 ${
                            errors.guestCount ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
                          }`}
                        />
                        {errors.guestCount && (
                          <p className="text-red-500 text-xs mt-1">{errors.guestCount}</p>
                        )}
                      </div>

                      {/* Location */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Event Location
                        </label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          data-testid="input-location"
                          placeholder="City or venue name"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100"
                        />
                      </div>
                    </div>

                    {/* Menu Preference */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Menu Preference
                      </label>
                      <select
                        name="menu"
                        value={formData.menu}
                        onChange={handleChange}
                        data-testid="select-menu"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      >
                        <option value="">Select cuisine preference</option>
                        <option value="Pakistani">Pakistani (Qorma, Biryani, Pulao)</option>
                        <option value="BBQ">BBQ (Kabab, Tikka, Boti)</option>
                        <option value="Chinese">Chinese</option>
                        <option value="Mixed">Mixed (Pakistani + BBQ)</option>
                        <option value="Custom">Custom (I'll discuss on call)</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Additional Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        data-testid="textarea-message"
                        placeholder="Any special requirements, dietary needs, or questions..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100 resize-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      data-testid="button-submit-booking"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onMouseEnter={() => { playHover(); playSizzle(0.7); }}
                      className="w-full flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-md text-base"
                      style={{ boxShadow: "0 0 40px rgba(218,165,32,0.45)" }}
                    >
                      <Send size={18} />
                      Submit Booking Request
                    </motion.button>

                    <p className="text-center text-gray-400 text-xs">
                      We'll call you within 24 hours to confirm your booking
                    </p>
                  </form>
                )}
              </motion.div>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-5">
              {/* Call Now Box */}
              <GoldPulseCard index={0} hoverTilt={0.5} sizzle={false} className="bg-gradient-to-br from-red-700 to-red-900 rounded-2xl p-6 text-white">
                <div className="text-3xl mb-3">📞</div>
                <h3 className="font-serif text-xl font-bold mb-2">Prefer to Call?</h3>
                <p className="text-red-100/80 text-sm mb-4">
                  Call us directly for immediate booking confirmation and delivery orders.
                </p>
                <motion.a
                  href="tel:03424235740"
                  data-testid="link-call-sidebar"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => { playHover(); playSizzle(0.5); }}
                  onClick={onCallClick}
                  className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-4 py-3 rounded-xl w-full text-sm"
                  style={{ boxShadow: "0 0 25px rgba(218,165,32,0.5)" }}
                >
                  <Phone size={16} />
                  0342-4235740
                </motion.a>
              </GoldPulseCard>

              {/* WhatsApp Box */}
              <GoldPulseCard index={1} hoverTilt={-0.5} sizzle={false} className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-6">
                <div className="text-3xl mb-3">💬</div>
                <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">WhatsApp Order</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Send us your order or inquiry on WhatsApp for quick response.
                </p>
                <motion.a
                  href="https://wa.me/923424235740"
                  data-testid="link-wa-sidebar"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => { playHover(); playSizzle(0.5); }}
                  onClick={onCallClick}
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-3 rounded-xl w-full text-sm"
                  style={{ boxShadow: "0 0 25px rgba(34,197,94,0.4)" }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </motion.a>
              </GoldPulseCard>

              {/* Address */}
              <GoldPulseCard index={2} hoverTilt={0.5} sizzle={false} className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-6">
                <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">Visit Us</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-red-700 mt-0.5 shrink-0" />
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Kallar Bypass Rd, opposite Boys High School ground, Kahuta, 47330
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={16} className="text-red-700 shrink-0" />
                    <div className="text-gray-600 text-sm">
                      <div>Open: 7 AM – 8 PM</div>
                      <div className="text-gray-400 text-xs">Delivery: 9 AM – 5 PM</div>
                    </div>
                  </div>
                </div>
              </GoldPulseCard>

              {/* Map */}
              <GoldPulseCard index={3} hoverTilt={-0.4} sizzle={false} className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                <iframe
                  title="Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3315.1!2d73.3899!3d33.5800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df85e0000001%3A0x1!2sKahuta%2C+Pakistan!5e0!3m2!1sen!2s!4v1"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  data-testid="iframe-map-sidebar"
                />
              </GoldPulseCard>
            </div>
          </div>
        </div>
      </section>
      </GlitchIn>
    </div>
  );
}
