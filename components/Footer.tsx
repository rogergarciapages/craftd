import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight">Craftd</span>
          </div>
          <div className="flex gap-8 text-sm text-zinc-400">
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
          <p className="text-sm text-zinc-500">
            © 2026 Craftd. Built for digital craftspeople.
          </p>
        </div>
      </div>
    </footer>
  );
}
