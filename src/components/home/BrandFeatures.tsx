"use client";

import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function BrandFeatures() {
  return (
    <section className="py-20 md:py-32 bg-background overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          {/* Left Side: Mockup Grid */}
          <div className="flex-1 w-full lg:w-auto relative group">
            {/* Background Images Collage */}
            <div className="grid grid-cols-3 grid-rows-2 gap-2 relative z-0 h-[300px] md:h-[400px] w-full max-w-lg lg:max-w-none mx-auto ml-auto lg:ml-8 rounded-2xl overflow-hidden bg-secondary/20">
              <div className="col-span-2 row-span-2 relative w-full h-full">
                <Image
                  src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop"
                  alt="Clothing Rack"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-background/20 to-transparent" />
              </div>
              <div className="relative w-full h-full">
                <Image
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop"
                  alt="Fashion 1"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-full">
                <Image
                  src="https://images.unsplash.com/photo-1529139574466-a303027c028b?q=80&w=400&auto=format&fit=crop"
                  alt="Fashion 2"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Overlapping Cards */}
            <div className="absolute -left-4 md:-left-12 top-16 md:top-24 z-20 w-[95%] sm:w-[420px] flex flex-col gap-4">
              {/* Card 1 */}
              <div className="bg-card p-3 sm:p-5 rounded-xl shadow-2xl shadow-black/10 dark:shadow-black/40 border border-border/60 flex items-stretch gap-3 sm:gap-4 transform transition-all duration-300 hover:-translate-y-1">
                <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-lg overflow-hidden shrink-0 shadow-md">
                  <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop" alt="Influencer" fill className="object-cover" />
                </div>
                <div className="flex flex-col justify-center flex-1 space-y-2 py-1">
                  <div className="font-bold text-foreground text-sm sm:text-base">$55</div>
                  <div className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">Fashion & Beauty Content</div>
                  <div className="w-full h-1.5 sm:h-2 bg-secondary rounded mt-2"></div>
                  <div className="w-4/5 h-1.5 sm:h-2 bg-secondary rounded"></div>
                  <div className="w-2/3 h-1.5 sm:h-2 bg-secondary rounded"></div>
                </div>
                <div className="flex flex-col justify-between gap-1.5 shrink-0 w-[80px] sm:w-[100px]">
                  <button className="text-[9px] sm:text-[10px] font-bold bg-foreground text-background py-1.5 sm:py-2 rounded-md hover:bg-foreground/90 transition-colors">View Profile</button>
                  <button className="text-[9px] sm:text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-400 py-1.5 sm:py-2 rounded-md hover:bg-emerald-200 dark:hover:bg-emerald-900/60 transition-colors">Accept</button>
                  <button className="text-[9px] sm:text-[10px] font-bold bg-rose-100/80 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400 py-1.5 sm:py-2 rounded-md hover:bg-rose-200 dark:hover:bg-rose-900/50 transition-colors">Decline</button>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-card p-3 sm:p-5 rounded-xl shadow-2xl shadow-black/10 dark:shadow-black/40 border border-border/60 flex items-stretch gap-3 sm:gap-4 transform transition-all duration-300 hover:-translate-y-1 ml-4 sm:ml-8">
                <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-lg overflow-hidden shrink-0 shadow-md">
                  <Image src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&auto=format&fit=crop" alt="Influencer" fill className="object-cover" />
                </div>
                <div className="flex flex-col justify-center flex-1 space-y-2 py-1">
                  <div className="font-bold text-foreground text-sm sm:text-base">$150</div>
                  <div className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">Lifestyle Content Creator</div>
                  <div className="w-full h-1.5 sm:h-2 bg-secondary rounded mt-2"></div>
                  <div className="w-[85%] h-1.5 sm:h-2 bg-secondary rounded"></div>
                  <div className="w-3/4 h-1.5 sm:h-2 bg-secondary rounded"></div>
                </div>
                <div className="flex flex-col justify-between gap-1.5 shrink-0 w-[80px] sm:w-[100px]">
                  <button className="text-[9px] sm:text-[10px] font-bold bg-foreground text-background py-1.5 sm:py-2 rounded-md hover:bg-foreground/90 transition-colors">View Profile</button>
                  <button className="text-[9px] sm:text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-400 py-1.5 sm:py-2 rounded-md hover:bg-emerald-200 dark:hover:bg-emerald-900/60 transition-colors">Accept</button>
                  <button className="text-[9px] sm:text-[10px] font-bold bg-rose-100/80 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400 py-1.5 sm:py-2 rounded-md hover:bg-rose-200 dark:hover:bg-rose-900/50 transition-colors">Decline</button>
                </div>
              </div>
            </div>

            {/* Small brand card float */}
            <div className="hidden sm:flex absolute right-4 md:-right-8 bottom-4 md:-bottom-8 z-20 bg-card p-4 rounded-xl shadow-xl shadow-black/10 dark:shadow-black/50 border border-border/60 items-center justify-center flex-col gap-2 w-36 transform transition-all hover:scale-105">
              <div className="w-12 h-12 rounded-full bg-zinc-900 text-white flex items-center justify-center font-bold font-serif text-2xl shadow-inner">O</div>
              <div className="text-xs font-bold text-foreground">Oak Fashion</div>
              <div className="w-full h-1 bg-secondary rounded mt-1"></div>
              <div className="w-2/3 h-1 bg-secondary rounded"></div>
              <div className="w-4/5 h-1 bg-secondary rounded"></div>
            </div>

            {/* Decorative glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none -z-20" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[80%] h-[80%] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none -z-20" />
          </div>

          {/* Right Side: Text & Features */}
          <div className="flex-1 space-y-10 pl-0 lg:pl-16 mt-32 md:mt-0">
            <div>
              <Badge variant="secondary" className="bg-yellow-400 text-black hover:bg-yellow-500 border-none px-5 py-1.5 text-sm font-semibold rounded-full mb-8 shadow-sm">
                Campaigns
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-outfit text-foreground leading-[1.15] tracking-tight mb-8">
                Post Campaigns and Have 550,000+ Influencers Come to You
              </h2>
            </div>

            <div className="space-y-10">
              <div className="group">
                <h3 className="text-xl font-bold font-outfit text-foreground mb-3 group-hover:text-yellow-400 transition-colors">Set Targeting</h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Specify demographics including niche, location and following size of the influencers you want to target.
                </p>
              </div>

              <div className="group">
                <h3 className="text-xl font-bold font-outfit text-foreground mb-3 group-hover:text-yellow-400 transition-colors">Post Campaign</h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Centralize your images, requirements, and more in a campaign brief sent to 550,000 influencers.
                </p>
              </div>

              <div className="group">
                <h3 className="text-xl font-bold font-outfit text-foreground mb-3 group-hover:text-yellow-400 transition-colors">Influencers Apply</h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Targeted influencers submit their pricing, and you choose who to collaborate with.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
