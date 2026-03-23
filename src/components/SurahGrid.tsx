"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

export default function SurahGrid() {
  const [search, setSearch] = useState("");
  const [surahs, setSurahs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const res = await fetch("https://api.quran.com/api/v4/chapters?language=en");
        const data = await res.json();
        setSurahs(data.chapters.map((c: any) => ({
          number: c.id,
          name: c.name_arabic,
          englishName: c.name_simple,
          englishNameTranslation: c.translated_name.name,
          numberOfAyahs: c.verses_count,
          revelationType: c.revelation_place === "makkah" ? "Meccan" : "Medinan",
          slug: c.name_simple.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        })));
      } catch (error) {
        console.error("Error fetching surahs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSurahs();
  }, []);

  const filteredSurahs = surahs.filter(
    (s) =>
      s.englishName.toLowerCase().includes(search.toLowerCase()) ||
      s.number.toString() === search ||
      s.name.includes(search)
  );

  if (loading) {
    return (
      <div className="py-24 flex items-center justify-center">
        <Loader2 className="text-gold animate-spin" size={48} />
      </div>
    );
  }

  return (
    <section id="surahs" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h2 className="text-4xl md:text-5xl font-display text-parchment mb-4">
            Browse <span className="text-gold">Surahs</span>
          </h2>
          <p className="text-parchment/50 max-w-md">
            Explore the 114 chapters of the Holy Quran with translations and recitations.
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-parchment/30" size={20} />
          <input
            type="text"
            placeholder="Search by name or number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 glass rounded-2xl text-parchment placeholder:text-parchment/20 focus:outline-none focus:border-gold/50 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSurahs.map((surah, idx) => (
          <motion.div
            key={surah.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            viewport={{ once: true }}
          >
            <Link
              href={`/surah/${surah.slug}`}
              className="group block p-6 glass rounded-3xl hover:border-gold/30 transition-all hover:translate-y-[-4px]"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gold font-bold group-hover:bg-gold group-hover:text-ink transition-colors">
                  {surah.number}
                </div>
                <span className="text-gold font-arabic text-2xl">{surah.name}</span>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-display text-parchment group-hover:text-gold transition-colors">
                  {surah.englishName}
                </h3>
                <p className="text-parchment/40 text-sm uppercase tracking-widest">
                  {surah.englishNameTranslation}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex gap-4 text-[10px] uppercase tracking-widest text-parchment/30">
                  <span>{surah.numberOfAyahs} Ayahs</span>
                  <span>•</span>
                  <span>{surah.revelationType}</span>
                </div>
                <ArrowRight size={18} className="text-gold opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredSurahs.length === 0 && (
        <div className="text-center py-20">
          <p className="text-parchment/30 text-xl font-display italic">No Surahs found matching your search.</p>
        </div>
      )}
    </section>
  );
}
