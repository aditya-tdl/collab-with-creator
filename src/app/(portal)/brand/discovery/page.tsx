"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  CheckCircle2,
  Star,
  ChevronDown,
  LayoutGrid,
  List,
} from "lucide-react";
import Image from "next/image";

const categories = ["Beauty", "Tech", "Fashion", "Health", "Home", "Gaming"];
const platforms = ["Instagram", "TikTok", "YouTube", "Twitter"];

const creators = [
  {
    id: 1,
    name: "Jessica Chen",
    niche: "Beauty & Lifestyle",
    rating: 4.9,
    reviews: 124,
    price: "$150",
    platform: "Instagram",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    verified: true,
  },
  {
    id: 2,
    name: "Alex Rivera",
    niche: "Tech & Gadgets",
    rating: 4.8,
    reviews: 86,
    price: "$250",
    platform: "TikTok",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    verified: true,
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    niche: "Fitness & Wellness",
    rating: 5.0,
    reviews: 210,
    price: "$200",
    platform: "Instagram",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    verified: false,
  },
  {
    id: 4,
    name: "Marcus Low",
    niche: "Gaming & eSports",
    rating: 4.7,
    reviews: 54,
    price: "$300",
    platform: "YouTube",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    verified: true,
  },
  {
    id: 5,
    name: "Emma Watson",
    niche: "Sustainable Fashion",
    rating: 4.9,
    reviews: 98,
    price: "$180",
    platform: "TikTok",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    verified: true,
  },
  {
    id: 6,
    name: "David Kim",
    niche: "Home Decor",
    rating: 4.6,
    reviews: 42,
    price: "$220",
    platform: "Instagram",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    verified: false,
  },
];

export default function CreatorDiscovery() {
  return (
    <div className="space-y-8 animate-fade-up">
      {/* Search & Header */}
      <div className="flex flex-col space-y-6 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Discover Creators</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Browse through our curated list of top UGC creators and influencers.
          </p>
        </div>
        <div className="flex w-full max-w-md items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, niche, or platform..."
              className="h-11 rounded-xl bg-secondary/10 border-white/10 pl-10 focus:ring-primary/40 focus:border-primary/40"
            />
          </div>
          <Button size="icon" variant="outline" className="h-11 w-11 glass-card border-white/10">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Mobile Filters Trigger (Visible on mobile only) */}
        <div className="lg:hidden">
          <Button variant="outline" className="w-full glass-card border-white/10 flex items-center justify-between">
            <span>Filters & Categories</span>
            <ChevronDown className="h-4 w-4 ml-2" />
          </Button>
        </div>

        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block space-y-6">
          <GlassCard className="p-6">
            <h3 className="text-sm font-bold font-outfit uppercase tracking-wider mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center group cursor-pointer">
                  <div className="h-4 w-4 rounded border border-white/20 mr-3 transition-colors group-hover:border-primary" />
                  <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">{category}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-sm font-bold font-outfit uppercase tracking-wider mb-4">Platform</h3>
            <div className="space-y-2">
              {platforms.map((platform) => (
                <div key={platform} className="flex items-center group cursor-pointer">
                  <div className="h-4 w-4 rounded border border-white/20 mr-3 transition-colors group-hover:border-primary" />
                  <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">{platform}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-sm font-bold font-outfit uppercase tracking-wider mb-4">Price Range</h3>
            <div className="space-y-4">
              <div className="h-1.5 w-full bg-secondary rounded-full relative">
                <div className="absolute inset-0 bg-primary rounded-full" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white shadow-lg border-2 border-primary" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white shadow-lg border-2 border-primary" />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground font-medium">
                <span>$0</span>
                <span>$1000+</span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Creator Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground font-medium">Showing <span className="text-foreground">{creators.length}</span> creators</p>
            <div className="flex space-x-2">
              <Button size="icon" variant="ghost" className="h-9 w-9 text-primary bg-primary/10">
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-9 w-9">
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {creators.map((creator) => (
              <GlassCard key={creator.id} className="p-0 overflow-hidden group hover:border-primary/50 transition-all cursor-pointer">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image
                    src={creator.image}
                    alt={creator.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 flex space-x-2">
                    <Badge className="bg-white/20 backdrop-blur-md text-white border-none text-[10px] font-bold">
                      {creator.platform}
                    </Badge>
                  </div>
                  {creator.verified && (
                    <div className="absolute bottom-3 right-3 h-6 w-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <CheckCircle2 className="h-3.5 w-3.5 text-white fill-primary" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-sm h-11">
                      Quick Order
                    </Button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{creator.name}</h3>
                    <div className="flex items-center text-xs font-bold text-yellow-500">
                      <Star className="h-3.5 w-3.5 fill-yellow-500 mr-1" /> {creator.rating}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">{creator.niche}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Starting at</span>
                      <span className="text-lg font-bold text-primary leading-tight">{creator.price}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 text-xs font-bold hover:bg-primary/10 hover:text-primary">
                      View Profile
                    </Button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="flex justify-center pt-8">
            <Button variant="outline" className="glass-card border-white/10 px-10 h-12">
              Load More Creators
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
