import { Toaster } from "@/components/ui/sonner";
import {
  Award,
  CheckCircle,
  ChevronRight,
  Facebook,
  HeadphonesIcon,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Shield,
  TrendingUp,
  Twitter,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ────────────────────────────────────────────────────────────────────────────
// Data
// ────────────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Projects", href: "#projects" },
  { label: "Clients", href: "#clients" },
  { label: "Careers", href: "#careers" },
  { label: "Contact Us", href: "#contact" },
];

const SERVICES = [
  {
    color: "brand-red",
    headerBg: "#C0271A",
    title: "Asset Leasing",
    description:
      "Comprehensive leasing solutions for IT & office equipment, medical devices, construction machinery, and industrial gensets.",
    bullets: [
      "IT & Office Equipment",
      "Medical Equipment",
      "Construction & Mining",
      "Industrial Gensets",
    ],
    image: "/assets/generated/service-it-equipment.dim_800x600.jpg",
  },
  {
    color: "brand-blue",
    headerBg: "#6BB8D4",
    title: "Equipment & Spares Trading",
    description:
      "End-to-end procurement, supply, and trading of industrial equipment and spare parts across all major sectors.",
    bullets: [
      "Industrial Procurement",
      "Spares Supply Chain",
      "OEM Parts",
      "Maintenance Support",
    ],
    image: "/assets/generated/service-construction.dim_800x600.jpg",
  },
  {
    color: "brand-yellow",
    headerBg: "#F0B429",
    title: "Energy Solutions",
    description:
      "Natural gas-based gensets and renewable energy solutions to power your operations efficiently and sustainably.",
    bullets: [
      "GE Jenbacher Gensets",
      "Natural Gas Solutions",
      "Renewable Energy",
      "Power Management",
    ],
    image: "/assets/generated/service-genset.dim_800x600.jpg",
  },
  {
    color: "brand-green",
    headerBg: "#3D5A2E",
    title: "High-Performance Tyres",
    description:
      "Authorized Yokohama ATG Tyres distributorship in Telangana, supplying premium tyres for industrial and off-road applications.",
    bullets: [
      "Yokohama ATG Tyres",
      "Telangana Distributorship",
      "Off-Road Solutions",
      "Industrial Grade",
    ],
    image: "/assets/generated/service-medical.dim_800x600.jpg",
  },
];

const INDUSTRIES = [
  { icon: "🛢️", name: "Oil & Gas" },
  { icon: "⚡", name: "Power & Energy" },
  { icon: "💻", name: "IT & Infrastructure" },
  { icon: "🏥", name: "Medical & Healthcare" },
  { icon: "⛏️", name: "Mining & Construction" },
];

const PROJECTS = [
  {
    state: "Assam",
    type: "Oil & Gas",
    equipment: "Industrial Gensets",
    description:
      "Deployed GE Jenbacher natural gas gensets for oil field operations, ensuring 24/7 uninterrupted power supply.",
    color: "#C0271A",
  },
  {
    state: "Uttar Pradesh",
    type: "IT & Infrastructure",
    equipment: "IT Equipment Leasing",
    description:
      "End-to-end IT equipment leasing for state government offices, covering 500+ workstations and servers.",
    color: "#6BB8D4",
  },
  {
    state: "Haryana",
    type: "Construction",
    equipment: "Construction Equipment",
    description:
      "Supplied excavators, loaders, and cranes for a major highway infrastructure development project.",
    color: "#F0B429",
  },
  {
    state: "Andhra Pradesh",
    type: "Medical & Healthcare",
    equipment: "Medical Equipment",
    description:
      "Leased CT scan machines and diagnostic equipment to district hospitals, improving healthcare access.",
    color: "#3D5A2E",
  },
  {
    state: "Telangana",
    type: "Tyres",
    equipment: "Yokohama ATG Tyres",
    description:
      "Established Yokohama ATG Tyre distribution network across Telangana for construction and mining sectors.",
    color: "#C0271A",
  },
  {
    state: "Maharashtra",
    type: "Energy",
    equipment: "Energy Solutions",
    description:
      "Provided comprehensive energy solutions for an industrial manufacturing client in Pune.",
    color: "#6BB8D4",
  },
  {
    state: "Gujarat",
    type: "Mining",
    equipment: "Mining Equipment",
    description:
      "Leased heavy-duty mining equipment for a large-scale mineral extraction project.",
    color: "#3D5A2E",
  },
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Flexible Leasing",
    description:
      "Low upfront investment with flexible tenure options tailored to your business needs.",
  },
  {
    icon: Shield,
    title: "Reduced Financial Risk",
    description:
      "Improve liquidity and reduce balance sheet exposure with our structured leasing products.",
  },
  {
    icon: HeadphonesIcon,
    title: "End-to-End Support",
    description:
      "From planning to execution, our team is with you at every step of the asset lifecycle.",
  },
  {
    icon: Award,
    title: "Trusted Partner",
    description:
      "Trusted by leading organizations across Oil & Gas, Healthcare, IT, and Infrastructure sectors.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "PASPL's flexible leasing model helped us scale our IT infrastructure rapidly without tying up capital. Their support team is exceptional.",
    name: "Rajesh Kumar",
    title: "CTO, TechCorp India Pvt. Ltd.",
    initials: "RK",
  },
  {
    quote:
      "We deployed 10 industrial gensets through PASPL for our oil field in Assam. The process was smooth and professional from start to finish.",
    name: "Suresh Mehta",
    title: "Operations Director, PetroChem Solutions",
    initials: "SM",
  },
  {
    quote:
      "The Yokohama ATG tyres sourced through PASPL's Telangana network have significantly improved our equipment uptime on site.",
    name: "Priya Reddy",
    title: "Procurement Head, Infrastructure Builders Ltd.",
    initials: "PR",
  },
];

