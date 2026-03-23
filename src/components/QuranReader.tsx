"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, SkipBack, Volume2, BookOpen, Info, Loader2, CheckCircle2, Copy, Share2, X, ChevronDown, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Verse {
  id: number;
  verse_number: number;
  text_uthmani: string;
  translation: string;
}

interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export default function QuranReader({ surah, nextSlug }: { surah: Surah; nextSlug?: string | null }) {
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentVerse, setCurrentVerse] = useState(1);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [selectedTafsir, setSelectedTafsir] = useState<Verse | null>(null);
  const [tafsirText, setTafsirText] = useState<string>("");
  const [loadingTafsir, setLoadingTafsir] = useState(false);

  const fetchTafsir = async (verse: Verse) => {
    setSelectedTafsir(verse);
    setLoadingTafsir(true);
    setTafsirText("");
    try {
      // 169 is Tafsir Ibn Kathir (English)
      const res = await fetch(`https://api.quran.com/api/v4/tafsirs/169/by_ayah/${surah.number}:${verse.verse_number}`);
      if (res.ok) {
        const data = await res.json();
        setTafsirText(data.tafsir.text.replace(/<[^>]*>?/gm, ''));
      } else {
        setTafsirText("Tafsir not available for this verse.");
      }
    } catch (e) {
      console.error(e);
      setTafsirText("Failed to load Tafsir.");
    } finally {
      setLoadingTafsir(false);
    }
  };
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [surahList, setSurahList] = useState<any[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const res = await fetch("https://api.quran.com/api/v4/chapters?language=en");
        const data = await res.json();
        setSurahList(data.chapters.map((c: any) => ({
          id: c.id,
          name: c.name_simple,
          arabic: c.name_arabic,
          slug: c.name_simple.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        })));
      } catch (e) {
        console.error(e);
      }
    };
    fetchSurahs();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setAudioError(null);
      try {
        // Fetch Verses
        const versesRes = await fetch(
          `https://api.quran.com/api/v4/verses/by_chapter/${surah.number}?language=en&words=false&translations=131&fields=text_uthmani`
        );
        if (!versesRes.ok) throw new Error("Failed to fetch verses");
        const versesData = await versesRes.json();
        
        const formattedVerses = versesData.verses.map((v: any) => ({
          id: v.id,
          verse_number: v.verse_number,
          text_uthmani: v.text_uthmani,
          translation: v.translations[0].text.replace(/<[^>]*>?/gm, ''),
        }));
        setVerses(formattedVerses);

        // Fetch Audio - Try multiple reciters if one fails
        const reciterIds = [7, 1, 3, 4]; // Mishary, AbdulBaset, Abdur-Rahman, Abu Bakr
        let foundAudio = false;

        for (const id of reciterIds) {
          try {
            const audioRes = await fetch(
              `https://api.quran.com/api/v4/chapter_recitations/${id}/${surah.number}`
            );
            if (audioRes.ok) {
              const audioData = await audioRes.json();
              if (audioData.audio_file?.audio_url) {
                let url = audioData.audio_file.audio_url;
                // Prepend base URL if relative
                if (!url.startsWith("http")) {
                  url = `https://audio.quran.com/${url}`;
                }
                setAudioUrl(url);
                foundAudio = true;
                break;
              }
            }
          } catch (e) {
            console.warn(`Failed to fetch audio for reciter ${id}`, e);
          }
        }

        if (!foundAudio) {
          setAudioError("No audio found for this surah. Please try another.");
        }
      } catch (error) {
        console.error("Error fetching Quran data:", error);
        setAudioError("Failed to load Quran data. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [surah.number]);

  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.load();
    }
  }, [audioUrl]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleEnded = () => setPlaying(false);
    const handleError = (e: any) => {
      console.error("Audio error:", e);
      setPlaying(false);
      setAudioError("Playback failed. Please try again.");
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current || !audioUrl) {
      if (!audioUrl) setAudioError("Audio is still loading or unavailable.");
      return;
    }
    
    if (audioRef.current.paused) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Playback failed:", error);
          setAudioError("Playback failed. Please try again.");
        });
      }
    } else {
      audioRef.current.pause();
    }
  };

  const copyVerse = (verse: Verse) => {
    const text = `${verse.text_uthmani}\n\n${verse.translation}\n\n— Surah ${surah.englishName} [${surah.number}:${verse.verse_number}]`;
    navigator.clipboard.writeText(text);
    alert("Verse copied to clipboard!");
  };

  const shareVerse = async (verse: Verse) => {
    const text = `${verse.text_uthmani}\n\n${verse.translation}\n\n— Surah ${surah.englishName} [${surah.number}:${verse.verse_number}]`;
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `NurulQuran - Surah ${surah.englishName}`,
          text: text,
          url: url,
        });
      } catch (e) {
        console.error("Share failed:", e);
      }
    } else {
      // Fallback to copy
      copyVerse(verse);
      alert("Share API not supported. Verse copied to clipboard instead.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-4">
        <Loader2 className="text-gold animate-spin" size={48} />
        <p className="text-parchment/40 font-display italic">Loading the Divine Word...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Audio Player Bar */}
      <div className="sticky top-24 z-30 mb-12">
        <div className="glass p-4 md:p-6 rounded-[32px] border-gold/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl gold-gradient flex items-center justify-center text-ink shadow-lg shrink-0">
              <BookOpen size={20} />
            </div>
            <div className="relative group/switcher">
              <button 
                onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
                className="flex items-center gap-2 text-left hover:text-gold transition-colors"
              >
                <div>
                  <h4 className="text-parchment font-bold truncate flex items-center gap-2">
                    {surah.englishName}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${isSwitcherOpen ? 'rotate-180' : ''}`} />
                  </h4>
                  <p className="text-gold/60 text-[10px] uppercase tracking-widest truncate">Mishary Rashid Alafasy</p>
                </div>
              </button>

              <AnimatePresence>
                {isSwitcherOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 mt-4 w-64 glass rounded-3xl border-gold/20 overflow-hidden z-50 shadow-2xl"
                  >
                    <div className="max-h-64 overflow-y-auto custom-scrollbar">
                      {surahList.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => {
                            router.push(`/surah/${s.slug}`);
                            setIsSwitcherOpen(false);
                          }}
                          className={`w-full px-6 py-3 flex items-center justify-between hover:bg-gold/10 transition-colors group/item ${s.id === surah.number ? 'bg-gold/5' : ''}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`text-[10px] font-bold ${s.id === surah.number ? 'text-gold' : 'text-gold/40'}`}>{s.id}</span>
                            <span className={`text-sm ${s.id === surah.number ? 'text-parchment font-bold' : 'text-parchment/80'}`}>{s.name}</span>
                          </div>
                          <span className="text-lg font-arabic text-gold/30 group-hover/item:text-gold">{s.arabic}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => {
                const prevId = surah.number > 1 ? surah.number - 1 : 114;
                const prevSurah = surahList.find(s => s.id === prevId);
                if (prevSurah) router.push(`/surah/${prevSurah.slug}`);
              }}
              className="text-parchment/30 hover:text-gold transition-colors"
            >
              <SkipBack size={24} />
            </button>
            <div className="flex flex-col items-center gap-2 relative">
              <button 
                onClick={togglePlay}
                className="w-14 h-14 md:w-16 md:h-16 rounded-full gold-gradient flex items-center justify-center text-ink hover:scale-110 transition-transform shadow-xl shadow-gold/20"
              >
                {playing ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
              </button>
              {audioError && (
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] md:text-[10px] text-red-400 font-medium uppercase tracking-widest">
                  {audioError}
                </span>
              )}
            </div>
            <button 
              onClick={() => {
                const nextId = surah.number < 114 ? surah.number + 1 : 1;
                const nextSurah = surahList.find(s => s.id === nextId);
                if (nextSurah) router.push(`/surah/${nextSurah.slug}`);
              }}
              className="text-parchment/30 hover:text-gold transition-colors"
            >
              <SkipForward size={24} />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4 w-48">
            <Volume2 size={20} className="text-parchment/30" />
            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="w-2/3 h-full gold-gradient" />
            </div>
          </div>

          <audio 
            ref={audioRef} 
            src={audioUrl || ""} 
          />
        </div>
      </div>

      {/* Verses List */}
      <div className="space-y-16">
        {verses.map((verse) => (
          <motion.div 
            key={verse.id} 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative"
          >
            <div className="hidden md:block absolute -left-12 top-2 text-gold/20 font-display text-4xl group-hover:text-gold/40 transition-colors">
              {verse.verse_number}
            </div>
            <div className="text-right mb-8">
              <p className="text-3xl md:text-6xl font-arabic text-parchment leading-[2.2] text-right selection:bg-gold/40">
                {verse.text_uthmani}
              </p>
            </div>
            <div className="pl-6 md:pl-8 border-l-2 border-gold/10 group-hover:border-gold/30 transition-colors">
              <p className="text-parchment/70 text-lg md:text-xl leading-relaxed font-light">
                {verse.translation}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 opacity-0 group-hover:opacity-100 transition-all">
              <button 
                onClick={() => copyVerse(verse)}
                className="flex items-center gap-2 text-parchment/30 hover:text-gold transition-colors text-[10px] uppercase tracking-widest"
              >
                <Copy size={14} /> Copy
              </button>
              <button 
                onClick={() => fetchTafsir(verse)}
                className="flex items-center gap-2 text-parchment/30 hover:text-gold transition-colors text-[10px] uppercase tracking-widest"
              >
                <Info size={14} /> Tafsir
              </button>
              <button 
                onClick={() => shareVerse(verse)}
                className="flex items-center gap-2 text-parchment/30 hover:text-gold transition-colors text-[10px] uppercase tracking-widest"
              >
                <Share2 size={14} /> Share
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Completion Card */}
      <div className="mt-32 p-8 md:p-16 glass rounded-[40px] md:rounded-[60px] text-center border-gold/10">
        <CheckCircle2 size={48} className="text-gold mx-auto mb-6 opacity-50" />
        <p className="text-parchment/30 italic mb-8 text-xl">Sadaqallahul Azim</p>
        <p className="text-parchment/50 mb-12 max-w-lg mx-auto leading-relaxed">
          You have completed reading Surah {surah.englishName}. 
          May Allah accept your recitation and make it a source of light for you.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          {nextSlug ? (
            <Link 
              href={`/surah/${nextSlug}`}
              className="w-full md:w-auto px-10 py-4 gold-gradient text-ink font-bold rounded-full hover:scale-105 transition-transform text-center"
            >
              Next Surah
            </Link>
          ) : (
            <Link 
              href="/#surahs"
              className="w-full md:w-auto px-10 py-4 gold-gradient text-ink font-bold rounded-full hover:scale-105 transition-transform text-center"
            >
              Back to List
            </Link>
          )}
          <Link href="/#donate" className="w-full md:w-auto px-10 py-4 glass text-parchment font-medium rounded-full hover:bg-white/10 transition-colors text-center">
            Support the Mission
          </Link>
        </div>
      </div>

      {/* Tafsir Modal */}
      <AnimatePresence>
        {selectedTafsir && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTafsir(null)}
              className="absolute inset-0 bg-ink/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass rounded-[40px] p-8 md:p-12 overflow-hidden"
            >
              <button 
                onClick={() => setSelectedTafsir(null)}
                className="absolute top-6 right-6 text-parchment/30 hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="mb-8">
                <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold block mb-2">Tafsir Al-Jalalayn</span>
                <h3 className="text-2xl font-display text-parchment">Verse {selectedTafsir.verse_number}</h3>
              </div>

              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                <p className="text-gold font-arabic text-2xl text-right leading-relaxed">
                  {selectedTafsir.text_uthmani}
                </p>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-parchment/80 leading-relaxed italic">
                    {selectedTafsir.translation}
                  </p>
                </div>
                {loadingTafsir ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="text-gold animate-spin" size={32} />
                  </div>
                ) : (
                  <p className="text-parchment/60 leading-relaxed">
                    {tafsirText}
                    <br /><br />
                    <span className="text-[10px] uppercase tracking-widest opacity-50">— Tafsir Ibn Kathir</span>
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
