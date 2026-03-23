"use client";

import { motion, AnimatePresence } from "motion/react";
import { Atom, Globe, Microscope, Waves, Mountain, Zap, ArrowRight, Info } from "lucide-react";
import { useState } from "react";

interface Miracle {
  id: number;
  title: string;
  verse: string;
  reference: string;
  translation: string;
  discovery: string;
  fact: string;
  icon: any;
  color: string;
}

export default function ScientificMiracles() {
  const [activeMiracle, setActiveMiracle] = useState<number | null>(null);

  const miracles: Miracle[] = [
    {
      id: 1,
      title: "The Expanding Universe",
      verse: "وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ",
      reference: "Adh-Dhariyat 51:47",
      translation: "And the heaven We constructed with strength, and indeed, We are [its] expander.",
      discovery: "Hubble's Law (1929)",
      fact: "Modern cosmology confirms that the universe is expanding at an accelerating rate. This was only discovered in the early 20th century, yet stated clearly 1400 years ago.",
      icon: Atom,
      color: "text-indigo-400"
    },
    {
      id: 2,
      title: "Embryology: Stages of Growth",
      verse: "ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً...",
      reference: "Al-Mu'minun 23:14",
      translation: "Then We made the sperm-drop into a clinging clot, and We made the clot into a lump [of flesh]...",
      discovery: "Microscopic Embryology (19th Century)",
      fact: "The Quran describes the stages of human development (Nutfah, Alaqah, Mudghah) with precision that matches modern embryological observations.",
      icon: Microscope,
      color: "text-rose-400"
    },
    {
      id: 3,
      title: "The Origin of Iron",
      verse: "وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ",
      reference: "Al-Hadid 57:25",
      translation: "And We sent down iron, wherein is great military might and benefits for the people.",
      discovery: "Supernova Nucleosynthesis",
      fact: "Iron is not natural to Earth; it was 'sent down' from outer space via supernovae. The Quranic word 'Anzalna' (sent down) is scientifically accurate.",
      icon: Zap,
      color: "text-gold"
    },
    {
      id: 4,
      title: "Mountains as Pegs",
      verse: "أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا وَالْجِبَالَ أَوْتَادًا",
      reference: "An-Naba 78:6-7",
      translation: "Have We not made the earth a resting place? And the mountains as stakes (pegs)?",
      discovery: "Isostasy & Crustal Roots",
      fact: "Geology shows that mountains have deep roots (stakes) extending into the Earth's crust, providing stability to the tectonic plates.",
      icon: Mountain,
      color: "text-emerald-400"
    },
    {
      id: 5,
      title: "Internal Waves in Oceans",
      verse: "أَوْ كَظُلُمَاتٍ فِي بَحْرٍ لُّجِّيٍّ يَغْشَاهُ مَوْجٌ مِّن فَوْقِهِ مَوْجٌ...",
      reference: "An-Nur 24:40",
      translation: "Or [it is] like darknesses within a deep sea which is covered by waves, upon which are waves...",
      discovery: "Internal Waves (1900s)",
      fact: "Oceanography discovered that deep seas have 'internal waves' beneath the surface waves. The Quran mentions waves upon waves in deep darkness.",
      icon: Waves,
      color: "text-cyan-400"
    }
  ];

  const goldenAgeDiscoveries = [
    { year: "820 AD", scientist: "Al-Khwarizmi", discovery: "Algebra & Algorithms", impact: "The foundation of modern computing and mathematics." },
    { year: "1011 AD", scientist: "Ibn al-Haytham", discovery: "Optics & Camera Obscura", impact: "Explained how vision works, leading to the invention of cameras." },
    { year: "1025 AD", scientist: "Ibn Sina (Avicenna)", discovery: "The Canon of Medicine", impact: "The standard medical textbook in Europe for 600 years." },
    { year: "1154 AD", scientist: "Al-Idrisi", discovery: "Advanced Cartography", impact: "Created the most accurate world map of the pre-modern era." },
    { year: "1242 AD", scientist: "Ibn al-Nafis", discovery: "Pulmonary Circulation", impact: "First to describe how blood flows through the lungs." }
  ];

  return (
    <section id="science" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">
            Reason & Revelation • Al-Aql
          </span>
          <h2 className="text-4xl md:text-6xl font-display text-parchment mb-8 leading-tight">
            The Quran & <span className="text-gold italic">Modern Science</span>
          </h2>
          <p className="text-parchment/60 text-lg max-w-3xl mx-auto leading-relaxed font-light">
            For over 1400 years, the Quran has contained insights that modern science is only now beginning to uncover. 
            Explore the deep connection between Divine revelation and the physical laws of the universe.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Miracles List */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-2xl font-display text-parchment mb-8 flex items-center gap-3">
            <Atom className="text-gold" /> Scientific Miracles (Ayats)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {miracles.map((miracle) => (
              <motion.div
                key={miracle.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                onClick={() => setActiveMiracle(miracle.id)}
                className={`p-8 glass rounded-[40px] cursor-pointer transition-all border-white/5 hover:border-gold/30 group ${activeMiracle === miracle.id ? 'ring-2 ring-gold/50' : ''}`}
              >
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${miracle.color} group-hover:scale-110 transition-transform`}>
                  <miracle.icon size={24} />
                </div>
                <h4 className="text-xl font-display text-parchment mb-2">{miracle.title}</h4>
                <p className="text-gold text-[10px] uppercase tracking-widest mb-4">{miracle.reference}</p>
                <p className="text-parchment/40 text-sm line-clamp-2 italic mb-6">&quot;{miracle.translation}&quot;</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gold/60 font-bold uppercase tracking-tighter">Discovery: {miracle.discovery}</span>
                  <ArrowRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Golden Age Timeline */}
        <div className="glass rounded-[40px] p-8 md:p-10 border-white/5">
          <h3 className="text-2xl font-display text-parchment mb-8 flex items-center gap-3">
            <Globe className="text-gold" /> 1400 Years of Discovery
          </h3>
          <div className="space-y-8 relative">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gold/20" />
            {goldenAgeDiscoveries.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-10"
              >
                <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-ink border border-gold/30 flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                </div>
                <span className="text-gold font-bold text-xs block mb-1">{item.year}</span>
                <h5 className="text-parchment font-bold text-sm mb-1">{item.scientist}</h5>
                <p className="text-gold/80 text-xs font-medium mb-2">{item.discovery}</p>
                <p className="text-parchment/40 text-[11px] leading-relaxed">{item.impact}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 p-6 bg-gold/5 rounded-3xl border border-gold/10">
            <p className="text-parchment/60 text-xs leading-relaxed italic">
              &quot;Read! In the name of your Lord who created...&quot; (96:1). This first command sparked a revolution of knowledge that shaped the modern world.
            </p>
          </div>
        </div>
      </div>

      {/* Miracle Detail Modal */}
      <AnimatePresence>
        {activeMiracle && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveMiracle(null)}
              className="absolute inset-0 bg-ink/95 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl glass rounded-[40px] p-8 md:p-16 overflow-hidden"
            >
              <button 
                onClick={() => setActiveMiracle(null)}
                className="absolute top-8 right-8 text-parchment/30 hover:text-gold transition-colors"
              >
                <Atom size={24} className="animate-spin-slow" />
              </button>

              {miracles.filter(m => m.id === activeMiracle).map(m => (
                <div key={m.id} className="space-y-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${m.color}`}>
                      <m.icon size={24} />
                    </div>
                    <div>
                      <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold block">Scientific Miracle</span>
                      <h3 className="text-3xl font-display text-parchment">{m.title}</h3>
                    </div>
                  </div>

                  <div className="p-8 bg-white/5 rounded-[32px] border border-white/5 text-center">
                    <p className="text-gold font-arabic text-4xl mb-6 leading-relaxed">
                      {m.verse}
                    </p>
                    <p className="text-parchment/80 text-lg italic leading-relaxed mb-4">
                      &quot;{m.translation}&quot;
                    </p>
                    <span className="text-gold/40 text-xs uppercase tracking-widest">— {m.reference}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h5 className="text-gold font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                        <Microscope size={14} /> The Science
                      </h5>
                      <p className="text-parchment/60 leading-relaxed text-sm">
                        {m.fact}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <h5 className="text-gold font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                        <Info size={14} /> Why it Matters
                      </h5>
                      <p className="text-parchment/60 leading-relaxed text-sm">
                        This alignment between ancient scripture and modern evidence serves as a sign for those who reflect, 
                        bridging the gap between faith and empirical reason.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
