"use client";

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

          <form
            className="grid gap-6 border border-zinc-800 rounded-3xl p-10 bg-zinc-950"
            onSubmit={async (e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const formData = new FormData(form);

              const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  company: formData.get("company"),
                  person: formData.get("person"),
                  email: formData.get("email"),
                  type: formData.get("type"),
                  budget: formData.get("budget"),
                  message: formData.get("message"),
                }),
              });

              if (response.ok) {
                alert("Request sent successfully.");
                form.reset();
              } else {
                alert("Sending failed.");
              }
            }}
          >

            <input
              name="company"
              type="text"
              placeholder="Company / Brand"
              className="bg-zinc-900 rounded-xl p-5"
            />

            <input
              name="person"
              type="text"
              placeholder="Contact Person"
              className="bg-zinc-900 rounded-xl p-5"
            />

            <input
              name="email"
              type="email"
              placeholder="Business Email"
              className="bg-zinc-900 rounded-xl p-5"
            />

            <select
              name="type"
              className="bg-zinc-900 rounded-xl p-5"
            >
              <option>Sponsorship</option>
              <option>Creative Campaign</option>
              <option>Affiliate Partnership</option>
              <option>Long-term Collaboration</option>
            </select>

            <select
              name="budget"
              className="bg-zinc-900 rounded-xl p-5"
            >
              <option>Under €500</option>
              <option>€500–2000</option>
              <option>€2000–5000</option>
              <option>€5000+</option>
            </select>

            <textarea
              name="message"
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