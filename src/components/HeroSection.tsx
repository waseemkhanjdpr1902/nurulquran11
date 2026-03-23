"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, BookOpen, Search, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const [surahs, setSurahs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchSurahs = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://api.quran.com/api/v4/chapters?language=en");
        const data = await res.json();
        setSurahs(data.chapters.map((c: any) => ({
          id: c.id,
          name: c.name_simple,
          arabic: c.name_arabic,
          slug: c.name_simple.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        })));
      } catch (e) {
        console.error("Failed to fetch surahs", e);
      } finally {
        setLoading(false);
      }
    };
    fetchSurahs();
  }, []);

  const filteredSurahs = surahs.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.id.toString() === search
  );

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald/5 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block">
            The Divine Light for Humanity
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display text-parchment leading-[0.9] mb-8">
            Nurul<span className="text-gold">Quran</span>
          </h1>
          <p className="text-parchment/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light mb-12">
            Experience the Holy Quran through a lens of modern elegance. 
            Study with AI, explore deep meanings, and connect with the Divine.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-col items-center justify-center gap-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full">
            <Link
              href="/#surahs"
              className="w-full md:w-auto px-10 py-4 gold-gradient text-ink font-bold rounded-full hover:scale-105 transition-transform shadow-xl shadow-gold/20"
            >
              Start Reading
            </Link>
            
            {/* Quick Jump Dropdown */}
            <div className="relative w-full md:w-72">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-4 glass text-parchment font-medium rounded-full hover:bg-white/10 transition-colors flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <BookOpen size={18} className="text-gold" />
                  <span>Jump to Surah</span>
                </div>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 right-0 mt-4 glass rounded-[32px] border-gold/20 overflow-hidden z-50 shadow-2xl"
                  >
                    <div className="p-4 border-b border-white/5">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-parchment/30" size={14} />
                        <input 
                          type="text"
                          placeholder="Search Surah..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 bg-white/5 rounded-xl text-xs text-parchment placeholder:text-parchment/20 focus:outline-none"
                          autoFocus
                        />
                      </div>
                    </div>
                    <div className="max-h-64 overflow-y-auto custom-scrollbar">
                      {loading ? (
                        <div className="p-8 flex justify-center"><Loader2 className="text-gold animate-spin" size={20} /></div>
                      ) : filteredSurahs.length > 0 ? (
                        filteredSurahs.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => {
                              router.push(`/surah/${s.slug}`);
                              setIsOpen(false);
                            }}
                            className="w-full px-6 py-3 flex items-center justify-between hover:bg-gold/10 transition-colors group/item"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] font-bold text-gold/40 group-hover/item:text-gold">{s.id}</span>
                              <span className="text-sm text-parchment/80 group-hover/item:text-parchment">{s.name}</span>
                            </div>
                            <span className="text-lg font-arabic text-gold/30 group-hover/item:text-gold">{s.arabic}</span>
                          </button>
                        ))
                      ) : (
                        <div className="p-8 text-center text-parchment/20 text-xs italic">No Surahs found</div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#ai"
              className="w-full md:w-auto px-10 py-4 glass text-parchment font-medium rounded-full hover:bg-white/10 transition-colors"
            >
              AI Study Guide
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold/50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
