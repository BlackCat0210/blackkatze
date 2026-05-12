import Link from "next/link";
import Footer from "@/components/Footer";

const socials = [
  {
    name: "Twitch",
    value: "Live Streaming",
    link: "https://www.twitch.tv/blackkatze0210",
  },
  {
    name: "YouTube",
    value: "Video Content",
    link: "https://www.youtube.com/@BlackKatze0210",
  },
  {
    name: "Instagram",
    value: "Creative Showcase",
    link: "https://www.instagram.com/blackkatze0210",
  },
  {
    name: "Discord",
    value: "Community Hub",
    link: "https://discord.gg/XAY7s3ftHW",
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
            BLACKKATZE0210
          </h1>

          <p className="text-zinc-400 max-w-3xl text-lg leading-relaxed">
            Gaming, design and creative experimentation with personality.
            Built around authentic content, curiosity, humor and the idea
            that if everything seems too smooth, something interesting is
            probably about to happen.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {socials.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-800 rounded-2xl p-8 hover:border-green-400 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(57,255,20,0.15)] transition duration-300"
            >
              <h2 className="text-2xl font-semibold mb-6">
                {social.name}
              </h2>

              <p className="text-zinc-500 mb-4">
                {social.value}
              </p>

              <p className="text-green-400 font-semibold">
                Visit Platform →
              </p>
            </a>
          ))}

        </div>

        <section className="mt-28 border border-zinc-800 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">
            Partnerships
          </h2>

          <p className="text-zinc-400 mb-8">
            Currently open for authentic collaborations, creative
            campaigns and long-term partnerships with brands that
            value personality, innovation and real engagement.
          </p>

          <Link
            href="/contact"
            className="px-8 py-4 bg-green-400 text-black rounded-xl font-semibold"
          >
            Work with BlackKatze
          </Link>
        </section>

        <Footer />

      </section>
    </main>
  );
}