import Link from "next/link";
import Footer from "@/components/Footer";

const projects = [
  {
    title: "Legion Cosplay",
    status: "Completed",
    desc: "Dead by Daylight cosplay project fully realized and showcased.",
  },
  {
    title: "Trapper Cosplay",
    status: "Planned",
    desc: "Upcoming build with detailed horror-inspired craftsmanship.",
  },
  {
    title: "Bloodpoint Resin Craft",
    status: "Active",
    desc: "Epoxy resin recreations of Dead by Daylight bloodpoints in multiple styles.",
  },
  {
    title: "Hyundai i20N Custom Wrap",
    status: "In Progress",
    desc: "Custom visual design with playful modifications and aesthetic detailing.",
  },
  {
    title: "Feng Min Illustration",
    status: "Completed",
    desc: "Detailed character artwork inspired by Dead by Daylight.",
  },
  {
    title: "Landscape Artwork",
    status: "Completed",
    desc: "Digital environmental concept exploration.",
  },
  {
    title: "PC Build",
    status: "Planning",
    desc: "A fully custom BlackKatze performance setup currently in concept phase.",
  },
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
            Creative Showcase
          </p>

          <h1 className="text-6xl font-bold mb-6">
            Build. Craft. Imagine.
          </h1>

          <p className="text-zinc-400 max-w-3xl text-lg">
            A growing collection of ideas brought to life through
            craftsmanship, experimentation and creative obsession.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-3xl p-10 bg-linear-to-br from-zinc-900 via-zinc-800 to-emerald-950/30 border border-zinc-700 hover:border-green-300 hover:scale-[1.03] hover:shadow-[0_0_45px_rgba(57,255,20,0.12)] transition duration-300 backdrop-blur-sm"
            >
              <p className="text-green-400 text-sm mb-4 tracking-widest uppercase">
                {project.status}
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                {project.title}
              </h2>

              <p className="text-zinc-400 leading-relaxed">
                {project.desc}
              </p>
            </div>
          ))}

        </div>

        <Footer />

      </section>
    </main>
  );
}