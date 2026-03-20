import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, BookOpen, Volume2 } from "lucide-react";
import { surahs } from "../data/ramadan_data";

export default function QuranReader() {
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [showBismillah, setShowBismillah] = useState(false);

  const handleOpenSurah = (surah) => {
    setSelectedSurah(surah);
    setShowBismillah(true);
    setCurrentPage(0);
    setTimeout(() => setShowBismillah(false), 3000);
  };

  return (
    <section className="min-h-screen bg-[#0a0a0a] py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#D4AF37] text-4xl font-serif mb-2">
            Digital Noble Quran
          </h2>
          <p className="text-white/40">
            Immersive reading experience with authentic script
          </p>
        </div>

        {!selectedSurah ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {surahs.map((surah) => (
              <motion.button
                key={surah.id}
                whileHover={{
                  scale: 1.02,
                  backgroundColor: "rgba(212, 175, 55, 0.05)",
                }}
                onClick={() => handleOpenSurah(surah)}
                className="p-8 rounded-3xl border border-white/10 bg-white/5 flex items-center justify-between text-left group"
              >
                <div>
                  <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block mb-2">
                    Surah {surah.id}
                  </span>
                  <h3 className="text-xl text-white font-bold">{surah.name}</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-arabic text-[#D4AF37] group-hover:scale-110 transition-transform block">
                    {surah.arabic}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="relative">
            <button
              onClick={() => setSelectedSurah(null)}
              className="absolute -top-12 left-0 text-[#D4AF37] flex items-center gap-2 hover:underline"
            >
              <ChevronLeft size={20} /> Back to Library
            </button>

            <AnimatePresence mode="wait">
              {showBismillah ? (
                <motion.div
                  key="bismillah"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="h-[70vh] flex items-center justify-center"
                >
                  <h2 className="text-5xl md:text-7xl font-arabic text-[#D4AF37] text-center drop-shadow-glow">
                    بِسْمِ ٱللّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                  </h2>
                </motion.div>
              ) : (
                <motion.div
                  key="page"
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  className="bg-[#fcfbf7] text-[#1a1a1a] rounded-[2rem] p-8 md:p-16 min-h-[80vh] shadow-2xl relative border-[12px] border-[#D4AF37]/20"
                >
                  {/* Decorative Border */}
                  <div className="absolute inset-4 border border-[#D4AF37]/40 pointer-events-none rounded-[1.5rem]" />
                  <div className="absolute inset-8 border-2 border-[#D4AF37]/20 pointer-events-none rounded-[1.2rem]" />

                  <div className="text-center mb-12">
                    <h3 className="text-[#D4AF37] text-3xl font-arabic">
                      {selectedSurah.arabic}
                    </h3>
                    <p className="text-black/40 text-xs uppercase tracking-[0.3em]">
                      Page {selectedSurah.pages[currentPage].number}
                    </p>
                  </div>

                  <div className="space-y-12 max-w-3xl mx-auto text-right">
                    {selectedSurah.pages[currentPage].verses.map((verse) => (
                      <div key={verse.id} className="relative group">
                        <div className="flex items-start justify-end gap-6">
                          <div className="flex-1">
                            <p className="text-3xl md:text-5xl font-arabic leading-[1.8] text-right mb-4">
                              {verse.text}
                              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#D4AF37] text-sm font-bold ml-4 translate-y-1">
                                {verse.id}
                              </span>
                            </p>
                            <p className="text-left text-black/50 text-sm md:text-base font-light italic border-l-2 border-[#D4AF37]/20 pl-4">
                              {verse.translation}
                            </p>
                          </div>
                          <button className="text-[#D4AF37]/40 hover:text-[#D4AF37] transition-colors p-2">
                            <Volume2 size={20} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-16 pt-8 border-t border-[#D4AF37]/10">
                    <button className="p-3 hover:bg-[#D4AF37]/10 rounded-full text-[#D4AF37] disabled:opacity-20">
                      <ChevronLeft />
                    </button>
                    <BookOpen className="text-[#D4AF37]/30" />
                    <button className="p-3 hover:bg-[#D4AF37]/10 rounded-full text-[#D4AF37] disabled:opacity-20">
                      <ChevronRight />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
