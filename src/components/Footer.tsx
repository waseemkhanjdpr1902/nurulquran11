import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
              <span className="text-ink font-bold text-xl">ن</span>
            </div>
            <span className="text-parchment font-display text-2xl">NurulQuran</span>
          </div>
          <p className="text-parchment/40 leading-relaxed mb-8">
            A modern platform dedicated to the preservation and study of the Holy Quran. 
            Built with love for the Ummah.
          </p>
        </div>

        <div>
          <h4 className="text-parchment font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
          <ul className="space-y-4 text-parchment/40">
            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link href="/#surahs" className="hover:text-gold transition-colors">Read Quran</Link></li>
            <li><Link href="/#muraqba" className="hover:text-gold transition-colors">Spiritual Guide</Link></li>
            <li><Link href="/#ai" className="hover:text-gold transition-colors">AI Assistant</Link></li>
            <li><Link href="/#donate" className="hover:text-gold transition-colors">Support & Subscribe</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-parchment font-bold mb-6 uppercase tracking-widest text-sm">Connect</h4>
          <ul className="space-y-4 text-parchment/40">
            <li><a href="#" className="hover:text-gold transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">GitHub</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-parchment/20 text-xs tracking-widest uppercase">
          © 2024 NurulQuran. All Rights Reserved.
        </p>
        <p className="text-parchment/20 text-xs tracking-widest uppercase font-arabic">
          صَدَقَ اللَّهُ الْعَظِيمُ
        </p>
      </div>
    </footer>
  );
}
