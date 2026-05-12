import Link from "next/link";
import Footer from "@/components/Footer";

const posts = [
  {
    title: "Gaming & Streaming",
    desc: "Gameplay videos, live streams and uncut stream uploads.",
  },
  {
    title: "Creative Sessions",
    desc: "Live drawing, DIY experimentation and creative process content.",
  },
  {
    title: "Real Life Content",
    desc: "DIY vlogs, automotive content and real-world project moments.",
  },
  {
    title: "Project Milestones",
    desc: "Important updates and progress checkpoints across active builds.",
  },
  {
    title: "Creative Insights",
    desc: "Thoughts, concepts and ideas behind upcoming digital and RL projects.",
  },
  {
    title: "Downloads",
    desc: "Artwork, DIY guides, exclusive pictures and creative resources.",
  },
];

const giveaways = [
  {
    title: "Steam Key Drops",
    desc: "Game giveaways for the community.",
  },
  {
    title: "DIY Collectibles",
    desc: "Small handcrafted BlackKatze creations.",
  },
  {
    title: "Archived Winners",
    desc: "Transparent documentation of previous events.",
  },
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
            Stories & Community
          </p>

          <h1 className="text-6xl font-bold mb-6">
            Blog & Giveaways
          </h1>

          <p className="text-zinc-400 max-w-3xl text-lg">
            Updates, ideas, experiments and community moments —
            documenting both digital creativity and real-world builds.
          </p>
        </div>

        <h2 className="text-3xl font-bold mb-8">
          Content Hub
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-24">

          {posts.map((post) => (
            <div
              key={post.title}
              className="border border-zinc-800 rounded-2xl p-8 hover:border-green-400 hover:scale-[1.03] transition"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {post.title}
              </h3>

              <p className="text-zinc-400">
                {post.desc}
              </p>
            </div>
          ))}

        </div>

        <h2 className="text-3xl font-bold mb-8">
          Giveaway Archive
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-20">

          {giveaways.map((giveaway) => (
            <div
              key={giveaway.title}
              className="rounded-2xl p-8 bg-zinc-900 border border-zinc-800 hover:border-green-400 transition"
            >
              <h3 className="text-xl font-semibold mb-4">
                {giveaway.title}
              </h3>

              <p className="text-zinc-400">
                {giveaway.desc}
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

        <Footer />

      </section>
    </main>
  );
}