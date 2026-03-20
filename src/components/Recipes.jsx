import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Utensils, Heart, Filter, X } from "lucide-react";
import { recipes } from "../data/ramadan_data";

export default function Recipes() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filteredRecipes = recipes.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All" || r.category === filter || r.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="min-h-screen bg-[#0a0a0a] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#D4AF37] text-4xl font-serif mb-4">
            Iftar Recipe Discovery
          </h2>
          <p className="text-white/40 mb-10">
            Healthy and traditional meals for your spiritual journey
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20"
                size={20}
              />
              <input
                type="text"
                placeholder="Search recipes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {["All", "Healthy", "Traditional", "Vegetarian"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-4 rounded-2xl border transition-all whitespace-nowrap ${
                    filter === cat
                      ? "bg-[#D4AF37] border-[#D4AF37] text-black font-bold"
                      : "border-white/10 text-white/60 hover:border-white/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe, idx) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedRecipe(recipe)}
              className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden group cursor-pointer"
            >
              <div className="h-64 relative overflow-hidden">
                <img
                  src={recipe.image}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-full text-[#D4AF37]">
                  <Heart size={20} />
                </div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="bg-[#D4AF37] text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {recipe.type}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl text-white font-bold mb-4">
                  {recipe.title}
                </h3>
                <p className="text-white/40 text-sm mb-6 line-clamp-2">
                  Experience the authentic taste of {recipe.title.toLowerCase()}{" "}
                  with this easy-to-follow healthy recipe.
                </p>
                <div className="flex justify-between items-center text-[#D4AF37]">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <Utensils size={16} /> View Details
                  </span>
                  <Filter size={16} className="opacity-40" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedRecipe && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedRecipe(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-[#111] border border-white/10 w-full max-w-4xl max-h-[90vh] rounded-[3rem] overflow-hidden relative z-10 flex flex-col md:flex-row"
              >
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="absolute top-6 right-6 text-white/40 hover:text-white z-20 bg-black/50 p-2 rounded-full"
                >
                  <X size={24} />
                </button>

                <div className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                  <img
                    src={selectedRecipe.image}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                  <h2 className="text-3xl text-[#D4AF37] font-serif mb-6">
                    {selectedRecipe.title}
                  </h2>

                  <div className="mb-8">
                    <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-[0.2em]">
                      Ingredients
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedRecipe.ingredients.map((ing, i) => (
                        <li
                          key={i}
                          className="text-white/60 flex items-center gap-3"
                        >
                          <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />{" "}
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-[0.2em]">
                      Preparation
                    </h4>
                    <div className="space-y-4">
                      {selectedRecipe.steps.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="text-[#D4AF37] font-serif italic text-2xl opacity-40">
                            {i + 1}
                          </span>
                          <p className="text-white/70 leading-relaxed">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
