"use client";

import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import GitHubIcon from "./GitHubIcon";

const GLITCH_DURATION = 1200;
const GLITCH_START_DELAY = 100;
const CONTENT_DELAY = (GLITCH_START_DELAY + GLITCH_DURATION) / 1000 + 0.1;

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full bg-indigo-600/20 blur-3xl"
          style={{ animation: "blob 9s ease-in-out infinite" }}
        />
        <div
          className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-3xl"
          style={{ animation: "blob 11s ease-in-out infinite", animationDelay: "3s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-violet-600/20 blur-3xl"
          style={{ animation: "blob 13s ease-in-out infinite", animationDelay: "6s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-slate-400 text-sm font-mono tracking-widest uppercase mb-4"
        >
          Hi, I&apos;m
        </motion.p>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6">
          <GlitchText
            text="Jackson Kelly"
            duration={GLITCH_DURATION}
            startDelay={GLITCH_START_DELAY}
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(135deg, #818cf8 0%, #22d3ee 100%)",
              WebkitBackgroundClip: "text",
            }}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: CONTENT_DELAY }}
          className="text-xl md:text-2xl text-slate-300 font-light mb-4"
        >
          Building at the intersection of software and AI.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: CONTENT_DELAY + 0.1 }}
          className="text-slate-400 text-sm md:text-base mb-10"
        >
          B.S. Computer Science · University of Florida &nbsp;·&nbsp; Federal Reserve Board &nbsp;·&nbsp; UPS
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: CONTENT_DELAY + 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg font-medium text-sm text-white transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #818cf8, #22d3ee)" }}
          >
            View My Work
          </a>
          <a
            href="https://github.com/JacksonKelly2354"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-edge text-slate-300 hover:border-slate-500 hover:text-slate-100 text-sm font-medium transition-all flex items-center gap-2"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: CONTENT_DELAY + 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-slate-300 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