const JOB_OPENINGS = [
  {
    title: "Sales Manager",
    location: "Hyderabad",
    type: "Full-time",
    dept: "Sales",
  },
  {
    title: "Finance Analyst",
    location: "Hyderabad",
    type: "Full-time",
    dept: "Finance",
  },
  {
    title: "Equipment Specialist",
    location: "Mumbai",
    type: "Full-time",
    dept: "Operations",
  },
];

// ────────────────────────────────────────────────────────────────────────────
// Components
// ────────────────────────────────────────────────────────────────────────────

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Update scroll state
  if (typeof window !== "undefined") {
    window.addEventListener(
      "scroll",
      () => {
        setScrolled(window.scrollY > 20);
      },
      { passive: true },
    );
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#home" className="flex-shrink-0">
            <img
              src="/assets/uploads/logo_paspl_2-019d3da0-f599-74cb-8dd9-072900cef4a3-1.png"
              alt="PASPL Logo"
              className="h-10 lg:h-12 w-auto"
            />
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                className="text-sm font-medium text-gray-700 hover:text-[#C0271A] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              data-ocid="nav.request_quote.button"
              className="ml-2 px-4 py-2 bg-[#0F2A3A] text-white text-sm font-bold rounded-md hover:bg-[#1a3a50] transition-colors"
            >
              Request Quote
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.mobile_menu.toggle"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-lg"
          >
            <nav className="px-4 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 text-sm font-medium text-gray-700 hover:text-[#C0271A] hover:bg-gray-50 rounded transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 py-2 px-4 bg-[#0F2A3A] text-white text-sm font-bold rounded-md text-center block"
              >
                Request Quote
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage:
          "url('/assets/generated/hero-industrial.dim_1920x1080.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(10, 20, 30, 0.65)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-block mb-4 px-3 py-1 bg-[#C0271A]/90 text-white text-xs font-bold uppercase tracking-widest rounded">
            Trusted Across India
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Flexible Asset Leasing &amp; Industrial Solutions Across India
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
            Providing innovative leasing, equipment trading, and energy
            solutions to accelerate your business growth.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#services"
              data-ocid="hero.explore_services.button"
              className="px-8 py-3 bg-[#C0271A] text-white font-bold rounded-md hover:bg-[#a0201a] transition-colors text-base"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              data-ocid="hero.contact_us.button"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded-md hover:bg-white hover:text-[#0F2A3A] transition-colors text-base"
            >
              Contact Us
            </a>
          </div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6"
        >
          {[
            { value: "7+", label: "States Served" },
            { value: "500+", label: "Equipment Units Leased" },
            { value: "5", label: "Industries Covered" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-black text-[#F0B429]">
                {stat.value}
              </div>
              <div className="text-sm text-gray-300 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  const values = [
    "Integrity",
    "Trust",
    "Respect",
    "Discipline",
    "Positive Work Environment",
  ];
  const valueColors = ["#C0271A", "#6BB8D4", "#F0B429", "#3D5A2E", "#0F2A3A"];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F2F5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#C0271A] font-bold text-sm uppercase tracking-widest">
              About PASPL
            </span>
            <h2 className="text-3xl lg:text-4xl font-black text-[#0F2A3A] mt-2 mb-6">
              Precision Asset Solutions Pvt. Ltd.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-base lg:text-lg">
              Precision Asset Solutions Pvt. Ltd. (PASPL) is a fast-growing
              provider of Asset Leasing, Equipment &amp; Spares Trading, Energy
              Solutions, and High-Performance Tyres, supporting key sectors
              including Oil &amp; Gas, Power &amp; Energy, IT, Infrastructure,
              and Mining. A joint venture between Swan Corporation and Divinus
              Alternative Investment Fund Trust, PASPL is committed to
              integrity, trust, and excellence.
            </p>

            <div>
              <p className="font-bold text-[#0F2A3A] mb-3">Our Core Values</p>
              <div className="flex flex-wrap gap-3">
                {values.map((val, i) => (
                  <span
                    key={val}
                    className="px-4 py-1.5 rounded-full text-white text-sm font-bold"
                    style={{ backgroundColor: valueColors[i] }}
                  >
                    {val}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Founded", value: "2020" },
                { label: "Joint Venture", value: "Swan Corp + Divinus" },
                { label: "Headquarters", value: "Hyderabad, India" },
                { label: "Sectors Served", value: "5+ Industries" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-lg p-4 shadow-xs"
                >
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    {item.label}
                  </div>
                  <div className="text-sm font-bold text-[#0F2A3A] mt-1">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div
              className="rounded-2xl overflow-hidden shadow-card aspect-[4/3]"
              style={{
                background: `url('/assets/generated/hero-industrial.dim_1920x1080.jpg') center/cover no-repeat`,
              }}
            />
            <div className="absolute -bottom-4 -right-4 bg-[#C0271A] text-white rounded-xl p-5 shadow-lg">
              <div className="text-3xl font-black">5+</div>
              <div className="text-xs font-medium opacity-90">
                Years of Excellence
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#C0271A] font-bold text-sm uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0F2A3A] mt-2 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Comprehensive solutions spanning asset leasing, equipment trading,
            energy, and tyres — all under one roof.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl overflow-hidden shadow-card hover:shadow-lg transition-shadow group"
              data-ocid={`services.item.${i + 1}`}
            >
              {/* Colored header */}
              <div
                className="h-2"
                style={{ backgroundColor: service.headerBg }}
              />
              {/* Image */}
              <div className="overflow-hidden h-44">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-black text-[#0F2A3A] text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-1.5 mb-4">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <CheckCircle
                        size={14}
                        style={{ color: service.headerBg }}
                        className="flex-shrink-0"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-sm font-bold transition-colors"
                  style={{ color: service.headerBg }}
                >
                  Learn More <ChevronRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section id="industries" className="py-16 bg-[#0F2A3A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl lg:text-3xl font-black text-white">
            Industries We Serve
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Driving growth across critical sectors of the Indian economy
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white/10 hover:bg-[#C0271A] border border-white/10 rounded-xl p-6 text-center transition-all duration-300 group cursor-default"
              data-ocid={`industries.item.${i + 1}`}
            >
              <div className="text-4xl mb-3">{ind.icon}</div>
              <div className="text-white font-bold text-sm">{ind.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#F2F5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#C0271A] font-bold text-sm uppercase tracking-widest">
            Our Portfolio
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0F2A3A] mt-2 mb-4">
            Projects &amp; Case Studies
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Real deployments across India, driving efficiency and growth for our
            clients.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.state}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-lg transition-shadow"
              data-ocid={`projects.item.${i + 1}`}
            >
              <div
                className="h-1.5"
                style={{ backgroundColor: project.color }}
              />
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span
                      className="inline-block px-2 py-0.5 text-white text-xs font-bold rounded mb-2"
                      style={{ backgroundColor: project.color }}
                    >
                      {project.type}
                    </span>
                    <h3 className="font-black text-[#0F2A3A] text-lg">
                      {project.state}
                    </h3>
                  </div>
                  <MapPin
                    size={20}
                    className="text-gray-400 flex-shrink-0 mt-1"
                  />
                </div>
                <p className="text-sm font-bold text-gray-700 mb-2">
                  {project.equipment}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section id="clients" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Why Choose PASPL */}
        <div className="text-center mb-14">
          <span className="text-[#C0271A] font-bold text-sm uppercase tracking-widest">
            Why Us
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0F2A3A] mt-2 mb-4">
            Why Choose PASPL
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-xl bg-[#F2F5F8] hover:shadow-card transition-shadow"
              data-ocid={`benefits.item.${i + 1}`}
            >
              <div className="w-14 h-14 rounded-full bg-[#C0271A]/10 flex items-center justify-center mx-auto mb-4">
                <b.icon size={24} className="text-[#C0271A]" />
              </div>
              <h3 className="font-black text-[#0F2A3A] mb-2">{b.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {b.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-10">
          <span className="text-[#C0271A] font-bold text-sm uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-2xl lg:text-3xl font-black text-[#0F2A3A] mt-2">
            What Our Clients Say
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#F2F5F8] rounded-xl p-6 border-l-4 border-[#C0271A]"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <Zap size={20} className="text-[#F0B429] mb-4" />
              <p className="text-gray-600 italic mb-6 leading-relaxed text-sm">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C0271A] text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-[#0F2A3A] text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CareersSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setSubmitting(true);
    try {
      await actor.submitCareerForm(
        crypto.randomUUID(),
        form.name,
        form.email,
        form.phone,
        form.position,
        form.message,
      );
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", position: "", message: "" });
      toast.success("Application submitted successfully! We'll be in touch.");
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="careers" className="py-20 lg:py-28 bg-[#F2F5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#C0271A] font-bold text-sm uppercase tracking-widest">
            Join Us
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0F2A3A] mt-2 mb-4">
            Careers at PASPL
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Join a fast-growing team that values integrity, innovation, and a
            positive work environment.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Job Openings */}
          <div>
            <h3 className="font-black text-[#0F2A3A] text-xl mb-6">
              Current Openings
            </h3>
            <div className="space-y-4" data-ocid="careers.list">
              {JOB_OPENINGS.map((job, i) => (
                <div
                  key={job.title}
                  className="bg-white rounded-xl p-5 shadow-card flex items-center justify-between"
                  data-ocid={`careers.item.${i + 1}`}
                >
                  <div>
                    <h4 className="font-bold text-[#0F2A3A]">{job.title}</h4>
                    <div className="flex gap-3 mt-1">
                      <span className="text-xs text-gray-500">
                        {job.location}
                      </span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500">{job.dept}</span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-[#3D5A2E] font-medium">
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-sm text-[#C0271A] font-bold hover:underline"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, position: job.title }))
                    }
                    data-ocid={`careers.apply.button.${i + 1}`}
                  >
                    Apply →
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-[#0F2A3A] rounded-xl p-6 text-white">
              <h4 className="font-black text-lg mb-2">Life at PASPL</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                We foster a culture of respect, discipline, and continuous
                growth. Our team members enjoy competitive compensation,
                learning opportunities, and the satisfaction of contributing to
                India's industrial growth story.
              </p>
            </div>
          </div>

          {/* Application Form */}
          <div className="bg-white rounded-xl p-8 shadow-card">
            <h3 className="font-black text-[#0F2A3A] text-xl mb-6">
              Apply Now
            </h3>
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center py-12 text-center"
                data-ocid="careers.success_state"
              >
                <CheckCircle size={48} className="text-[#3D5A2E] mb-4" />
                <p className="font-bold text-[#0F2A3A] text-lg">
                  Application Received!
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  We'll review your application and get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2 bg-[#C0271A] text-white font-bold rounded-md text-sm"
                >
                  Apply for Another Position
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1"
                    htmlFor="career-name"
                  >
                    Full Name *
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#C0271A]"
                    placeholder="Your full name"
                    data-ocid="careers.name.input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-bold text-gray-700 mb-1"
                      htmlFor="career-email"
                    >
                      Email *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#C0271A]"
                      placeholder="you@email.com"
                      data-ocid="careers.email.input"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-bold text-gray-700 mb-1"
                      htmlFor="career-phone"
                    >
                      Phone *
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#C0271A]"
                      placeholder="+91-XXXXX-XXXXX"
                      data-ocid="careers.phone.input"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1"
                    htmlFor="career-position"
                  >
                    Position *
                  </label>
                  <select
                    id="career-position"
                    required
                    value={form.position}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, position: e.target.value }))
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#C0271A] bg-white"
                    data-ocid="careers.position.select"
                  >
                    <option value="">Select a position</option>
                    {JOB_OPENINGS.map((j) => (
                      <option key={j.title} value={j.title}>
                        {j.title}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1"
                    htmlFor="career-message"
                  >
                    Cover Letter / Message
                  </label>
                  <textarea
                    id="career-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#C0271A] resize-none"
                    placeholder="Tell us why you'd be a great fit..."
                    data-ocid="careers.message.textarea"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-[#C0271A] text-white font-bold rounded-md hover:bg-[#a0201a] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  data-ocid="careers.submit.button"
                >
                  {submitting && <Loader2 size={16} className="animate-spin" />}
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    if (!actor) return;
    try {
      await actor.submitContactForm(
        crypto.randomUUID(),
        form.name,
        form.company,
        form.email,
        form.phone,
        form.message,
      );
      setForm({ name: "", company: "", email: "", phone: "", message: "" });
      toast.success(
        "Inquiry submitted! Our team will contact you within 24 hours.",
      );
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#C0271A] font-bold text-sm uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-[#0F2A3A] mt-2 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Ready to explore flexible asset solutions? Reach out to our team
            today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C0271A]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-[#C0271A]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0F2A3A]">Corporate Office</h4>
                  <p className="text-gray-500 text-sm mt-1">
                    PASPL Corporate Office
                    <br />
                    Hyderabad, Telangana, India — 500 032
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#6BB8D4]/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-[#6BB8D4]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0F2A3A]">Phone</h4>
                  <p className="text-gray-500 text-sm mt-1">+91-40-XXXX-XXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F0B429]/20 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-[#F0B429]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0F2A3A]">Email</h4>
                  <p className="text-gray-500 text-sm mt-1">info@paspl.in</p>
                </div>
              </div>
            </div>

            <div className="mt-10 bg-[#F2F5F8] rounded-xl p-6">
              <h4 className="font-black text-[#0F2A3A] mb-3">Business Hours</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="font-bold">9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-bold">10:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-bold text-[#C0271A]">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-[#F2F5F8] rounded-xl p-8">
            <h3 className="font-black text-[#0F2A3A] text-xl mb-6">
              Send an Inquiry
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1"
                    htmlFor="contact-name"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#C0271A]"
                    placeholder="Your name"
                    data-ocid="contact.name.input"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1"
                    htmlFor="contact-company"
                  >
                    Company *
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, company: e.target.value }))
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#C0271A]"
                    placeholder="Company name"
                    data-ocid="contact.company.input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1"
                    htmlFor="contact-email"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#C0271A]"
                    placeholder="you@company.com"
                    data-ocid="contact.email.input"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1"
                    htmlFor="contact-phone"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#C0271A]"
                    placeholder="+91-XXXXX"
                    data-ocid="contact.phone.input"
                  />
                </div>
              </div>
              <div>
                <label
                  className="block text-sm font-bold text-gray-700 mb-1"
                  htmlFor="contact-message"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#C0271A] resize-none"
                  placeholder="Tell us about your requirements..."
                  data-ocid="contact.message.textarea"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-[#C0271A] text-white font-bold rounded-md hover:bg-[#a0201a] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                data-ocid="contact.submit.button"
              >
                {submitting && <Loader2 size={16} className="animate-spin" />}
                {submitting ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "paspl.in";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[#0F2A3A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="/assets/uploads/logo_paspl_2-019d3da0-f599-74cb-8dd9-072900cef4a3-1.png"
              alt="PASPL Logo"
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Trusted Partner for Asset Leasing &amp; Industrial Solutions
              across India.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C0271A] flex items-center justify-center transition-colors"
                data-ocid="footer.linkedin.link"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://twitter.com"
                aria-label="Twitter"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C0271A] flex items-center justify-center transition-colors"
                data-ocid="footer.twitter.link"
              >
                <Twitter size={16} />
              </a>
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C0271A] flex items-center justify-center transition-colors"
                data-ocid="footer.facebook.link"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wide text-xs">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                    data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wide text-xs">
              Our Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wide text-xs">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                <span>
                  PASPL Corporate Office,
                  <br />
                  Hyderabad, Telangana, India
                </span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone size={14} className="flex-shrink-0" />
                <span>+91-40-XXXX-XXXX</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail size={14} className="flex-shrink-0" />
                <span>info@paspl.in</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {year} Precision Asset Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="#home"
              className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#home"
              className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
            >
              Terms of Use
            </a>
          </div>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// App
// ────────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="font-lato">
      <Toaster position="top-right" richColors />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <IndustriesSection />
        <ProjectsSection />
        <ClientsSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
