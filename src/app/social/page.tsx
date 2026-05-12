import Link from "next/link";
import Footer from "@/components/Footer";

const socials = [
  {
    name: "Twitch",
    stat: "Live Followers",
    value: "12.4K",
  },
  {
    name: "YouTube",
    stat: "Subscribers",
    value: "8.9K",
  },
  {
    name: "Instagram",
    stat: "Followers",
    value: "15.2K",
  },
  {
    name: "Discord",
    stat: "Community Members",
    value: "2.3K",
  },
];

export default function SocialPage() {
  return (
    <main className="min-h-screen bg-black text-white px-8 py-20">
      <section className="max-w-7xl mx-auto">

        <Link
          href="/"
          className="text-green-400 hover:opacity-80 transition"
        >
          ← Back to Main
        </Link>

        <div className="mt-12 mb-20">
          <p className="text-green-400 tracking-[0.4em] uppercase text-sm mb-4">
            Social Presence
          </p>

          <h1 className="text-6xl font-bold mb-6">
            BLACKKATZE
          </h1>

          <p className="text-zinc-400 max-w-2xl text-lg">
            Explore platforms, collaborations, partnerships and the
            growing digital ecosystem behind BlackKatze.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {socials.map((social) => (
            <div
              key={social.name}
              className="border border-zinc-800 rounded-2xl p-8 hover:border-green-400 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(57,255,20,0.15)] transition duration-300"
            >
              <h2 className="text-2xl font-semibold mb-6">
                {social.name}
              </h2>

              <p className="text-zinc-500 mb-2">
                {social.stat}
              </p>

              <p className="text-4xl font-bold text-green-400">
                {social.value}
              </p>
            </div>
          ))}

        </div>

        <section className="mt-28 border border-zinc-800 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">
            Sponsoring & Partnerships
          </h2>

          <p className="text-zinc-400 mb-8">
            Open for creative collaborations, innovative campaigns
            and long-term strategic partnerships.
          </p>

          <Link
            href="/"
            className="px-8 py-4 bg-green-400 text-black rounded-xl font-semibold"
          >
            Contact BlackKatze
          </Link>
        </section>

      </section>
      <Footer />
    </main>
  );
}