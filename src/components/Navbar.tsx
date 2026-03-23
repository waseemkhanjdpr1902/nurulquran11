"use client";

import { useState, useEffect } from "react";
import { Search, BookOpen, Heart, Sparkles, Menu, X, LogIn, LogOut, User as UserIcon, Loader2, ChevronDown, Atom } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSurahMenuOpen, setIsSurahMenuOpen] = useState(false);
  const [surahs, setSurahs] = useState<any[]>([]);
  const { user, loading, login, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    
    const fetchSurahs = async () => {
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
        console.error(e);
      }
    };
    fetchSurahs();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Read Quran", href: "/#surahs", icon: BookOpen },
    { name: "Science", href: "/#science", icon: Atom },
    { name: "Spiritual Guide", href: "/#muraqba", icon: Sparkles },
    { name: "AI Guide", href: "/#ai", icon: Sparkles },
    { name: "Support", href: "/#donate", icon: Heart },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "py-4 glass" : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-lg shadow-gold/20 group-hover:scale-110 transition-transform">
            <span className="text-ink font-bold text-xl">ن</span>
          </div>
          <div className="flex flex-col">
            <span className="text-parchment font-display text-xl tracking-tight leading-none">NurulQuran</span>
            <span className="text-gold font-arabic text-sm tracking-widest opacity-80">نور القرآن</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="relative group">
            <button 
              onClick={() => setIsSurahMenuOpen(!isSurahMenuOpen)}
              className="flex items-center gap-2 text-parchment/70 hover:text-gold transition-colors text-sm font-medium uppercase tracking-widest"
            >
              <BookOpen size={16} />
              Surahs
              <ChevronDown size={12} className={`transition-transform duration-300 ${isSurahMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isSurahMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-0 mt-4 w-64 glass rounded-3xl border-gold/20 overflow-hidden z-50 shadow-2xl"
                >
                  <div className="max-h-80 overflow-y-auto custom-scrollbar">
                    {surahs.map((s) => (
                      <Link
                        key={s.id}
                        href={`/surah/${s.slug}`}
                        onClick={() => setIsSurahMenuOpen(false)}
                        className="w-full px-6 py-3 flex items-center justify-between hover:bg-gold/10 transition-colors group/item"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-gold/40 group-hover/item:text-gold">{s.id}</span>
                          <span className="text-sm text-parchment/80 group-hover/item:text-parchment">{s.name}</span>
                        </div>
                        <span className="text-lg font-arabic text-gold/30 group-hover/item:text-gold">{s.arabic}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.filter(l => l.name !== "Read Quran").map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-2 text-parchment/70 hover:text-gold transition-colors text-sm font-medium uppercase tracking-widest"
            >
              <link.icon size={16} />
              {link.name}
            </Link>
          ))}
          
          <div className="h-6 w-px bg-white/10 mx-2" />

          {loading ? (
            <Loader2 className="text-gold animate-spin" size={20} />
          ) : user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 p-1 pr-4 glass rounded-full border-gold/20">
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gold/30">
                  <Image 
                    src={user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`} 
                    alt={user.displayName || "User"} 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-xs font-bold text-parchment truncate max-w-[100px]">{user.displayName?.split(' ')[0]}</span>
              </div>
              <button 
                onClick={logout}
                className="text-parchment/40 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button 
              onClick={login}
              className="flex items-center gap-2 px-6 py-2.5 gold-gradient text-ink font-bold rounded-full text-xs uppercase tracking-widest hover:scale-105 transition-transform"
            >
              <LogIn size={14} /> Login
            </button>
          )}

          <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
            <Search size={18} className="text-parchment/60" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          {user && (
            <div className="w-8 h-8 rounded-full overflow-hidden border border-gold/30">
              <Image 
                src={user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`} 
                alt={user.displayName || "User"} 
                width={32}
                height={32}
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
          <button
            className="text-parchment"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass py-6 px-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-4 text-parchment py-3 border-b border-white/5"
              >
                <link.icon size={20} className="text-gold" />
                <span className="text-lg font-display">{link.name}</span>
              </Link>
            ))}
            
            <div className="pt-4">
              {user ? (
                <button 
                  onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-4 text-red-400 py-3"
                >
                  <LogOut size={20} />
                  <span className="text-lg font-display">Logout</span>
                </button>
              ) : (
                <button 
                  onClick={() => { login(); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-4 text-gold py-3"
                >
                  <LogIn size={20} />
                  <span className="text-lg font-display">Login with Google</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
