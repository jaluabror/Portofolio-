
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const typingTexts = [
  "Fullstack Developer",
  "React Enthusiast",
  "Backend Engineer",
];

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = typingTexts[textIndex];

    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, charIndex + 1));

        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1500);
        } else {
          setCharIndex((c) => c + 1);
        }
      } else {
        setDisplayed(current.slice(0, charIndex - 1));

        if (charIndex - 1 === 0) {
          setDeleting(false);
          setTextIndex((i) => (i + 1) % typingTexts.length);
          setCharIndex(0);
        } else {
          setCharIndex((c) => c - 1);
        }
      }
    }, deleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex]);

  return (
    <section
      id="about"
      className="min-h-screen flex items-center pt-20
      bg-gradient-to-br from-slate-50 to-white
      dark:from-slate-900 dark:to-slate-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-20
      grid md:grid-cols-2 gap-12 items-center w-full">

        {/* LEFT CONTENT */}
        <div className="relative z-30">

          <motion.p
            className="text-blue-600 font-semibold text-sm
            uppercase tracking-widest mb-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {displayed}
            <span className="animate-pulse">|</span>
          </motion.p>

          <motion.h1
            className="text-5xl md:text-6xl font-extrabold
            text-slate-900 dark:text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hi, I'm{" "}
            <span className="text-blue-600">
              Jalu Abror
            </span>
          </motion.h1>

          <motion.p
            className="text-lg text-slate-600 dark:text-slate-300
            leading-relaxed mb-8 max-w-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
          Fullstack Developer in the making, currently a 7th semester Informatics student at UIN Sultan Maulana Hasanuddin Banten. I build complete digital products, from frontend interfaces to backend systems, with a focus on clean code and great user experience.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-blue-600
              text-white font-semibold hover:bg-blue-700
              transition-colors shadow-sm"
            >
              See My Work
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border
              border-slate-300 dark:border-slate-600
              text-slate-700 dark:text-slate-200
              font-semibold hover:border-blue-500
              hover:text-blue-600 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
        <div className="absolute bottom-10 w-[65%] h-[55%]
        rounded-full bg-blue-600/20 blur-[90px] z-0" />
        {/* RIGHT LAYERED VISUAL */}
        <motion.div
          className="relative w-full h-[420px] md:h-[550px]
          flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >

          {/* BACKGROUND TEXT */}
          <motion.h2
            className="absolute z-0
            text-[clamp(5rem,12vw,11rem)]
            font-black tracking-[-0.08em]
            text-blue-600/[0.08] dark:text-blue-400/[0.12]
            select-none whitespace-nowrap"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            Portfolio
          </motion.h2>

          {/* PROFILE IMAGE */}
          <motion.div
          className="absolute inset-0"
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
        }}
          >
            <Image
              src="/images/Jalu.png"
              alt="Jalu Abror"
              fill
              priority
              quality={100 > 75 ? 100 : 75}
              sizes="(max-width: 768px) 90vw, 50vw"
              className="object-contain object-bottom
              drop-shadow-[0_15px_35px_rgba(0,0,0,0.25)]"
            />
          </motion.div>

          {/* OUTLINE TEXT
          <motion.h2
            className="absolute z-20 text-[120px]
            md:text-[180px] font-black tracking-tighter
            leading-none text-transparent
            select-none pointer-events-none"
            style={{
              WebkitTextStroke: "1.5px rgba(96,165,250,0.8)",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            ME
          </motion.h2> */}

        </motion.div>

      </div>
    </section>
  );
}
