"use client";
import React, { useState } from "react";
import {
  Home,
  Building2,
  Users,
  Wrench,
  FileText,
  ShoppingCart,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { translations } from "@/content/translations/translation";

export default function StandardPropertiesWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [language, setLanguage] = useState<"fr" | "en">("en");

  const t = translations[language];

  const serviceIcons = [
    <Building2 className="w-8 h-8" />,
    <Users className="w-8 h-8" />,
    <Mail className="w-8 h-8" />,
    <Users className="w-8 h-8" />,
    <Wrench className="w-8 h-8" />,
    <FileText className="w-8 h-8" />,
    <ShoppingCart className="w-8 h-8" />,
  ];

  type Section = "home" | "accueil" | "services" | "à propos" | "contact";

  interface ScrollToSection {
    (section: Section): void;
  }

  const scrollToSection: ScrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* LEFT : Hamburger (toujours visible) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-700"
            >
              {mobileMenuOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>

            {/* CENTER : Logo / Nom du site */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <Home className="w-10 h-10 text-blue-600" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-slate-700 rounded-sm transform rotate-12"></div>
              </div>

              <h1 className="text-xl font-bold text-slate-800 -mt-1">
                Standard Properties
              </h1>
              <p className="text-[10px] text-blue-600 font-semibold tracking-wider">
                LIMITED
              </p>
            </div>

            {/* RIGHT : Langue */}
            <div className="flex items-center">
              <button
                onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
                className="px-3 py-1 rounded-md font-medium transition-all bg-blue-600 text-white"
              >
                {language === "fr" ? "EN" : "FR"}
              </button>
            </div>
          </div>
        </div>

        {/* FULLSCREEN MOBILE MENU (même en desktop) */}
        {mobileMenuOpen && (
          <div className="bg-white border-t shadow-lg">
            <div className="px-4 py-4 space-y-3">
              {t.menu.map((item, index) => (
                <button
                  key={item}
                  onClick={() => {
                    scrollToSection(
                      ["accueil", "services", "à propos", "contact"][
                        index
                      ] as Section
                    );
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-lg text-slate-700 hover:bg-blue-50 rounded-lg"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                {t.welcome}
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-slate-800 leading-tight">
                {t.heroTitle}
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed">
                {t.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  {t.contactUs}
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="bg-white text-slate-700 px-8 py-4 rounded-lg font-semibold hover:bg-slate-50 transition-all shadow-lg border-2 border-slate-200"
                >
                  {t.ourServices}
                </button>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform bg-black">
              <video
                key={language} // recharge la vidéo quand on change la langue
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source
                  src={
                    language === "fr"
                      ? "/videos/hero-fr.mp4"
                      : "/videos/hero-en.mp4"
                  }
                  type="video/mp4"
                />
              </video>

              {/* Optionnel : texte par-dessus la vidéo */}
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8 text-white">
                <h3 className="text-2xl font-bold">{t.excellence}</h3>
                <p className="text-sm opacity-90">{t.excellenceDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-16">
          {/* ------------------ 1. RÉSEAUX SOCIAUX ------------------ */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://facebook.com"
              target="_blank"
              className="text-blue-600 hover:text-blue-800 text-3xl"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="text-blue-600 hover:text-blue-800 text-3xl"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="text-blue-600 hover:text-blue-800 text-3xl"
            >
              <i className="fab fa-instagram"></i>
            </a>
          </div>

          {/* ------------------ 2. LIEN VERS AUTRE SITE ------------------ */}
          <div className="text-center">
            <p className="text-xl font-semibold text-slate-700">{t.takeLook}</p>
            <a
              href="https://mickam.com"
              target="_blank"
              className="inline-block mt-4 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              MicKam Ltd
            </a>
          </div>

          {/* ------------------ 3. ABOUT + HISTORY ------------------ */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
              <h3 className="text-3xl font-bold text-slate-800 mb-4">
                {t.aboutTitle}
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t.aboutText}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
              <h3 className="text-3xl font-bold text-slate-800 mb-4">
                {t.history}
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t.historyText}
              </p>
            </div>
          </div>

          {/* ------------------ 4. VISION & MISSION ------------------ */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white shadow-xl">
              <h3 className="text-3xl font-bold mb-4">{t.vision}</h3>
              <p className="text-lg leading-relaxed text-blue-50">
                {t.visionText}
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-8 text-white shadow-xl">
              <h3 className="text-3xl font-bold mb-4">{t.mission}</h3>
              <p className="text-lg leading-relaxed text-slate-50">
                {t.missionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              {t.servicesTitle}
            </h2>
            <p className="text-xl text-slate-600">{t.servicesSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.map((service, index) => (
              <div
                key={index}
                className="
            bg-[var(--body-bg-clr)]
            border border-slate-200 
            shadow-md 
            rounded-xl 
            p-5 
            hover:shadow-xl 
            transition-all 
            transform hover:-translate-y-2
          "
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white mb-4">
                  {serviceIcons[index]}
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  {service.title}
                </h3>

                <p className="text-slate-600">{service.desc}</p>

                <button className="mt-4 flex items-center text-blue-600 font-semibold">
                  {t.learnMore} <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-blue-100">{t.propertiesManaged}</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">1000+</div>
              <div className="text-blue-100">{t.satisfiedClients}</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-100">{t.satisfactionRate}</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10+</div>
              <div className="text-blue-100">{t.yearsExperience}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">{t.ourWork}</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-xl overflow-hidden shadow-lg bg-slate-100">
              <img
                src="/work1.jpg"
                alt="Project 1"
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{t.work1Title}</h3>
                <p className="text-slate-600">{t.work1Desc}</p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg bg-slate-100">
              <img
                src="/work2.jpg"
                alt="Project 2"
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{t.work2Title}</h3>
                <p className="text-slate-600">{t.work2Desc}</p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg bg-slate-100">
              <img
                src="/work3.jpg"
                alt="Project 3"
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{t.work3Title}</h3>
                <p className="text-slate-600">{t.work3Desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            {t.testimonials}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white shadow-lg rounded-2xl">
              <p className="text-slate-700 italic mb-4">“{t.testimony1}”</p>
              <div className="font-bold">{t.client1}</div>
            </div>

            <div className="p-6 bg-white shadow-lg rounded-2xl">
              <p className="text-slate-700 italic mb-4">“{t.testimony2}”</p>
              <div className="font-bold">{t.client2}</div>
            </div>

            <div className="p-6 bg-white shadow-lg rounded-2xl">
              <p className="text-slate-700 italic mb-4">“{t.testimony3}”</p>
              <div className="font-bold">{t.client3}</div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">{t.faq}</h2>

          <div className="space-y-6">
            <details className="p-4 border rounded-xl">
              <summary className="font-semibold cursor-pointer">
                {t.faqQ1}
              </summary>
              <p className="mt-2 text-slate-600">{t.faqA1}</p>
            </details>

            <details className="p-4 border rounded-xl">
              <summary className="font-semibold cursor-pointer">
                {t.faqQ2}
              </summary>
              <p className="mt-2 text-slate-600">{t.faqA2}</p>
            </details>

            <details className="p-4 border rounded-xl">
              <summary className="font-semibold cursor-pointer">
                {t.faqQ3}
              </summary>
              <p className="mt-2 text-slate-600">{t.faqA3}</p>
            </details>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              {t.contactTitle}
            </h2>
            <p className="text-xl text-slate-600">{t.contactSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* LEFT — CONTACT DETAILS */}
            <div className="space-y-8">
              {/* PHONE */}
              <div className="flex items-start space-x-4 bg-slate-50 p-6 rounded-xl">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">{t.phone}</h4>
                  <p className="text-slate-600">+256 752277320</p>
                  <p className="text-slate-600">+256 783980898</p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-start space-x-4 bg-slate-50 p-6 rounded-xl">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">{t.email}</h4>
                  <p className="text-slate-600">
                    info.standardproperties@gmail.com
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="flex items-start space-x-4 bg-slate-50 p-6 rounded-xl">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">
                    {t.location}
                  </h4>
                  <p className="text-slate-600">{t.locationText}</p>
                </div>
              </div>

              {/* SOCIAL MEDIA */}
              <div className="flex space-x-6 mt-6">
                <a
                  href="#"
                  className="text-slate-700 hover:text-blue-600 text-2xl"
                >
                  <i className="fa-brands fa-facebook"></i>
                </a>
                <a
                  href="#"
                  className="text-slate-700 hover:text-blue-600 text-2xl"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a
                  href="#"
                  className="text-slate-700 hover:text-blue-600 text-2xl"
                >
                  <i className="fa-brands fa-twitter"></i>
                </a>
                <a
                  href="#"
                  className="text-slate-700 hover:text-blue-600 text-2xl"
                >
                  <i className="fa-brands fa-linkedin"></i>
                </a>
              </div>
            </div>

            {/* RIGHT — MAP */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.763775752538!2d32.59380927396618!3d0.2995969640533679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbd6bc1e4d1a7%3A0x83a48281f9f7836a!2sTirupati%20Mazima%20Mall!5e0!3m2!1sfr!2sus!4v1763544124316!5m2!1sfr!2sus"
                width="100%"
                height="450"
                loading="lazy"
                className="rounded-2xl border-0"
              ></iframe>
            </div>
          </div>
        </div>

        {/* WHATSAPP FLOATING BUTTON */}
        <a
          href="https://wa.me/256752277320"
          target="_blank"
          className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-xl hover:bg-green-600 transition-all flex items-center justify-center w-16 h-16"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            fill="currentColor"
            viewBox="0 0 448 512"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 224.1 32 100.3 32 0 132.3 0 256c0 45 11.7 88.7 33.9 127.1L0 480l100.1-32.9C137.8 465.3 180.2 480 224 480h.1c123.8 0 224.1-100.3 224.1-224 0-59.1-23.1-114.9-67.3-158.9zM224.1 438.4h-.1c-38.5 0-76.2-10.5-108.9-30.4l-7.8-4.6-59.5 19.5 19.6-58.1-5-8.3C42.7 320.4 32 288.9 32 256c0-106 86.1-192.1 192.1-192.1 51.3 0 99.6 20 136 56.4 36.4 36.4 56 84.7 56 136 0 106-86.1 182.1-192 182.1zm101.3-138.2c-5.5-2.7-32.8-16.2-37.8-18-5.1-1.8-8.8-2.7-12.4 2.7s-14.3 18-17.6 21.6-6.5 4-12 1.3c-32.6-16.3-54-46.2-61.5-64.3-1.7-4 0-6.1 1.7-8.4 3.3-4 6.1-6.6 9.1-10.2 3-3.5 4-6.1 6.1-10.1 2-4 .9-7.6-.4-10.3-1.3-2.7-12.4-29.8-17-40.8-4.5-11-9.1-9.3-12.4-9.5-3.3-.2-7.1-.2-10.9-.2s-10.3 1.5-15.6 7.6c-5.3 6.1-20.4 20-20.4 48.9 0 28.9 20.9 56.8 23.8 60.8 2.9 4 41.3 63.1 100.1 88.5 14 6.1 24.9 9.7 33.4 12.4 14 4.5 26.8 3.9 36.9 2.4 11.3-1.7 32.8-13.4 37.5-26.3 4.7-12.9 4.7-24 3.3-26.3-1.3-2.3-5-3.6-10.5-6.3z" />
          </svg>
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          {/* LOGO + DESCRIPTION */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Home className="w-10 h-10 text-blue-500" />
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Standard Properties
                </h3>
                <p className="text-blue-400 text-sm font-semibold">LIMITED</p>
              </div>
            </div>
            <p className="text-slate-400">{t.footerText}</p>

            {/* SOCIAL ICONS */}
            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                className="text-blue-400 hover:text-white text-2xl transition"
              >
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a
                href="#"
                className="text-blue-400 hover:text-white text-2xl transition"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a
                href="#"
                className="text-blue-400 hover:text-white text-2xl transition"
              >
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a
                href="#"
                className="text-blue-400 hover:text-white text-2xl transition"
              >
                <i className="fa-brands fa-twitter"></i>
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">{t.menu[0]}</h4>
            <ul className="space-y-3">
              <li>
                <a className="hover:text-blue-400 transition" href="#home">
                  {t.menu[0]}
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition" href="#services">
                  {t.menu[1]}
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition" href="#about">
                  {t.menu[2]}
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition" href="#contact">
                  {t.menu[3]}
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">
              {t.contactTitle}
            </h4>
            <ul className="space-y-3 text-slate-400">
              <li>📞 +256 752 277 320</li>
              <li>📞 +256 783 980 898</li>
              <li>📧 info.standardproperties@gmail.com</li>
              <li>📍 {t.locationText}</li>
            </ul>
          </div>

          {/* COMPANY INFO */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="text-center mt-12 pt-8 border-t border-slate-700">
          <p className="text-slate-500 text-sm">{t.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
