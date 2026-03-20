import React from "react";
import { motion } from "motion/react";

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
              className="p-6 rounded-2xl border border-transparent"
            >
              <p
                className="text-3xl md:text-4xl mb-4 font-arabic leading-relaxed text-white/80"
              >
                {verse.ar}
              </p>
              <p
                className="text-sm md:text-base font-light italic text-white/40"
              >
                {verse.en}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
