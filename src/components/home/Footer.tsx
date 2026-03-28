import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <div className="flex items-center space-x-2 grayscale opacity-50">
          <div className="h-6 w-6 flex items-center justify-center rounded bg-foreground text-background font-bold text-xs uppercase tracking-tighter">CC</div>
          <span className="text-sm font-bold font-outfit uppercase tracking-tighter">Collab with Creator</span>
        </div>
        <div className="flex space-x-8 text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/" className="hover:text-primary transition-colors">Terms of Service</Link>
          <Link href="/" className="hover:text-primary transition-colors">Support</Link>
        </div>
        <p className="text-[10px] text-muted-foreground/40 font-medium">
          © 2026 Collab with Creator Inc. All rights reserved. Built with love by Antigravity.
        </p>
      </div>
    </footer>
  );
}
