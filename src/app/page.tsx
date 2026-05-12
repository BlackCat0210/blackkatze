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
    <main className="min-h-screen bg-black text-white overflow-hidden relative px-8">

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_50%,rgba(57,255,20,0.10),transparent_35%)]" />

      <section className="min-h-screen max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-green-400 tracking-[0.4em] uppercase text-sm mb-6">
            Digital Creativity with Personality
          </p>

          <h1 className="text-7xl md:text-8xl font-bold tracking-[0.2em] mb-8">
            BLACKKATZE
          </h1>

          <p className="text-zinc-400 text-xl max-w-xl leading-relaxed mb-14">
            Technology, creativity and personality united
            in one evolving digital ecosystem.
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-xl">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="border border-zinc-800 rounded-2xl px-8 py-6 hover:border-green-400 hover:scale-[1.03] transition"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex justify-center md:justify-end">

          <motion.img
            src="/logo.png"
            alt="BlackKatze Logo"
            className="w-[460] drop-shadow-[0_0_65px_rgba(57,255,20,0.25)]"
            animate={{
              y: [0, -12, 0],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

        </div>

      </section>

      <Footer />

    </main>
  );
}