import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, Play, Pause } from "lucide-react";

const ayatulKursi = [
  {
    ar: "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ",
    en: "Allah! There is no god but He, the Living, the Eternal.",
  },
  {
    ar: "لَا تَأْخُذُهُۥ سِنَةٌۭ وَلَا نَوْمٌۭ ۚ",
    en: "Neither slumber nor sleep overtakes Him.",
  },
  {
    ar: "لَّهُۥ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ",
    en: "To Him belongs all that is in the heavens and all that is on the earth.",
  },
  {
    ar: "مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ",
    en: "Who is there that can intercede with Him except by His permission?",
  },
  {
    ar: "يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ",
    en: "He knows what is before them and what is behind them,",
  },
  {
    ar: "وَلَا يُحِيطُونَ بِشَىْءٍۢ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ",
    en: "and they encompass nothing of His knowledge except what He wills.",
  },
  {
    ar: "وَسِعَ كُرْسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ ۖ",
    en: "His Throne extends over the heavens and the earth,",
  },
  {
    ar: "وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
    en: "and He is never weary of preserving them. He is the Most High, the Supreme.",
  },
];

const PATTERN_IMAGE =
  "https://raw.createusercontent.com/7c7362b9-b231-45f4-805d-49f910b88d20/";

export default function AyatulKursi() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeVerse, setActiveVerse] = useState(-1);

  useEffect(() => {
    let timer;
    if (isPlaying) {
      setActiveVerse(0);
      timer = setInterval(() => {
        setActiveVerse((prev) => {
          if (prev >= ayatulKursi.length - 1) {
            setIsPlaying(false);
            return -1;
          }
          return prev + 1;
        });
      }, 4000);
    } else {
      setActiveVerse(-1);
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <section className="min-h-screen bg-[#050505] relative py-20 px-6 overflow-hidden flex items-center justify-center">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url(${PATTERN_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="max-w-4xl w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-[#D4AF37] text-4xl md:text-5xl font-serif mb-4">
            Ayatul Kursi
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {ayatulKursi.map((verse, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`p-6 rounded-2xl transition-all duration-700 ${
                activeVerse === idx
                  ? "bg-[#D4AF37]/10 border border-[#D4AF37]/30 scale-105"
                  : "border border-transparent"
              }`}
            >
              <p
                className={`text-3xl md:text-4xl mb-4 font-arabic leading-relaxed ${
                  activeVerse === idx ? "text-[#D4AF37]" : "text-white/80"
                }`}
              >
                {verse.ar}
              </p>
              <p
                className={`text-sm md:text-base font-light italic ${
                  activeVerse === idx ? "text-white" : "text-white/40"
                }`}
              >
                {verse.en}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black px-8 py-4 rounded-full flex items-center gap-3 font-bold shadow-2xl shadow-[#D4AF37]/20 z-50"
        >
          {isPlaying ? <Pause fill="black" /> : <Play fill="black" />}
          <span>
            {isPlaying ? "Pause Recitation" : "Listen to Ayatul Kursi"}
          </span>
        </motion.button>
      </div>
    </section>
  );
}
