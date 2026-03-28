"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Star } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";

const StatItem = memo(({ num, label }: { num: string; label: string }) => (
  <div className="flex flex-col items-center sm:items-start">
    <div className="text-2xl sm:text-3xl font-bold font-outfit text-foreground tracking-tight">{num}</div>
    <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{label}</div>
  </div>
));

StatItem.displayName = "StatItem";

const CreatorCard = memo(({ name, handle, avatar, tags, followers, engRate, price, delay = 0, className }: any) => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay }}
    whileHover={{ y: -5, scale: 1.02 }}
    className={cn("w-full max-w-[350px] p-4 bg-secondary/30 dark:bg-card/50 glass-card rounded-[2rem] border border-black/5 dark:border-white/5 shadow-2xl backdrop-blur-2xl", className)}
  >
    <div className="flex items-center space-x-3 mb-3">
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-xl border border-black/5 dark:border-white/10 shadow-inner">
        {avatar}
      </div>
      <div>
        <div className="text-sm font-bold font-outfit text-foreground leading-tight">{name}</div>
        <div className="text-[10px] text-muted-foreground font-medium">{handle}</div>
      </div>
    </div>

    <div className="flex flex-wrap gap-1.5 mb-4">
      {tags.map((tag: string, i: number) => (
        <span key={i} className={cn(
          "px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider border",
          tag === "Lifestyle" && "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
          tag === "UGC" && "bg-lime-500/10 text-lime-600 dark:text-lime-400 border-lime-500/20",
          tag === "Beauty" && "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
          tag === "Food & Travel" && "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
          tag === "Review" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
        )}>
          {tag}
        </span>
      ))}
    </div>

    <div className="grid grid-cols-3 gap-4 mb-4 border-y border-black/5 dark:border-white/5 py-2">
      <div className="text-center">
        <div className="text-xs font-bold text-foreground">{followers}</div>
        <div className="text-[8px] uppercase tracking-tighter text-muted-foreground/60">Followers</div>
      </div>
      <div className="text-center">
        <div className="text-xs font-bold text-primary">{engRate}</div>
        <div className="text-[8px] uppercase tracking-tighter text-muted-foreground/60">Eng. Rate</div>
      </div>
      <div className="text-center">
        <div className="text-xs font-bold text-foreground">{price}</div>
        <div className="text-[8px] uppercase tracking-tighter text-muted-foreground/60">Per Post</div>
      </div>
    </div>

    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
        <div className="h-1 w-1 rounded-full bg-primary animate-pulse" />
        <span className="text-[9px] font-bold uppercase tracking-widest">Open for Work</span>
      </div>
    </div>
  </motion.div>
));

CreatorCard.displayName = "CreatorCard";

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 -mr-40 -mt-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-20 h-96 w-96 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-center lg:text-left relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="outline" className="rounded-full border-primary/30 bg-primary/10 px-4 py-1.5 text-[10px] font-bold text-primary backdrop-blur-md uppercase tracking-[0.15em] shadow-xl shadow-primary/5">
                ✦ Now live — 12,000+ verified creators
              </Badge>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-1"
            >
              <h1 className="text-6xl sm:text-7xl lg:text-[90px] font-black font-outfit leading-[0.85] tracking-tighter uppercase whitespace-normal break-words">
                <span className="text-foreground">Where Brands</span> <br />
                <span className="text-primary block mt-2">Find Creators</span>
                <span className="text-muted-foreground/30 block mt-2">That Convert</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-xl text-md sm:text-lg text-muted-foreground/80 leading-relaxed mx-auto lg:mx-0 font-medium"
            >
              The all-in-one platform for UGC creators and influencers to showcase their work, and for brands to discover, hire, and collaborate — in one seamless flow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-row gap-3 justify-center lg:justify-start pt-4"
            >
              <Link href="/register?role=creator_influencer">
                <Button size="lg" className="h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#FF4D00] to-[#FF8A00] px-5 sm:px-8 text-xs sm:text-base font-bold shadow-2xl shadow-orange-500/30 transition-all hover:scale-105 hover:brightness-110 active:scale-95 text-white border-0 gap-2">
                  <Sparkles className="h-4 w-4" />
                  Creator & Influencer
                </Button>
              </Link>
              <Link href="/register?role=brand">
                <Button size="lg" variant="outline" className="h-12 sm:h-14 rounded-xl sm:rounded-2xl border-white/10 bg-white/[0.03] hover:bg-white/[0.07] px-5 sm:px-8 text-xs sm:text-base font-bold transition-all hover:scale-105 active:scale-95 gap-2 group">
                  <span className="grayscale group-hover:grayscale-0 transition-all text-base">🏢</span>
                  For Brands
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 lg:pt-16 border-t border-white/5"
            >
              <StatItem num="12K+" label="Active Creators" />
              <StatItem num="3.2K" label="Brands Onboarded" />
              <StatItem num="48K" label="Campaigns Done" />
              <StatItem num="4.9★" label="Average Rating" />
            </motion.div>
          </div>

          {/* Right Floating Cards */}
          <div className="lg:col-span-5 relative hidden lg:flex flex-col items-center justify-center h-full -mt-12 space-y-4">
            {/* Background Glow for Cards */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[400px] bg-primary/5 blur-[140px] rounded-full animate-pulse pointer-events-none" />

            <CreatorCard
              name="Aanya Sharma"
              handle="@aanya.creates"
              avatar="🎬"
              tags={["Lifestyle", "UGC", "Beauty"]}
              followers="2.4M"
              engRate="8.3%"
              price="₹35K"
              delay={0.5}
              className="rotate-2 self-start ml-4"
            />

            <CreatorCard
              name="Rohan Mehta"
              handle="@rohanfood"
              avatar="🍕"
              tags={["Food & Travel", "Review"]}
              followers="890K"
              engRate="11.2%"
              price="₹18K"
              delay={0.75}
              className="-rotate-3 self-end mr-4"
            />

            {/* Floating Icons Decor */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-10 h-10 w-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-primary"
            >
              <Heart className="h-5 w-5 fill-current" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-35 left-0 h-12 w-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-accent shadow-2xl"
            >
              <Star className="h-6 w-6 fill-current" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
