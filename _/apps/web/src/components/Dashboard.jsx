import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Clock, MapPin, Calendar, CheckCircle, ListTodo } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  const [userId] = useState("guest_123"); // Demo ID
  const [location, setLocation] = useState({ lat: 21.4225, lon: 39.8262 });

  const { data: prayerTimes, isLoading: prayersLoading } = useQuery({
    queryKey: ["prayer-times", location],
    queryFn: () =>
      fetch(`/api/prayer-times?lat=${location.lat}&lon=${location.lon}`).then(
        (res) => res.json(),
      ),
  });

  const { data: progress, refetch: refetchProgress } = useQuery({
    queryKey: ["user-progress", userId],
    queryFn: () =>
      fetch(`/api/progress?userId=${userId}`).then((res) => res.json()),
  });

  const todayProgress = progress?.[0] || {
    fasting_status: false,
    prayers_completed: {
      fajr: false,
      dhuhr: false,
      asr: false,
      maghrib: false,
      isha: false,
      taraweeh: false,
    },
    quran_progress: 0,
  };

  const handleUpdate = async (updates) => {
    const payload = {
      userId,
      date: new Date().toISOString().split("T")[0],
      ...todayProgress,
      ...updates,
    };
    await fetch("/api/progress", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    refetchProgress();
  };

  const getTimeLeft = () => {
    if (!prayerTimes) return "--:--";
    const now = new Date();
    const iftar = prayerTimes.timings.Maghrib;
    // Simple calculation for demo
    return "4h 23m";
  };

  return (
    <section className="min-h-screen bg-[#050505] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h2 className="text-[#D4AF37] text-4xl font-serif mb-2">
              Ramadan Dashboard
            </h2>
            <p className="text-white/40 flex items-center gap-2">
              <MapPin size={14} /> Makkah, Saudi Arabia
            </p>
          </div>
          <div className="bg-[#D4AF37] px-6 py-3 rounded-2xl flex items-center gap-4">
            <div className="text-black">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                Iftar Countdown
              </p>
              <p className="text-2xl font-bold">{getTimeLeft()}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
              <Clock className="text-black" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Prayer Times Card */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8">
              <h3 className="text-xl text-white font-bold mb-8 flex items-center gap-2">
                <Calendar className="text-[#D4AF37]" size={20} /> Today's
                Schedule
              </h3>
              <div className="space-y-4">
                {prayerTimes
                  ? Object.entries(prayerTimes.timings)
                      .slice(0, 6)
                      .map(([name, time]) => (
                        <div
                          key={name}
                          className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5"
                        >
                          <span className="text-white/80 font-medium capitalize">
                            {name}
                          </span>
                          <span className="text-[#D4AF37] font-bold">
                            {time}
                          </span>
                        </div>
                      ))
                  : [1, 2, 3, 4, 5, 6].map((i) => (
                      <div
                        key={i}
                        className="h-14 bg-white/5 rounded-xl animate-pulse"
                      />
                    ))}
              </div>
            </div>

            {/* Fasting Tracker */}
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl text-white font-bold mb-8">
                  Fasting Progress
                </h3>
                <div className="text-center py-10">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      handleUpdate({
                        fastingStatus: !todayProgress.fasting_status,
                      })
                    }
                    className={`w-40 h-40 rounded-full border-4 flex flex-col items-center justify-center transition-colors ${
                      todayProgress.fasting_status
                        ? "bg-[#D4AF37] border-[#D4AF37] text-black"
                        : "border-[#D4AF37]/40 text-[#D4AF37]"
                    }`}
                  >
                    <CheckCircle size={40} className="mb-2" />
                    <span className="font-bold">
                      {todayProgress.fasting_status ? "Fasting" : "Mark Fast"}
                    </span>
                  </motion.button>
                </div>
              </div>
              <div className="bg-[#D4AF37]/10 p-4 rounded-2xl">
                <p className="text-white/60 text-xs text-center">
                  Ramadan Day 12 • 18 Days Left
                </p>
              </div>
            </div>
          </div>

          {/* Side Stats */}
          <div className="space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8">
              <h3 className="text-lg text-white font-bold mb-6 flex items-center gap-2">
                <ListTodo className="text-[#D4AF37]" size={18} /> Daily Prayers
              </h3>
              <div className="space-y-3">
                {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Taraweeh"].map(
                  (prayer) => (
                    <label
                      key={prayer}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-5 h-5 rounded border-white/20 bg-transparent text-[#D4AF37] focus:ring-[#D4AF37]"
                        checked={
                          todayProgress.prayers_completed?.[
                            prayer.toLowerCase()
                          ] || false
                        }
                        onChange={() => {
                          const current = todayProgress.prayers_completed || {};
                          handleUpdate({
                            prayersCompleted: {
                              ...current,
                              [prayer.toLowerCase()]:
                                !current[prayer.toLowerCase()],
                            },
                          });
                        }}
                      />
                      <span className="text-white/80">{prayer}</span>
                    </label>
                  ),
                )}
              </div>
            </div>

            <div className="bg-[#D4AF37] rounded-[2rem] p-8 text-black">
              <h3 className="font-bold mb-2">Quran Goal</h3>
              <p className="text-sm opacity-80 mb-6">Read 5 pages today</p>
              <div className="w-full h-2 bg-black/10 rounded-full mb-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(todayProgress.quran_progress / 5) * 100}%`,
                  }}
                  className="h-full bg-black"
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold">
                  {todayProgress.quran_progress}/5 pages
                </span>
                <button
                  onClick={() =>
                    handleUpdate({
                      quranProgress: (todayProgress.quran_progress || 0) + 1,
                    })
                  }
                  className="bg-black text-white px-4 py-1 rounded-lg text-sm font-bold"
                >
                  +1 Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
