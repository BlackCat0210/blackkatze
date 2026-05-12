import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 mt-24 py-8">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center text-sm text-zinc-500">

        <p>© 2026 BLACKKATZE</p>

        <div className="flex gap-6">
          <Link
            href="/impressum"
            className="hover:text-green-400 transition"
          >
            Impressum
          </Link>

          <Link
            href="/privacy"
            className="hover:text-green-400 transition"
          >
            DSGVO
          </Link>
        </div>

      </div>
    </footer>
  );
}