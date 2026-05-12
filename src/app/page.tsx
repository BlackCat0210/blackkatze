"use client";

import Link from "next/link";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const links = [
  { name: "Social", href: "/social" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_20%,rgba(57,255,20,0.22),transparent_35%),radial-gradient(circle_at_70%_30%,rgba(57,255,20,0.12),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(57,255,20,0.08),transparent_35%)]" />

      {/* Navigation */}
      <nav className="relative z-20 flex justify-between items-center px-16 py-10">
        <h1 className="text-3xl font-bold tracking-[0.15em]">
          BLACKKATZE
        </h1>

        <div className="flex gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-zinc-300 hover:text-green-400 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Hero */}
<section className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] overflow-hidden">

  {/* Aurora Fog Layers */}
<div className="absolute w-[1400] h-[1400] bg-green-400/35 blur-[220px] rounded-full top-[-300] left-[0%]" />
<div className="absolute w-[1100] h-[1100] bg-yellow-300/28 blur-[220px] rounded-full top-[0%] right-[5%]" />
<div className="absolute w-[900] h-[900] bg-purple-500/22 blur-[200px] rounded-full bottom-[0%] left-[15%]" />
<div className="absolute w-[850] h-[850] bg-pink-500/18 blur-[190px] rounded-full bottom-[5%] right-[12%]" />
<div className="absolute w-[900] h-[900] bg-cyan-300/15 blur-[210px] rounded-full top-[25%] left-[35%]" />
<div className="absolute w-[700] h-[700] bg-lime-200/20 blur-[170px] rounded-full top-[15%] left-[55%]" />
<motion.div
  animate={{
    x: [0, 40, 0],
    y: [0, -20, 0],
  }}
  transition={{
    duration: 18,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute w-[1600] h-[900] bg-linear-to-r from-green-300/10 via-red-300/10 to-yellow-200/10 blur-[120px]"
 />

<motion.div
  animate={{
    x: [0, -60, 0],
    y: [0, 30, 0],
  }}
  transition={{
    duration: 22,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute w-[1500] h-[850] bg-linear-to-r from-cyan-300/8 via-purple-300/10 to-lime-200/8 blur-[140px]"
 />

  {/* Floating Accent Orbs */}
  <div className="absolute top-24 left-24 w-5 h-5 rounded-full bg-green-300/70" />
  <div className="absolute top-40 right-32 w-6 h-6 rounded-full bg-red-300/50" />
  <div className="absolute bottom-24 left-40 w-4 h-4 rounded-full bg-yellow-200/70" />
  <div className="absolute bottom-44 right-24 w-5 h-5 rounded-full bg-purple-300/50" />
  <div className="absolute top-[30%] left-[12%] w-2 h-2 rounded-full bg-white/80" />
  <div className="absolute top-[65%] right-[15%] w-2 h-2 rounded-full bg-white/70" />
  <div className="absolute top-[42%] right-[20%] w-4 h-4 rounded-full bg-red-400/60" />
  <div className="absolute bottom-[18%] left-[28%] w-3 h-3 rounded-full bg-red-300/50" />

  {/* Decorative squiggles */}
  <div className="absolute top-36 left-[22%] text-green-200/60 text-5xl rotate-12">~</div>
  <div className="absolute top-[55%] right-[12%] text-pink-200/50 text-5xl -rotate-12">~</div>
  <div className="absolute bottom-32 left-[18%] text-yellow-200/50 text-5xl rotate-6">~</div>

  {/* Rings */}
  <motion.div
    animate={{ scale: [1, 1.04, 1] }}
    transition={{ duration: 6, repeat: Infinity }}
    className="absolute w-[760] h-[760] rounded-full border border-white/35"
  />

  <motion.div
    animate={{ scale: [1, 1.07, 1] }}
    transition={{ duration: 8, repeat: Infinity }}
    className="absolute w-[700] h-[700] rounded-full border border-green-200/25"
  />

  <motion.div
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 10, repeat: Infinity }}
    className="absolute w-[640] h-[640] rounded-full border border-pink-200/15"
  />

  {/* Center Content */}
  <div className="relative flex items-center gap-20 z-20">

    <div>
      <p className="text-green-100 tracking-[0.5em] uppercase text-sm mb-6">
        Digital Creativity with Personality
      </p>

      <h2 className="text-8xl font-bold leading-none tracking-[0.08em] text-white">
        BLACK
        <br />
        KATZE
      </h2>
    </div>

    <motion.img
      src="/logo.png"
      alt="BlackKatze Logo"
      style={{ pointerEvents: "none" }}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="w-[250] rounded-[32] border border-white/10 backdrop-blur-sm drop-shadow-[0_0_120px_rgba(57,255,20,0.55)]"
    />

  </div>

</section>

      <Footer />
    </main>
  );
}