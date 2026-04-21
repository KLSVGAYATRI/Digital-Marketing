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
              Full Stack
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Python Developer
            </span>
          </h1>

          <p className="text-lg text-slate-300 max-w-md leading-relaxed">
            Pixelwind Technologies offers industry-grade Full Stack Python internships — build complete web applications using Python, Flask, Django, React, and modern technologies with real projects and AICTE certification.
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
              View Projects
            </button>
          </div>

          <div className="flex items-center gap-6 pt-4 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-xs text-slate-400 mt-0.5">Interns Trained</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">2–3 Months</div>
              <div className="text-xs text-slate-400 mt-0.5">Flexible Duration</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-xs text-slate-400 mt-0.5">Hiring Partners</div>
            </div>
          </div>
        </motion.div>

        {/* VS Code-style code editor visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden md:flex justify-center items-center"
        >
          <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
            <div className="w-full rounded-xl overflow-hidden shadow-2xl shadow-blue-900/40 border border-slate-700/60" style={{ fontFamily: "'Fira Code', 'Courier New', monospace" }}>
              {/* Editor title bar */}
              <div className="bg-slate-800 px-4 py-2.5 flex items-center gap-2 border-b border-slate-700">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                <span className="ml-3 text-slate-400 text-xs">app.py — Flask API</span>
              </div>
              {/* Tab bar */}
              <div className="bg-slate-900 flex text-xs border-b border-slate-700">
                <div className="px-4 py-2 text-slate-300 border-b-2 border-blue-500 bg-slate-800">app.py</div>
                <div className="px-4 py-2 text-slate-500">models.py</div>
                <div className="px-4 py-2 text-slate-500">routes.py</div>
              </div>
              {/* Code body */}
              <div className="bg-slate-900 px-4 py-4 text-xs leading-relaxed">
                <div className="flex gap-3">
                  <div className="text-slate-600 select-none text-right w-4 shrink-0 leading-5">
                    {[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(n => <div key={n}>{n}</div>)}
                  </div>
                  <div className="leading-5">
                    <div><span className="text-blue-400">from</span> <span className="text-cyan-300">flask</span> <span className="text-blue-400">import</span> <span className="text-slate-200">Flask, jsonify</span></div>
                    <div><span className="text-blue-400">from</span> <span className="text-cyan-300">flask_sqlalchemy</span> <span className="text-blue-400">import</span> <span className="text-slate-200">SQLAlchemy</span></div>
                    <div className="h-5"></div>
                    <div><span className="text-slate-200">app</span> <span className="text-slate-400">=</span> <span className="text-yellow-300">Flask</span><span className="text-slate-200">(__name__)</span></div>
                    <div><span className="text-slate-200">db</span> <span className="text-slate-400">=</span> <span className="text-yellow-300">SQLAlchemy</span><span className="text-slate-200">(app)</span></div>
                    <div className="h-5"></div>
                    <div><span className="text-slate-500"># REST API endpoint</span></div>
                    <div><span className="text-blue-400">@app</span><span className="text-slate-200">.route(</span><span className="text-green-400">'/api/users'</span><span className="text-slate-200">)</span></div>
                    <div><span className="text-blue-400">def</span> <span className="text-yellow-300">get_users</span><span className="text-slate-200">():</span></div>
                    <div><span className="text-slate-200">&nbsp;&nbsp;users</span> <span className="text-slate-400">=</span> <span className="text-cyan-300">User</span><span className="text-slate-200">.query.</span><span className="text-yellow-300">all</span><span className="text-slate-200">()</span></div>
                    <div><span className="text-slate-200">&nbsp;&nbsp;</span><span className="text-blue-400">return</span> <span className="text-yellow-300">jsonify</span><span className="text-slate-200">(users)</span></div>
                    <div className="h-5"></div>
                    <div><span className="text-blue-400">if</span> <span className="text-slate-200">__name__</span> <span className="text-slate-400">==</span> <span className="text-green-400">'__main__'</span><span className="text-slate-200">:</span></div>
                    <div><span className="text-slate-200">&nbsp;&nbsp;app.</span><span className="text-yellow-300">run</span><span className="text-slate-200">(debug=</span><span className="text-blue-400">True</span><span className="text-slate-200">)</span></div>
                  </div>
                </div>
              </div>
              {/* Status bar */}
              <div className="bg-blue-700 px-4 py-1 flex items-center justify-between text-xs text-blue-100">
                <span>Python 3.11</span>
                <span>Flask 3.0 · SQLAlchemy</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}