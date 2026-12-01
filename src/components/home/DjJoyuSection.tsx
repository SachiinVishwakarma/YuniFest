import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Ticket, Instagram } from 'lucide-react';
import { RollText } from '../ui/RollText';

export const DjJoyuSection: React.FC = () => {
  return (
    <section
      id="dj-night"
      className="py-10 sm:py-16 bg-[#F6F7F9] relative border-t-[1.5px] border-slate-900/15"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-[32px] sm:rounded-[40px] border-[1.5px] border-slate-900 bg-[#0A0E17] text-white p-5 sm:p-8 lg:p-10 shadow-solid-pop-lg overflow-visible relative group mt-2 sm:mt-4"
        >
          {/* Subtle architectural backdrop grid (clipped neatly inside rounded border) */}
          <div className="absolute inset-0 rounded-[32px] sm:rounded-[40px] overflow-hidden pointer-events-none">
            <div
              className="absolute inset-0 opacity-[0.045]"
              style={{
                backgroundImage:
                  'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center relative z-10">
            {/* Left Column: Clean 3D Pop-Out Artist Portrait Stage Frame */}
            <div className="lg:col-span-5 pt-2 sm:pt-3">
              <div className="relative h-[360px] sm:h-[410px] lg:h-[440px] flex items-end justify-center overflow-visible">
                {/* Inner Stage Backdrop (Clipped cleanly to rounded frame) */}
                <div className="absolute inset-0 rounded-[26px] bg-[#060911] border border-white/15 overflow-hidden shadow-2xl">
                  {/* Concert stage overhead spotlight & warm rim light */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(43,89,255,0.42)_0%,rgba(10,54,123,0.2)_45%,transparent_75%)] pointer-events-none" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_52%,rgba(254,240,138,0.18),rgba(43,89,255,0.22)_42%,transparent_70%)] pointer-events-none" />

                  {/* Subtle turntable halo behind artist */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-white/[0.08] pointer-events-none" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-dashed border-[#CCFF00]/20 animate-spin-slow pointer-events-none" />

                  {/* Oversized backdrop typography behind cutout */}
                  <div className="absolute inset-x-0 top-10 sm:top-12 text-center pointer-events-none select-none">
                    <span className="font-headline font-black text-[5.5rem] sm:text-[7rem] leading-none tracking-tighter text-white/[0.06] uppercase block">
                      JOYU
                    </span>
                  </div>
                </div>

                {/* Artist Cutout Image: Bigger resting size & bold pop-out on hover */}
                <img
                  src="/Joyu.png"
                  alt="DJ Joyu — YUNIFEST 2026 Massive DJ Night Headliner"
                  className="rgb-image-border relative z-20 h-[96%] sm:h-[102%] w-auto max-w-[94%] object-contain object-bottom origin-bottom select-none group-hover:scale-[1.12] transition-transform duration-500 ease-out"
                />

                {/* Smooth Stage Floor Vignette */}
                <div className="absolute inset-x-0 bottom-0 h-28 rounded-b-[26px] bg-gradient-to-t from-[#060911] via-[#060911]/85 to-transparent z-30 pointer-events-none" />

                {/* Clean Bottom Stage Nameplate */}
                <div className="absolute bottom-4 left-5 right-5 z-30 flex items-end justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] text-[#CCFF00] font-bold uppercase tracking-widest block">
                      LIVE IN CONCERT
                    </span>
                    <h3 className="font-headline font-black text-2xl sm:text-3xl text-white tracking-tight leading-none mt-0.5">
                      DJ JOYU
                    </h3>
                  </div>

                  <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-lg bg-[#CCFF00] text-slate-950 uppercase tracking-wider shrink-0">
                    DAY 03 FINALE
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Event Copy, Stage Specs & CTAs */}
            <div className="lg:col-span-7 space-y-6 lg:pl-2">
              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF08A] text-slate-950 font-mono text-[11px] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#2B59FF]" />
                  <span>FINAL NIGHT HEADLINER // DECEMBER 12, 2026</span>
                </div>

                <h2 className="font-headline font-black text-2xl sm:text-4xl lg:text-[2.75rem] text-white uppercase tracking-tight leading-[1.08]">
                  MASSIVE DJ NIGHT FEATURING{' '}
                  <span className="font-editorial italic font-normal text-[#CCFF00] normal-case text-[1.12em] block sm:inline">
                    DJ Joyu ~
                  </span>
                </h2>

                <p className="font-display text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Closing <strong className="text-white">YUNIFEST 2026</strong> with an electrifying open-air EDM showcase on the YBN University Main Campus Grounds. Expect high-energy drops, concert laser lighting, heavy bass arrays, and an unforgettable finale night.
                </p>
              </div>

              {/* Clean 3-Card Stage Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3.5 rounded-2xl bg-white/[0.05] border border-white/15 flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50 block text-[10px] uppercase">DATE &amp; SESSION:</span>
                    <strong className="text-white text-xs sm:text-sm block mt-0.5">Dec 12 // Finale Night</strong>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.05] border border-white/15 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50 block text-[10px] uppercase">CONCERT ARENA:</span>
                    <strong className="text-white text-xs sm:text-sm block mt-0.5">YBN Main Grounds</strong>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.05] border border-white/15 flex items-start gap-2.5">
                  <Ticket className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50 block text-[10px] uppercase">PASS ENTRY:</span>
                    <strong className="text-[#CCFF00] text-xs sm:text-sm block mt-0.5">Included w/ Pass</strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons & Official Instagram Highlight */}
              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#CCFF00] hover:bg-white text-slate-950 font-display text-xs font-bold uppercase tracking-wider transition-all hover:scale-[1.03] active:scale-95 shadow-lg"
                >
                  <RollText text="GET PASS FOR DJ NIGHT" highlightColor="text-[#2B59FF]" />
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href="https://www.instagram.com/dj_joyu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-pink-500/20 border border-pink-400/50 hover:border-pink-400 text-white font-mono text-xs font-bold tracking-wider transition-all"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>@dj_joyu</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <Link
                  to="/schedule"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 text-white hover:border-[#CCFF00] hover:text-[#CCFF00] font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>VIEW DAY 3 LINEUP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
