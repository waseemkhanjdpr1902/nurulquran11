"use client";

import { useState } from "react";
import { Heart, ShieldCheck, Zap, Star, CheckCircle2, ArrowRight, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function SupportSection() {
  const [supportType, setSupportType] = useState<"donate" | "subscribe">("donate");
  const [amount, setAmount] = useState<string>("500");
  const [isLoading, setIsLoading] = useState(false);

  const handleSupport = async () => {
    if (!amount || isLoading) return;
    setIsLoading(true);

    try {
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          amount: parseInt(amount),
          type: supportType 
        }),
      });

      const order = await response.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "NurulQuran",
        description: supportType === "donate" ? "Sadaqah Jariyah Donation" : "Monthly Premium Subscription",
        order_id: order.id,
        handler: function (response: any) {
          alert(`JazakAllah Khair! Your ${supportType} was successful. You are now part of the mission to create a difference.`);
          console.log(response);
        },
        prefill: {
          name: "Supporter",
          email: "supporter@example.com",
        },
        theme: {
          color: "#C49800",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const benefits = [
    "Ad-free experience across all platforms",
    "High-fidelity audio recitations (Lossless)",
    "Advanced AI Study Tools & Unlimited Tafsir",
    "Offline access to all 114 Surahs",
    "Early access to new features & reciters",
    "A direct contribution to spreading the Word of Allah"
  ];

  return (
    <section id="donate" className="py-24 px-6 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gold/5 blur-[120px] rounded-full pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display text-parchment mb-6"
          >
            Make a <span className="text-gold">Difference</span>
          </motion.h2>
          <p className="text-parchment/60 text-lg max-w-2xl mx-auto leading-relaxed italic">
            &quot;The example of those who spend their wealth in the way of Allah is like a seed [of grain] which grows seven spikes; in each spike is a hundred grains.&quot; — Al-Baqarah 2:261
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-display text-parchment mb-6 flex items-center gap-3">
                <Star className="text-gold" /> Why Subscribe?
              </h3>
              <p className="text-parchment/50 mb-8 leading-relaxed">
                While one-time donations help us survive, subscriptions allow us to thrive and innovate. 
                By subscribing, you provide the consistent support needed to build the future of Islamic education.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <CheckCircle2 size={18} className="text-emerald shrink-0 mt-1" />
                    <span className="text-sm text-parchment/70 font-light">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-[32px] border-gold/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 blur-2xl rounded-full group-hover:bg-gold/20 transition-colors" />
              <h4 className="text-gold font-bold mb-4 flex items-center gap-2">
                <Heart size={18} /> The Power of Your Intention
              </h4>
              <p className="text-parchment/60 text-sm leading-relaxed mb-6">
                &quot;When a person dies, his deeds come to an end except for three: Sadaqah Jariyah (ongoing charity), 
                knowledge from which benefit is gained, or a righteous child who prays for him.&quot; — Prophet Muhammad (ﷺ)
              </p>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-ink shrink-0">
                  <Globe size={18} />
                </div>
                <p className="text-[10px] text-parchment/40 uppercase tracking-widest leading-tight">
                  Your support directly impacts <span className="text-gold">50,000+</span> monthly users seeking guidance.
                </p>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-[40px] relative overflow-hidden border-white/10 shadow-2xl">
            {/* Toggle */}
            <div className="flex p-1 bg-white/5 rounded-2xl mb-10">
              <button
                onClick={() => { setSupportType("donate"); setAmount("500"); }}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
                  supportType === "donate" ? "bg-gold text-ink shadow-lg" : "text-parchment/40 hover:text-parchment"
                }`}
              >
                One-time Donation
              </button>
              <button
                onClick={() => { setSupportType("subscribe"); setAmount("999"); }}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  supportType === "subscribe" ? "bg-gold text-ink shadow-lg" : "text-parchment/40 hover:text-parchment"
                }`}
              >
                <Zap size={14} /> Monthly Subscription
              </button>
            </div>

            <h3 className="text-2xl font-display text-parchment mb-8">
              {supportType === "donate" ? "Choose Donation Amount" : "Select Subscription Plan"} (INR)
            </h3>
            
            <div className="grid grid-cols-3 gap-4 mb-8">
              {(supportType === "donate" ? ["500", "1000", "5000"] : ["499", "999", "2499"]).map((val) => (
                <button
                  key={val}
                  onClick={() => setAmount(val)}
                  className={`py-4 rounded-2xl border transition-all font-bold ${
                    amount === val 
                      ? "bg-gold border-gold text-ink" 
                      : "border-white/10 text-parchment hover:border-gold/50"
                  }`}
                >
                  ₹{val}{supportType === "subscribe" && <span className="text-[10px] block opacity-60">/mo</span>}
                </button>
              ))}
            </div>

            <div className="relative mb-10">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-parchment/40 font-bold">₹</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Custom amount"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-12 pr-6 text-parchment font-bold text-xl focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>

            <button
              onClick={handleSupport}
              disabled={isLoading}
              className="w-full py-6 gold-gradient text-ink font-bold rounded-2xl text-xl hover:scale-[1.02] transition-transform shadow-2xl shadow-gold/20 flex items-center justify-center gap-3 group"
            >
              <Heart size={24} className="group-hover:scale-125 transition-transform" />
              {isLoading ? "Processing..." : supportType === "donate" ? "Donate Now" : "Subscribe & Support"}
            </button>

            <p className="text-center text-parchment/30 text-[10px] mt-8 uppercase tracking-widest">
              Secure payment powered by Razorpay • Cancel subscription anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
