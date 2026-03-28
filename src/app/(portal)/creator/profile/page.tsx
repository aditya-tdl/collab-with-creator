"use client";

import Image from "next/image";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Instagram,
  Youtube,
  Twitter,
  Globe,
  MapPin,
  Star,
  CheckCircle2,
  PlayCircle,
  Plus,
  Edit2,
} from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "Eco-Friendly Skincare Demo",
    type: "photo",
    category: "Beauty",
    image: "/portfolio/ugc1.png",
  },
  {
    id: 2,
    title: "Wireless Earbuds Unboxing",
    type: "video",
    category: "Tech",
    image: "/portfolio/ugc2.png",
  },
  {
    id: 3,
    title: "Spring Streetwear Lookbook",
    type: "photo",
    category: "Fashion",
    image: "/portfolio/ugc3.png",
  },
];

const packages = [
  {
    name: "Starter UGC Video",
    price: "$150",
    features: ["15-30 sec video", "1 Revision", "7 Day Delivery", "Raw files included"],
  },
  {
    name: "Premium Content Bundle",
    price: "$450",
    features: ["3 high-quality videos", "Unlimited Revisions", "3 Day Delivery", "Commercial rights"],
    popular: true,
  },
  {
    name: "Social Media Growth",
    price: "$800",
    features: ["5 videos + 5 photos", "Scripting included", "14 Day Delivery", "2 Platform optimization"],
  },
];

export default function CreatorProfile() {
  return (
    <div className="space-y-10 animate-fade-up">
      {/* Profile Header */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="h-48 w-full bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20" />
        <div className="px-8 pb-8 -mt-16 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between space-y-6 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-6">
              <div className="h-32 w-32 rounded-3xl border-4 border-background bg-background overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
                  alt="Profile"
                  width={128}
                  height={128}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <h1 className="text-3xl font-bold font-outfit">Jessica Chen</h1>
                  <CheckCircle2 className="h-6 w-6 text-primary fill-primary/10" />
                </div>
                <p className="text-muted-foreground font-medium">UGC Creator & Lifestyle Influencer</p>
                <div className="flex items-center justify-center md:justify-start space-x-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <MapPin className="mr-1 h-3.5 w-3.5" /> Los Angeles, CA
                  </span>
                  <span className="flex items-center">
                    <Star className="mr-1 h-3.5 w-3.5 text-yellow-500 fill-yellow-500" /> 4.9 (124 reviews)
                  </span>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" size="sm" className="glass-card border-white/10">
                <Edit2 className="mr-2 h-4 w-4" /> Edit Profile
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                <Plus className="mr-2 h-4 w-4" /> Post Campaign
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/5">
            {[
              { label: "Followers", value: "85K", icon: Instagram },
              { label: "Avg View Time", value: "24s", icon: PlayCircle },
              { label: "Completed Projects", value: "142", icon: Globe },
              { label: "Engagement", value: "4.2%", icon: TrendingUp },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
                <p className="text-xl font-bold font-outfit mt-0.5">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Left Column: Bio & Socials */}
        <div className="space-y-8">
          <GlassCard>
            <h3 className="text-lg font-bold font-outfit mb-4">About Me</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Hey there! I'm Jessica, a passionate UGC creator with over 4 years of experience in the beauty and tech niche. I specialize in creating authentic, high-converting video content that feels like a recommendation from a friend.
            </p>
            <div className="flex space-x-3 mt-6">
              {[Instagram, Youtube, Twitter, Globe].map((Icon, i) => (
                <Button key={i} variant="ghost" size="icon" className="h-9 w-9 rounded-full bg-secondary/50 hover:bg-primary/20">
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-bold font-outfit mb-4">Service Packages</h3>
            <div className="space-y-4">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={cn(
                    "rounded-xl p-4 border border-white/5 transition-all hover:border-primary/50 cursor-pointer",
                    pkg.popular ? "bg-primary/5 ring-1 ring-primary/20" : "bg-secondary/10"
                  )}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm">{pkg.name}</h4>
                    <span className="text-primary font-bold">{pkg.price}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {pkg.features.map((f) => (
                      <li key={f} className="text-[10px] text-muted-foreground flex items-center">
                        <CheckCircle2 className="h-2.5 w-2.5 mr-1.5 text-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Portfolio */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-outfit">Portfolio</h2>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm">Most Recent</Button>
              <Button variant="outline" size="sm" className="glass-card border-white/10">
                <Plus className="mr-2 h-4 w-4" /> Upload
              </Button>
            </div>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="bg-secondary/10 p-1 glass-card border-white/10 h-11">
              <TabsTrigger value="all" className="rounded-lg h-9 px-6 data-[state=active]:bg-primary data-[state=active]:text-black">All Work</TabsTrigger>
              <TabsTrigger value="video" className="rounded-lg h-9 px-6 data-[state=active]:bg-primary data-[state=active]:text-black">Videos</TabsTrigger>
              <TabsTrigger value="photo" className="rounded-lg h-9 px-6 data-[state=active]:bg-primary data-[state=active]:text-black">Photos</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-6">
              <div className="grid gap-6 sm:grid-cols-2">
                {portfolioItems.map((item) => (
                  <GlassCard key={item.id} className="p-0 overflow-hidden group">
                    <div className="aspect-[4/5] relative">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <div>
                          <Badge className="bg-primary hover:bg-primary mb-2">{item.category}</Badge>
                          <h4 className="text-white font-bold">{item.title}</h4>
                        </div>
                      </div>
                      {item.type === "video" && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <PlayCircle className="h-8 w-8 text-white fill-white" />
                        </div>
                      )}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

// Importing TrendingUp specifically for stats
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
