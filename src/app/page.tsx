"use client";

import { useState } from "react";
import {
  FaPhone,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaClock,
  FaDollarSign,
  FaSmile,
  FaWrench,
  FaWater,
  FaFire,
  FaSearch,
  FaBath,
  FaStar,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { GiPipes } from "react-icons/gi";

const NAVY = "#1B2A4A";
const ORANGE = "#F97316";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: <FaWrench size={28} />,
    title: "Emergency Repairs",
    desc: "Burst pipes, flooding, or broken fixtures — we respond fast, day or night.",
  },
  {
    icon: <FaWater size={28} />,
    title: "Drain Cleaning",
    desc: "Stubborn clogs cleared quickly with professional-grade equipment.",
  },
  {
    icon: <FaFire size={28} />,
    title: "Water Heater Installation",
    desc: "Traditional and tankless water heater installation, repair, and replacement.",
  },
  {
    icon: <FaSearch size={28} />,
    title: "Leak Detection",
    desc: "Advanced detection technology to find hidden leaks before they cause damage.",
  },
  {
    icon: <FaBath size={28} />,
    title: "Bathroom Remodeling",
    desc: "Full plumbing support for bathroom upgrades and complete remodels.",
  },
  {
    icon: <GiPipes size={28} />,
    title: "Pipe Replacement",
    desc: "Old, corroded, or damaged pipes replaced with durable modern materials.",
  },
];

const WHY_US = [
  {
    icon: <FaShieldAlt size={32} />,
    title: "Licensed & Insured",
    desc: "Fully licensed Texas plumbers with comprehensive liability coverage on every job.",
  },
  {
    icon: <FaClock size={32} />,
    title: "24/7 Emergency Service",
    desc: "Plumbing emergencies don't wait for business hours — and neither do we.",
  },
  {
    icon: <FaDollarSign size={32} />,
    title: "Upfront Pricing",
    desc: "You'll know the full cost before we start. No surprises, no hidden fees.",
  },
  {
    icon: <FaSmile size={32} />,
    title: "500+ Happy Customers",
    desc: "Hundreds of Austin homeowners trust us with their plumbing, year after year.",
  },
];

