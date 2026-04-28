import React from "react";
import { motion } from "framer-motion";

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

interface Props { onApply: () => void; }

export default function Hero({ onApply }: Props) {
  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center overflow-hidden bg-slate-950 pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-slate-950 z-0"></div>

      {/* Ambient glow */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-blue-800/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-1.5 w-fit">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            <span className="text-blue-300 text-sm font-medium">Now Accepting Applications</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Become a<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Digital
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Marketing Expert
            </span>
          </h1>

          <p className="text-lg text-slate-300 max-w-md leading-relaxed">
            Pixelwind Technologies offers an industry-grade Digital Marketing internship — master SEO, Social Media, Ads, Content Marketing, and Analytics to grow businesses online with real campaigns and AICTE certification.
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <button
              onClick={onApply}
              className="px-8 py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-base hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Started
            </button>
            <button
              onClick={() => scrollTo("#analytics-core")}
              className="px-8 py-3.5 rounded-xl border border-white/20 text-white font-semibold text-base hover:bg-white/10 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              View Campaigns
            </button>
          </div>

          <div className="flex items-center gap-6 pt-4 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-xs text-slate-400 mt-0.5">Interns Trained</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">3 Months</div>
              <div className="text-xs text-slate-400 mt-0.5">160-Hour Program</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-xs text-slate-400 mt-0.5">Hiring Partners</div>
            </div>
          </div>
        </motion.div>

        {/* Digital Marketing Campaign Dashboard Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden md:flex justify-center items-center"
        >
          <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
            <div className="w-full rounded-xl overflow-hidden shadow-2xl shadow-blue-900/40 border border-slate-700/60 bg-slate-900">
              {/* Title bar */}
              <div className="bg-slate-800 px-4 py-2.5 flex items-center justify-between border-b border-slate-700">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                </div>
                <span className="text-slate-400 text-xs">Campaign Dashboard</span>
                <span className="text-green-400 text-xs font-semibold">● Live</span>
              </div>

              {/* Metric cards */}
              <div className="grid grid-cols-3 gap-2 p-3">
                {[
                  { label: "Impressions", val: "84.2K", delta: "+12%" },
                  { label: "Clicks", val: "6,310", delta: "+8%" },
                  { label: "Conv. Rate", val: "4.7%", delta: "+1.2%" },
                ].map((m, i) => (
                  <div key={i} className="bg-slate-800 rounded-lg p-2 text-center">
                    <div className="text-slate-400 text-[9px] mb-0.5">{m.label}</div>
                    <div className="text-white text-sm font-bold">{m.val}</div>
                    <div className="text-green-400 text-[9px] font-semibold">{m.delta}</div>
                  </div>
                ))}
              </div>

              {/* Bar chart */}
              <div className="px-3 pb-1">
                <div className="text-slate-400 text-[9px] mb-2 uppercase tracking-widest">Weekly Traffic</div>
                <div className="flex items-end gap-1.5 h-16">
                  {[40, 65, 50, 80, 70, 90, 75].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                      <div
                        className="w-full rounded-t"
                        style={{
                          height: `${h}%`,
                          background: i === 5
                            ? "linear-gradient(to top, #2563eb, #38bdf8)"
                            : "rgba(96,165,250,0.25)",
                        }}
                      />
                      <div className="text-slate-500 text-[8px]">
                        {["M","T","W","T","F","S","S"][i]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Channel breakdown */}
              <div className="px-3 pt-2 pb-3">
                <div className="text-slate-400 text-[9px] mb-2 uppercase tracking-widest">Top Channels</div>
                <div className="space-y-1.5">
                  {[
                    { ch: "Google Ads", pct: 42, color: "bg-blue-500" },
                    { ch: "Social Media", pct: 31, color: "bg-cyan-500" },
                    { ch: "Organic SEO", pct: 27, color: "bg-indigo-400" },
                  ].map((c, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-[9px] mb-0.5">
                        <span className="text-slate-300">{c.ch}</span>
                        <span className="text-slate-400">{c.pct}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1.5">
                        <div className={`${c.color} h-1.5 rounded-full`} style={{ width: `${c.pct}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status bar */}
              <div className="bg-blue-700 px-4 py-1 flex items-center justify-between text-xs text-blue-100">
                <span>Google Analytics</span>
                <span>SEO · Ads · SMM</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}