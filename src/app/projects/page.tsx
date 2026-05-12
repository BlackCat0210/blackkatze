import Link from "next/link";
import Footer from "@/components/Footer";

const projects = [
  "Cosplay",
  "PC Building",
  "Crafting / DIY",
  "Car Projects",
  "Illustration / Art",
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white px-8 py-20">
      <section className="max-w-7xl mx-auto">

        <Link
          href="/"
          className="text-green-400 hover:opacity-80 transition"
        >
          ← Back to Main
        </Link>

        <div className="mt-12 mb-20">
          <p className="text-green-300 tracking-[0.35em] uppercase text-sm mb-4">
            Creative Projects
          </p>

          <h1 className="text-6xl font-bold mb-6">
            Build. Create. Inspire.
          </h1>

          <p className="text-zinc-400 max-w-2xl text-lg">
            A showcase of imagination brought into reality —
            through design, experimentation, craftsmanship
            and creative expression.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project}
              className="rounded-3xl p-10 bg-linear-to-br from-zinc-900 via-zinc-800 to-emerald-950/30 border border-zinc-700 hover:border-green-300 hover:scale-[1.03] hover:shadow-[0_0_45px_rgba(57,255,20,0.12)] transition duration-300 min-h-[240] flex items-end backdrop-blur-sm"
            >
              <h2 className="text-3xl font-semibold">
                {project}
              </h2>
            </div>
          ))}

        </div>

        <section className="mt-28 rounded-3xl border border-zinc-800 p-12 bg-linear-to-br from-zinc-900/80 to-emerald-950/20 backdrop-blur-sm">
          <h2 className="text-3xl font-bold mb-4">
            Follow the Journey
          </h2>

          <p className="text-zinc-400 mb-8">
            Discover behind-the-scenes progress, updates and
            detailed project stories across social and blog content.
          </p>

          <div className="flex gap-4 flex-wrap">
            <Link
              href="/social"
              className="px-8 py-4 bg-green-400 text-black rounded-xl font-semibold"
            >
              Social
            </Link>

            <Link
              href="/blog"
              className="px-8 py-4 border border-zinc-700 rounded-xl"
            >
              Blog
            </Link>
          </div>
        </section>

      </section>
      <Footer />
    </main>
  );
}