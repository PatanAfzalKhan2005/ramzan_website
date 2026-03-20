import React from "react";
import { motion } from "motion/react";
import { Heart, Landmark, Calendar, MessageCircle } from "lucide-react";

export default function Charity() {
  const campaigns = [
    {
      title: "Zakat-ul-Fitr",
      desc: "Ensure everyone can celebrate Eid with dignity.",
      icon: Heart,
    },
    {
      title: "Iftar for Gaza",
      desc: "Providing daily hot meals to families in need.",
      icon: Landmark,
    },
    {
      title: "Mosque Restoration",
      desc: "Supporting local community spaces.",
      icon: Landmark,
    },
  ];

  return (
    <section className="min-h-screen bg-[#050505] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#D4AF37] text-4xl font-serif mb-4">
            Charity & Community
          </h2>
          <p className="text-white/40">
            "The best charity is that given in Ramadan." — Prophet Muhammad
            (PBUH)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {campaigns.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-8 text-center"
            >
              <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <c.icon className="text-[#D4AF37]" size={32} />
              </div>
              <h3 className="text-xl text-white font-bold mb-4">{c.title}</h3>
              <p className="text-white/40 text-sm mb-8">{c.desc}</p>
              <button className="w-full bg-[#D4AF37] text-black font-bold py-4 rounded-2xl hover:bg-[#D4AF37]/80 transition-colors">
                Donate Now
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-br from-[#111] to-[#050505] border border-white/5 rounded-[3rem] p-12 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h3 className="text-3xl text-white font-serif mb-6">
              Need spiritual guidance?
            </h3>
            <p className="text-white/40 mb-8 leading-relaxed">
              Connect with local scholars, join nightly Taraweeh lectures, and
              participate in community Quran circles. Our platform helps you
              find the nearest spiritual gatherings.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white/10 text-white border border-white/10 px-8 py-4 rounded-2xl hover:bg-white/20 transition-all flex items-center gap-2">
                <Calendar size={18} /> View Events
              </button>
              <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-2">
                <Landmark size={18} /> Find Nearby Mosque
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="w-64 h-64 rounded-full border border-[#D4AF37]/20 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border border-[#D4AF37]/40 flex items-center justify-center">
                <MessageCircle className="text-[#D4AF37]" size={64} />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 -right-4 w-12 h-12 bg-[#D4AF37]/20 rounded-full blur-xl" />
            <div className="absolute bottom-0 -left-4 w-16 h-16 bg-[#D4AF37]/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
