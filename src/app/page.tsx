import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative flex items-center justify-center px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(57,255,20,0.12),transparent_35%)]" />

      <section className="relative z-10 max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-green-400 tracking-[0.4em] uppercase text-sm mb-6">
            Digital Creativity with Personality
          </p>

          <h1 className="text-6xl md:text-8xl font-bold tracking-[0.2em] mb-8">
            BLACKKATZE
          </h1>

          <p className="text-zinc-400 text-lg max-w-xl leading-relaxed mb-10">
            A digital hub for creativity, innovation, projects and meaningful
            connections across tech, content and community.
          </p>

          <div className="flex gap-4 flex-wrap">
            <Link
              href="/social"
              className="px-8 py-4 bg-green-400 text-black font-semibold rounded-xl hover:scale-105 transition"
            >
              Social
            </Link>

            <Link
              href="/projects"
              className="px-8 py-4 border border-zinc-700 rounded-xl hover:border-green-400 transition"
            >
              Projects
            </Link>

            <Link
              href="/blog"
              className="px-8 py-4 border border-zinc-700 rounded-xl hover:border-green-400 transition"
            >
              Blog
              
            </Link>
            
            <Link
              href="/contact"
              className="px-8 py-4 border border-zinc-700 rounded-xl hover:border-green-400 transition"
            >
              Contact
              
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:justify-end pl-12">
          <img
            src="/logo.png"
            alt="BlackKatze Logo"
            className="w-[420px] drop-shadow-[0_0_60px_rgba(57,255,20,0.25)]"
          />
        </div>
      </section>
    </main>
  );
}