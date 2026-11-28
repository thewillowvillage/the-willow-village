import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { PageHero, Eyebrow } from "../components/design";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const infoCards = [
    {
      icon: Phone,
      color: "#6FA83C",
      title: "Phone",
      main: (
        <a href="tel:+923220277871" className="text-lg text-gray-700 hover:text-[#6FA83C] transition-colors">
          +92 322 0277871
        </a>
      ),
      sub: "Call us for immediate assistance",
    },
    {
      icon: Mail,
      color: "#7FB069",
      title: "Email",
      main: (
        <a href="mailto:thewillovillage@gmail.com" className="text-lg text-gray-700 hover:text-[#6FA83C] transition-colors break-all">
          thewillovillage@gmail.com
        </a>
      ),
      sub: "Send us a detailed message",
    },
    {
      icon: MapPin,
      color: "#F5A623",
      title: "Location",
      main: (
        <p className="text-gray-700 leading-relaxed">
          House# B, 8, Federal B Area Block 12 Gulberg Town, Karachi, 75950
        </p>
      ),
      sub: null,
    },
    {
      icon: Clock,
      color: "#EF7D5C",
      title: "School Hours",
      main: <p className="text-gray-700">Monday - Friday: 9:00 AM - 9:00 PM</p>,
      sub: "Visit by appointment recommended",
    },
  ];

  return (
    <div className="pt-[72px] bg-[#F7F4EC]">
      <PageHero
        eyebrow="We Would Love to Hear from You"
        title="Contact Us"
        subtitle="We're here to answer your questions and welcome you to our community"
      />

      {/* Contact Information & Form */}
      <section className="py-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Eyebrow>Contact Information</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold text-[#4E6327] leading-[1.12] tracking-tight mb-5">
                Get in Touch
              </h2>
              <p className="text-lg text-gray-700 mb-9 leading-relaxed">
                Whether you have questions about our programs, want to schedule a visit, or need information about admissions, we're here to help.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {infoCards.map((card, index) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                    viewport={{ once: true }}
                    className="card-lift bg-white p-6 rounded-3xl shadow-lg border border-[#E4DCC6]"
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${card.color}1f` }}
                    >
                      <card.icon className="w-6 h-6" style={{ color: card.color }} />
                    </div>
                    <h3 className="font-bold text-[#4E6327] mb-2">{card.title}</h3>
                    {card.main}
                    {card.sub && <p className="text-sm text-gray-600 mt-1.5">{card.sub}</p>}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] shadow-2xl p-7 md:p-9 border border-[#E4DCC6] lg:sticky lg:top-24"
            >
              <Eyebrow>Send a Message</Eyebrow>
              <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] mb-7">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-2xl border-2 border-[#E4DCC6] focus:border-[#6FA83C] focus:outline-none transition-colors bg-[#F7F4EC]/60"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-2xl border-2 border-[#E4DCC6] focus:border-[#6FA83C] focus:outline-none transition-colors bg-[#F7F4EC]/60"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-2xl border-2 border-[#E4DCC6] focus:border-[#6FA83C] focus:outline-none transition-colors bg-[#F7F4EC]/60"
                    placeholder="+92 XXX XXXXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 rounded-2xl border-2 border-[#E4DCC6] focus:border-[#6FA83C] focus:outline-none transition-colors resize-none bg-[#F7F4EC]/60"
                    placeholder="Tell us about your child and any questions you have..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#6FA83C] to-[#4E6327] text-white py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 transform hover:scale-[1.02]"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp + Visit — two modern panels */}
      <section className="py-4 pb-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col"
            >
              <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
              <div className="relative flex flex-col flex-1">
                <MessageCircle className="w-14 h-14 mb-5" />
                <h2 className="text-2xl md:text-3xl font-bold mb-3">
                  Chat with Us on WhatsApp
                </h2>
                <p className="text-lg text-white/90 mb-7">
                  For quick questions or to book an appointment, message us on WhatsApp
                </p>
                <a
                  href="https://wa.me/923220277871"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto self-start bg-white text-[#128C7E] px-8 py-3.5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Open WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#2C3D1C] text-white rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col"
            >
              <div aria-hidden className="h-1.5 absolute top-0 inset-x-0 bg-gradient-to-r from-[#6FA83C] via-[#F5A623] to-[#EF7D5C]" />
              <div className="relative flex flex-col flex-1">
                <Eyebrow light>Find Us Here</Eyebrow>
                <div className="flex items-center gap-4 mb-4">
                  <span className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[#9DBE6B]" />
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#F1E7CE]">Visit Our Campus</h3>
                </div>
                <p className="text-lg text-white/90">House# B, 8, Federal B Area Block 12 Gulberg Town,</p>
                <p className="text-lg text-white/90 mb-5">Karachi, 75950</p>
                <p className="text-white/70 mt-auto">
                  We recommend calling ahead to schedule a visit so we can give you our full attention
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
