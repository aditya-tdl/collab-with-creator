"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sparkles, Building2 } from "lucide-react";

export function LandingNavbar() {
  return (
    <nav className="fixed top-0 z-50 w-full px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/20 uppercase tracking-tighter">
            <span className="text-xl font-bold font-outfit text-black">CC</span>
          </div>
          <span className="text-2xl font-bold font-outfit tracking-tight hidden sm:block">
            Collab with <span className="text-primary italic lowercase opacity-80">Creator</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden space-x-6 lg:flex">
          <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
          {/* <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link> */}
          <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How it Works</Link>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          {/* <ThemeToggle /> */}

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link href="/register?role=creator_influencer">
              <Button
                variant="outline"
                className="h-10 px-5 rounded-xl border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-primary hover:text-primary hover:border-primary/40 text-xs font-bold uppercase tracking-wider transition-all gap-2"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Creator & Influencer
              </Button>
            </Link>
            <Link href="/register?role=brand">
              <Button
                className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-xs font-bold uppercase tracking-wider shadow-lg shadow-primary/25 transition-all gap-2"
              >
                <Building2 className="h-3.5 w-3.5" />
                For Brands
              </Button>
            </Link>
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <Link href="/register">
              <Button size="sm" className="rounded-xl bg-primary text-xs font-bold px-4">
                Join Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
