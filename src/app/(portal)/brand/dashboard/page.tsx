"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Search,
  Plus,
  ArrowRight,
  Filter,
  Users,
  Film,
  Zap,
} from "lucide-react";
import Image from "next/image";

const stats = [
  {
    label: "Total Spend",
    value: "$42,800",
    change: "+15.2%",
    icon: BarChart3,
    color: "text-blue-500",
  },
  {
    label: "Active Campaigns",
    value: "12",
    change: "2 New",
    icon: Zap,
    color: "text-yellow-500",
  },
  {
    label: "Creators Hired",
    value: "48",
    change: "+8",
    icon: Users,
    color: "text-purple-500",
  },
  {
    label: "Content Delivered",
    value: "156",
    change: "+24",
    icon: Film,
    color: "text-green-500",
  },
];

const recommendedCreators = [
  {
    name: "Alex Rivera",
    niche: "Tech & Gadgets",
    rating: 4.9,
    price: "From $250",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  },
  {
    name: "Sarah Jenkins",
    niche: "Beauty & Skincare",
    rating: 5.0,
    price: "From $300",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
  },
  {
    name: "Marcus Low",
    niche: "Fitness & Health",
    rating: 4.8,
    price: "From $200",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
  },
];

export default function BrandDashboard() {
  return (
    <div className="space-y-8 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col justify-between space-y-4 sm:flex-row sm:items-center sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Brand Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your campaigns and discover new talent for your brand.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="glass-card border-white/10">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
          <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            <Plus className="mr-2 h-4 w-4" /> Create Campaign
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <GlassCard key={stat.label} className="p-5">
            <div className="flex items-center justify-between">
              <div className={cn("rounded-xl bg-background/50 p-2.5", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-none">
                {stat.change}
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <h3 className="text-2xl font-bold font-outfit mt-1">{stat.value}</h3>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recommended Creators */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-outfit">Recommended Creators</h2>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              Explore All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {recommendedCreators.map((creator, index) => (
              <GlassCard key={creator.name} className="p-4 group cursor-pointer hover:border-primary/50 transition-all">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden mb-4">
                  <Image
                    src={creator.image}
                    alt={creator.name}
                    fill
                    priority={index === 0}
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-secondary/20 backdrop-blur-md text-white border-none">
                      ★ {creator.rating}
                    </Badge>
                  </div>
                </div>
                <h3 className="font-bold font-outfit text-lg group-hover:text-primary transition-colors">{creator.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{creator.niche}</p>
                <div className="flex items-center justify-between mt-autp">
                  <span className="text-sm font-bold text-primary">{creator.price}</span>
                  <Button size="sm" variant="ghost" className="h-8 px-3 text-xs bg-primary/5 hover:bg-primary/20 text-primary">
                    View Profile
                  </Button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Quick Search & Recent Activity */}
        <div className="space-y-8">
          <GlassCard className="bg-primary/5 border-primary/20">
            <h3 className="text-lg font-bold font-outfit mb-4">Find Creators Fast</h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Use our AI-powered discovery tool to find the perfect match for your campaign niche.
            </p>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search niche..."
                className="w-full h-10 rounded-xl bg-background/50 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 border border-white/5"
              />
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90">
              Try Super Search
            </Button>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-bold font-outfit mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start space-x-3 group cursor-pointer">
                  <div className="mt-0.5 rounded-lg bg-secondary/50 p-1.5 group-hover:bg-primary/10 transition-colors">
                    <activity.icon className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs font-medium group-hover:text-primary transition-colors">{activity.text}</p>
                    <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

const recentActivity = [
  { text: "Video delivered by Sarah J.", time: "1h ago", icon: Zap },
  { text: "New proposal from Alex R.", time: "3h ago", icon: Users },
  { text: "Campaign 'Summer Glow' approved", time: "5h ago", icon: Zap },
];

import { cn } from "@/lib/utils";