const TESTIMONIALS = [
  {
    name: "Mike R.",
    location: "South Austin",
    rating: 5,
    text: "Had a pipe burst on a Sunday night and these guys showed up within the hour. Fixed it fast, cleaned up after themselves, and the price was exactly what they quoted me over the phone. Couldn't ask for better service.",
  },
  {
    name: "Sarah T.",
    location: "Cedar Park",
    rating: 5,
    text: "My water heater died the week before Thanksgiving. Austin Plumbing Co. had a new tankless unit installed the next morning. The technician was super professional and walked me through everything. I've already recommended them to my neighbors.",
  },
  {
    name: "James K.",
    location: "Round Rock",
    rating: 5,
    text: "We had a slow drain that turned into a full blockage. Called these guys and they came out same day. Used some kind of camera to find the clog, cleared it out, and even showed me what caused it. Great experience overall.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", phone: "", message: "" });
  }

  return (
    <div className="flex flex-col min-h-screen" style={{ fontFamily: "var(--font-inter, sans-serif)" }}>

      {/* ── NAVBAR ── */}
      <header className="sticky top-0 z-50 shadow-md" style={{ backgroundColor: NAVY }}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaWrench color={ORANGE} size={20} />
            <span className="text-white font-bold text-lg">Austin Plumbing Co.</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-gray-200 hover:text-white text-sm font-medium transition-colors">
                {l.label}
              </a>
            ))}
            <a
              href="tel:+15125550187"
              className="flex items-center gap-2 px-4 py-2 rounded-md font-semibold text-sm text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: ORANGE }}
            >
              <FaPhone size={12} />
              (512) 555-0187
            </a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-4 pb-5 flex flex-col gap-3 border-t border-white/10 pt-3">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-gray-200 text-sm font-medium py-1">
                {l.label}
              </a>
            ))}
            <a
              href="tel:+15125550187"
              className="flex items-center gap-2 px-4 py-2 rounded-md font-semibold text-sm text-white w-fit"
              style={{ backgroundColor: ORANGE }}
            >
              <FaPhone size={12} />
              (512) 555-0187
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">

        {/* ── HERO ── */}
        <section className="relative min-h-[90vh] flex items-center">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1600&q=80')" }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(27,42,74,0.85)" }} />

          <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 text-white">
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6"
              style={{ backgroundColor: ORANGE }}
            >
              Austin&apos;s #1 Rated Plumber
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 max-w-2xl">
              Austin&apos;s Most Trusted Plumber
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-lg mb-10">
              Available 24/7 for emergencies. Licensed, insured, and guaranteed.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+15125550187"
                className="flex items-center gap-2 px-8 py-4 rounded-md font-bold text-white text-base shadow-lg transition-opacity hover:opacity-90"
                style={{ backgroundColor: ORANGE }}
              >
                <FaPhone size={14} />
                Call Now
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 px-8 py-4 rounded-md font-bold text-white text-base border-2 border-white hover:bg-white transition-colors"
                style={{ color: "white" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = NAVY; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
              >
                Get a Free Quote
              </a>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-14">
              <p className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: ORANGE }}>What We Do</p>
              <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: NAVY }}>Our Services</h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
                From routine maintenance to urgent repairs, we handle every plumbing need in the Austin area.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((s) => (
                <div key={s.title} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div
                    className="mb-5 w-14 h-14 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "#FFF7ED", color: ORANGE }}
                  >
                    {s.icon}
                  </div>
                  <h3 className="text-base font-bold mb-2" style={{ color: NAVY }}>{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ── */}
        <section id="why-us" className="py-20" style={{ backgroundColor: NAVY }}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-14">
              <p className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: ORANGE }}>Why Austin Plumbing Co.</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Why Choose Us</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {WHY_US.map((w) => (
                <div key={w.title} className="text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: ORANGE, color: "#fff" }}
                  >
                    {w.icon}
                  </div>
                  <h3 className="text-white font-bold text-base mb-2">{w.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section id="testimonials" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-14">
              <p className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: ORANGE }}>Customer Reviews</p>
              <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: NAVY }}>What Our Customers Say</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="bg-gray-50 rounded-xl p-8 border border-gray-100 shadow-sm flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <FaStar key={i} color={ORANGE} size={15} />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                      style={{ backgroundColor: NAVY }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: NAVY }}>{t.name}</p>
                      <p className="text-gray-400 text-xs">{t.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-14">
              <p className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: ORANGE }}>Get In Touch</p>
              <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: NAVY }}>Contact Us</h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
                Call us anytime or fill out the form and we&apos;ll get back to you within the hour.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: ORANGE, color: "#fff" }}>
                    <FaPhone size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-lg" style={{ color: NAVY }}>(512) 555-0187</p>
                    <p className="text-gray-500 text-sm">Available 24/7 for emergencies</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: ORANGE, color: "#fff" }}>
                    <FaMapMarkerAlt size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-lg" style={{ color: NAVY }}>1847 Congress Ave</p>
                    <p className="text-gray-500 text-sm">Austin, TX 78701</p>
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-60">
                  <img
                    src="https://images.unsplash.com/photo-1531162995340-62ee5e6b4b4b?w=800&q=80"
                    alt="Austin, TX"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#FFF7ED", color: ORANGE }}>
                      <FaSmile size={30} />
                    </div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>Thanks! We&apos;ll be in touch soon.</h3>
                    <p className="text-gray-500 text-sm">Expect a call from us within the hour.</p>
                    <button
                      className="mt-6 text-sm underline"
                      style={{ color: ORANGE }}
                      onClick={() => setSubmitted(false)}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold mb-1.5" style={{ color: NAVY }}>
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 transition"
                        style={{ "--tw-ring-color": ORANGE } as React.CSSProperties}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold mb-1.5" style={{ color: NAVY }}>
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="(512) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold mb-1.5" style={{ color: NAVY }}>
                        How Can We Help?
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        placeholder="Describe your plumbing issue..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 transition resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-md text-white font-bold text-sm transition-opacity hover:opacity-90"
                      style={{ backgroundColor: ORANGE }}
                    >
                      Send Message
                    </button>
                    <p className="text-center text-xs text-gray-400">
                      Or call us:{" "}
                      <a href="tel:+15125550187" className="font-semibold" style={{ color: NAVY }}>
                        (512) 555-0187
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="pt-14 pb-6" style={{ backgroundColor: NAVY }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FaWrench color={ORANGE} size={18} />
                <span className="text-white font-bold text-base">Austin Plumbing Co.</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Fast, Reliable Plumbing in Austin, TX. Serving the greater Austin area since 2008.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-400 text-sm">
                  <FaPhone color={ORANGE} size={12} />
                  <a href="tel:+15125550187" className="hover:text-white transition-colors">(512) 555-0187</a>
                </li>
                <li className="flex items-start gap-3 text-gray-400 text-sm">
                  <FaMapMarkerAlt color={ORANGE} size={13} className="mt-0.5 flex-shrink-0" />
                  <span>1847 Congress Ave, Austin, TX 78701</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-center text-gray-500 text-xs mt-6">
            © {new Date().getFullYear()} Austin Plumbing Co. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
