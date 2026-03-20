import React, { useState } from "react";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { MapPin, Info, Navigation } from "lucide-react";
import { motion } from "motion/react";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

const mosques = [
  {
    id: 1,
    name: "Masjid Al-Haram",
    lat: 21.4225,
    lng: 39.8262,
    type: "Mosque",
  },
  {
    id: 2,
    name: "Community Iftar Center",
    lat: 21.425,
    lng: 39.83,
    type: "Event",
  },
  {
    id: 3,
    name: "Quran Circle Masjid",
    lat: 21.42,
    lng: 39.82,
    type: "Lecture",
  },
];

export default function MosqueFinder() {
  const [selected, setSelected] = useState(null);

  if (!API_KEY) {
    return (
      <section className="py-20 px-6 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center p-20 border border-white/10 rounded-[3rem] bg-white/5">
          <MapPin className="text-[#D4AF37] mx-auto mb-6" size={48} />
          <h3 className="text-white text-2xl font-serif mb-4">
            Mosque & Event Finder
          </h3>
          <p className="text-white/40 mb-8">
            Google Maps API key is required to view the interactive map.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mosques.map((m) => (
              <div
                key={m.id}
                className="p-6 bg-white/5 rounded-2xl border border-white/5 text-left"
              >
                <p className="text-[#D4AF37] text-xs font-bold uppercase mb-2">
                  {m.type}
                </p>
                <p className="text-white font-medium">{m.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#D4AF37] text-4xl font-serif mb-4">
            Community Finder
          </h2>
          <p className="text-white/40">
            Find nearby mosques, Iftar gatherings, and Taraweeh lectures
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 h-[600px]">
          <div className="flex-1 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative">
            <APIProvider apiKey={API_KEY}>
              <Map
                defaultCenter={{ lat: 21.4225, lng: 39.8262 }}
                defaultZoom={15}
                gestureHandling={"greedy"}
                disableDefaultUI={true}
                mapId="ramadan_map"
                style={{ width: "100%", height: "100%" }}
              >
                {mosques.map((m) => (
                  <Marker
                    key={m.id}
                    position={{ lat: m.lat, lng: m.lng }}
                    onClick={() => setSelected(m)}
                  />
                ))}
              </Map>
            </APIProvider>
          </div>

          <div className="w-full lg:w-80 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {mosques.map((m) => (
              <motion.button
                key={m.id}
                whileHover={{ x: 5 }}
                onClick={() => setSelected(m)}
                className={`w-full p-6 rounded-2xl border text-left transition-all ${
                  selected?.id === m.id
                    ? "bg-[#D4AF37] border-[#D4AF37] text-black"
                    : "bg-white/5 border-white/10 text-white hover:border-white/30"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${selected?.id === m.id ? "text-black/60" : "text-[#D4AF37]"}`}
                  >
                    {m.type}
                  </span>
                  <Navigation
                    size={14}
                    className={
                      selected?.id === m.id ? "text-black/60" : "text-white/20"
                    }
                  />
                </div>
                <h4 className="font-bold text-lg">{m.name}</h4>
                <p
                  className={`text-xs mt-2 ${selected?.id === m.id ? "text-black/40" : "text-white/40"}`}
                >
                  1.2 km away • Opens for Iftar
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
