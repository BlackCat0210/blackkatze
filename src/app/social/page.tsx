"use client";

import Link from "next/link";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const socials = [
  {
    name: "TWITCH",
    url: "https://www.twitch.tv/blackkatze0210",
    glow: "from-purple-700/40 via-violet-500/25 to-pink-500/15",
    stat: "LIVE ENERGY",
    desc: "Late-night chaos, gaming sessions and spontaneous creativity.",
  },
  {
    name: "YOUTUBE",
    url: "https://www.youtube.com/@BlackKatze0210",
    glow: "from-red-700/40 via-red-500/25 to-orange-400/20",
    stat: "CINEMATIC CONTENT",
    desc: "Highlights, uploads and story-driven creative experiences.",
  },
  {
    name: "INSTAGRAM",
    url: "https://www.instagram.com/blackkatze0210",
    glow: "from-pink-600/35 via-yellow-400/20 to-purple-500/20",
    stat: "VISUAL IDENTITY",
    desc: "Creative snapshots, reveals and artistic moments.",
  },
  {
    name: "DISCORD",
    url: "https://discord.gg/XAY7s3ftHW",
    glow: "from-indigo-700/35 via-cyan-500/20 to-blue-400/20",
    stat: "DIGITAL BASE",
    desc: "The interactive BlackKatze community space.",
  },
];

export default function SocialPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative px-8 py-20">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(140,82,255,0.18),transparent_30%),radial-gradient(circle_at_80%_30%,rgba(255,0,100,0.15),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(57,255,20,0.10),transparent_35%)]" />

      <section className="max-w-7xl mx-auto relative z-20">

        <Link
          href="/"
          className="text-green-400 hover:opacity-80 transition"
        >
          ← Back to Main
        </Link>

        <div className="mt-16 mb-24 text-center">

          <p className="tracking-[0.45em] uppercase text-green-400 text-sm mb-6">
            Creator Network
          </p>

          <h1 className="text-8xl font-bold mb-8">
            BLACKKATZE
          </h1>

          <p className="text-zinc-300 text-xl max-w-3xl mx-auto leading-relaxed">
            Streaming, storytelling, digital creativity and a growing
            interactive community across platforms.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {socials.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              whileHover={{
                scale: 1.04,
                y: -14,
                rotateX: 4,
              }}
              transition={{ duration: 0.25 }}
              className={`relative overflow-hidden rounded-3xl border border-white/10 p-10 bg-linear-to-br ${social.glow} backdrop-blur-xl`}
            >
              <div className="absolute inset-0 bg-black/50" />

              <div className="relative z-10">

                <div className="w-14 h-14 rounded-2xl border border-white/15 mb-6 backdrop-blur-xl bg-white/5 flex items-center justify-center text-xl font-bold">
                   {social.name[0]}
                </div>

                <p className="text-green-400 tracking-[0.35em] text-sm mb-4">
                  {social.stat}
                </p>

                <h2 className="text-4xl font-bold mb-4">
                  {social.name}
                </h2>

                <p className="text-zinc-300 text-lg">
                  {social.desc}
                </p>

              </div>
            </motion.a>
          ))}

        </div>

        <div className="mt-24 border border-zinc-800 rounded-3xl p-14 bg-zinc-950/80 backdrop-blur-xl">

          <p className="text-green-400 tracking-[0.35em] uppercase text-sm mb-6">
            Partnership Potential
          </p>

          <h2 className="text-5xl font-bold mb-8">
            Let’s build something worth remembering.
          </h2>

          <p className="text-zinc-400 text-xl mb-10 max-w-3xl">
            Authentic campaigns, creative storytelling and
            community-driven collaborations.
          </p>

          <Link
            href="/contact"
            className="inline-block bg-green-400 text-black px-10 py-5 rounded-2xl font-semibold hover:scale-105 transition"
          >
            Start a Collaboration
          </Link>

        </div>

      </section>

      <Footer />
    </main>
  );
}