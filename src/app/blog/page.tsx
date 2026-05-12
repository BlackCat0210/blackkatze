import Link from "next/link";
import Footer from "@/components/Footer";

const posts = [
  "Virtual Content",
  "Real Life Content",
  "Project Updates",
  "Creative Insights",
  "Downloads",
];

const giveaways = [
  "Spring Giveaway 2026",
  "Community Hardware Drop",
  "Creative Bundle Event",
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white px-8 py-20">
      <section className="max-w-7xl mx-auto">

        <Link
          href="/"
          className="text-green-400 hover:opacity-80 transition"
        >
          ← Back to Main
        </Link>

        <div className="mt-12 mb-20">
          <p className="text-green-400 tracking-[0.35em] uppercase text-sm mb-4">
            Blog & Community
          </p>

          <h1 className="text-6xl font-bold mb-6">
            Stories & Giveaways
          </h1>

          <p className="text-zinc-400 max-w-2xl text-lg">
            Updates, thoughts, behind-the-scenes insights and
            transparent community events.
          </p>
        </div>

        <h2 className="text-3xl font-bold mb-8">
          Latest Posts
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-8 mb-24">

          {posts.map((post) => (
            <div
              key={post}
              className="border border-zinc-800 rounded-2xl p-8 hover:border-green-400 hover:scale-[1.03] transition"
            >
              <h3 className="text-2xl font-semibold">
                {post}
              </h3>
            </div>
          ))}

        </div>

        <h2 className="text-3xl font-bold mb-8">
          Giveaway Archive
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-20">

          {giveaways.map((giveaway) => (
            <div
              key={giveaway}
              className="rounded-2xl p-8 bg-zinc-900 border border-zinc-800"
            >
              <h3 className="text-xl font-semibold mb-4">
                {giveaway}
              </h3>

              <p className="text-zinc-400">
                Winner documentation and event details.
              </p>
            </div>
          ))}

        </div>

        <a
          href="#"
          className="inline-block px-8 py-4 bg-green-400 text-black rounded-xl font-semibold"
        >
          External Giveaway Platform
        </a>

      </section>
      <Footer />
    </main>
  );
}