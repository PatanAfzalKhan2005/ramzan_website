import React, { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import MoonHero from "../components/MoonHero";
import AyatulKursi from "../components/AyatulKursi";
import QuranReader from "../components/QuranReader";
import Dashboard from "../components/Dashboard";
import Recipes from "../components/Recipes";
import Charity from "../components/Charity";
import MosqueFinder from "../components/MosqueFinder";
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

const queryClient = new QueryClient();

export default function RamadanApp() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home", icon: Moon },
    { id: "quran", label: "Quran", icon: Book },
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "recipes", label: "Iftar", icon: Utensils },
    { id: "charity", label: "Charity", icon: Heart },
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <div className="bg-black min-h-screen selection:bg-[#D4AF37] selection:text-black">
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

        {/* Footer */}
        <footer className="bg-[#050505] py-20 px-6 border-t border-white/5">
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
            <div className="text-[10px] text-white/20 uppercase tracking-[0.4em]">
              © 2026 Noor Ramadan Experience • Built with Noor
            </div>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@100..900&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          scroll-behavior: smooth;
        }

        .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .font-arabic {
          font-family: 'Amiri', serif;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #D4AF37;
          border-radius: 10px;
        }

        .drop-shadow-glow {
          filter: drop-shadow(0 0 10px rgba(212, 175, 55, 0.5));
        }
      `}</style>
    </QueryClientProvider>
  );
}
