import React, { useState, useEffect } from "react";
import MoonHero from "./components/MoonHero";
import AyatulKursi from "./components/AyatulKursi";
import QuranReader from "./components/QuranReader";
import Dashboard from "./components/Dashboard";
import Recipes from "./components/Recipes";
import Charity from "./components/Charity";
import MosqueFinder from "./components/MosqueFinder";
import { motion, AnimatePresence } from "motion/react";
import {
  Moon,
  Book,
  LayoutDashboard,
  Utensils,
  Heart,
  Menu,
  X,
} from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!showOverlay) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [showOverlay]);

  const navItems = [
    { id: "home", label: "Home", icon: Moon },
    { id: "quran", label: "Quran", icon: Book },
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "recipes", label: "Iftar", icon: Utensils },
    { id: "charity", label: "Charity", icon: Heart },
  ];

  return (
    <div className="bg-black min-h-screen selection:bg-[#D4AF37] selection:text-black">
      {showOverlay && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-md">
          <div className="w-[min(92vw,680px)] rounded-3xl border border-white/10 bg-[#0b0b0b] p-10 text-center shadow-[0_0_60px_rgba(212,175,55,0.15)]">
            <button
              type="button"
              onClick={() => setShowOverlay(false)}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37] transition hover:scale-105"
              aria-label="Close overlay"
            >
              <Moon className="text-black" fill="black" />
            </button>
            <h2 className="text-3xl font-serif text-white">
              Noor Ramadan
            </h2>
            <p className="mt-3 text-white/60">
              A calm, sacred space for prayer, reflection, and light.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={() => setShowOverlay(false)}
                className="rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#e7c45a]"
              >
                Enter Experience
              </button>
              <button
                onClick={() => setShowOverlay(false)}
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/70 transition hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "py-4 bg-black/80 backdrop-blur-xl border-b border-white/10"
            : "py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37] flex items-center justify-center">
              <Moon className="text-black" fill="black" />
            </div>
            <span className="text-white font-serif text-2xl tracking-tight hidden sm:block">
              Noor Ramadan
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth" });
                  setActiveSection(item.id);
                }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? "bg-[#D4AF37] text-black"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[110] bg-black p-10 md:hidden flex flex-col gap-8"
          >
            <div className="flex justify-between items-center">
              <span className="text-[#D4AF37] text-2xl font-serif">
                Noor Ramadan
              </span>
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="text-white" />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    document
                      .getElementById(item.id)
                      ?.scrollIntoView({ behavior: "smooth" });
                    setIsMenuOpen(false);
                    setActiveSection(item.id);
                  }}
                  className="text-4xl font-serif text-white/40 hover:text-[#D4AF37] text-left transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sections */}
      <div id="home">
        <MoonHero />
      </div>

      <div className="relative">
        <div id="ayatul-kursi">
          <AyatulKursi />
        </div>

        <div id="quran">
          <QuranReader />
        </div>

        <div id="dashboard">
          <Dashboard />
        </div>

        <div id="mosques">
          <MosqueFinder />
        </div>

        <div id="recipes">
          <Recipes />
        </div>

        <div id="charity">
          <Charity />
        </div>
      </div>

      {/* Scroll Down Button */}
      <button
        onClick={() =>
          document
            .getElementById("footer-video")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="fixed bottom-6 left-6 z-[90] rounded-full border border-[#D4AF37]/40 bg-black/60 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#f9e5b3] shadow-[0_0_18px_rgba(212,175,55,0.25)] transition hover:bg-black/80"
        aria-label="Scroll to footer video"
      >
        Scroll Down
      </button>

      {/* Footer */}
      <footer
        id="footer-video"
        className="bg-[#050505] py-20 px-6 border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Moon className="text-[#D4AF37]" />
          </div>
          <h4 className="text-[#D4AF37] text-2xl font-serif mb-4">
            Ramadan Mubarak
          </h4>
          <p className="text-white/30 max-w-lg mx-auto mb-12">
            May this holy month bring peace, prosperity, and spiritual
            enlightenment to your heart and home.
          </p>
          <div className="max-w-5xl mx-auto mb-12">
            <video
              className="w-full"
              autoPlay
              loop
              muted
              playsInline
              src="/Firefly word A dark, gradient midnight sky fills the screen, with softly twinkling stars scattered a (1).mp4"
            />
          </div>
          <div className="text-[10px] text-white/20 uppercase tracking-[0.4em]">
            (c) 2026 Noor Ramadan Experience - Built with Noor
          </div>
        </div>
      </footer>
    </div>
  );
}
