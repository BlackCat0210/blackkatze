import Link from "next/link";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white px-8 py-20">
      <section className="max-w-6xl mx-auto">

        <Link
          href="/"
          className="text-green-400 hover:opacity-80 transition"
        >
          ← Back to Main
        </Link>

        <div className="mt-12 mb-20">
          <p className="text-green-400 tracking-[0.35em] uppercase text-sm mb-4">
            Partnership Portal
          </p>

          <h1 className="text-7xl font-bold mb-8">
            Work with BLACKKATZE
          </h1>

          <p className="text-zinc-400 text-xl max-w-3xl leading-relaxed">
            Strategic collaborations, premium sponsorships and
            creative campaigns built around authenticity,
            innovation and measurable impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">

          <div className="space-y-8">

            <div className="border border-zinc-800 rounded-2xl p-8">
              <h2 className="text-2xl font-semibold mb-4">
                Why collaborate?
              </h2>

              <p className="text-zinc-400">
                BlackKatze connects technology, creativity,
                community and authentic digital storytelling.
              </p>
            </div>

            <div className="border border-zinc-800 rounded-2xl p-8">
              <h2 className="text-2xl font-semibold mb-4">
                Best for
              </h2>

              <ul className="text-zinc-400 space-y-2">
                <li>• Tech brands</li>
                <li>• Creative products</li>
                <li>• Gaming partnerships</li>
                <li>• Community campaigns</li>
              </ul>
            </div>

          </div>

          <form className="grid gap-6 border border-zinc-800 rounded-3xl p-10 bg-zinc-950">

            <input
              type="text"
              placeholder="Company / Brand"
              className="bg-zinc-900 rounded-xl p-5"
            />

            <input
              type="text"
              placeholder="Contact Person"
              className="bg-zinc-900 rounded-xl p-5"
            />

            <input
              type="email"
              placeholder="Business Email"
              className="bg-zinc-900 rounded-xl p-5"
            />

            <select className="bg-zinc-900 rounded-xl p-5">
              <option>Partnership Type</option>
              <option>Sponsorship</option>
              <option>Creative Campaign</option>
              <option>Affiliate Partnership</option>
              <option>Long-term Collaboration</option>
            </select>

            <select className="bg-zinc-900 rounded-xl p-5">
              <option>Estimated Budget</option>
              <option>Under €500</option>
              <option>€500–2000</option>
              <option>€2000–5000</option>
              <option>€5000+</option>
            </select>

            <textarea
              rows={7}
              placeholder="Tell me about your vision..."
              className="bg-zinc-900 rounded-xl p-5"
            />

            <button
              className="bg-green-400 text-black py-5 rounded-xl font-semibold hover:scale-[1.02] transition"
            >
              Submit Request
            </button>

          </form>

        </div>

      </section>
      <Footer />
    </main>
  );
}