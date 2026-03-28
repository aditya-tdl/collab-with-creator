"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  TrendingUp,
  Users,
  Briefcase,
  ArrowRight,
  Filter,
  Zap,
  Star,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Follower Reach",
    value: "2.4M",
    change: "+12.5%",
    icon: Users,
    color: "text-blue-500",
  },
  {
    label: "Avg. Engagement",
    value: "8.3%",
    change: "+1.2%",
    icon: TrendingUp,
    color: "text-green-500",
  },
  {
    label: "Active Collabs",
    value: "8",
    change: "3 New",
    icon: Zap,
    color: "text-yellow-500",
  },
  {
    label: "Total Earnings",
    value: "₹2.8L",
    change: "+₹45K",
    icon: BarChart3,
    color: "text-purple-500",
  },
];

const collaborations = [
  {
    brand: "Luxe Beauty",
    campaign: "Summer Glow 2026",
    status: "In Progress",
    deadline: "Mar 25, 2026",
    type: "Reels + Story",
    priority: "High",
  },
  {
    brand: "TechGear Pro",
    campaign: "Vantage X Launch",
    status: "Reviewing",
    deadline: "Mar 28, 2026",
    type: "Product Review",
    priority: "Medium",
  },
  {
    brand: "FitFuel",
    campaign: "New Year Better You",
    status: "Completed",
    deadline: "Mar 15, 2026",
    type: "3 Reels Pack",
    priority: "Normal",
  },
];

export default function InfluencerDashboard() {
  return (
    <div className="space-y-8 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col justify-between space-y-4 sm:flex-row sm:items-center sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Influencer Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track your performance and manage your brand collaborations.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="glass-card border-white/10">
            <Globe className="mr-2 h-4 w-4" /> Media Kit
          </Button>
          <Button className="bg-gradient-to-r from-[#D4FF00] to-[#A3CC00] text-background hover:brightness-110 font-bold border-0">
            <TrendingUp className="mr-2 h-4 w-4" /> View Analytics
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
        {/* Active Collaborations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-outfit">Active Collaborations</h2>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-4">
            {collaborations.map((collab, i) => (
              <GlassCard key={i} className="p-5 group hover:border-primary/30 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary border border-primary/20">
                      {collab.brand.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg leading-tight">{collab.brand}</h4>
                      <p className="text-sm text-muted-foreground">{collab.campaign}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 sm:text-right">
                    <div className="hidden sm:block">
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Deadline</p>
                      <p className="text-sm font-medium">{collab.deadline}</p>
                    </div>
                    <Badge className={cn(
                      "border-none",
                      collab.status === "In Progress" && "bg-blue-500/10 text-blue-500",
                      collab.status === "Reviewing" && "bg-yellow-500/10 text-yellow-500",
                      collab.status === "Completed" && "bg-green-500/10 text-green-500"
                    )}>
                      {collab.status}
                    </Badge>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Audience Breakdown & Quick Tips */}
        <div className="space-y-8">
          <GlassCard className="bg-primary/5 border-primary/20">
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-lg font-bold font-outfit">Reach Insights</h3>
               <Star className="h-4 w-4 text-primary fill-current" />
            </div>
            <div className="space-y-6">
              {[
                { label: "India", value: "65%", sub: "Primary Audience" },
                { label: "United States", value: "15%", sub: "High Engagement" },
                { label: "United Kingdom", value: "8%", sub: "" },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{item.label}</span>
                    <span className="text-primary">{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-background/50 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: item.value }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-bold font-outfit mb-4">Optimization Tips</h3>
            <div className="space-y-4">
               <div className="p-3 rounded-xl bg-secondary/30 border border-white/5 text-xs leading-relaxed">
                 <p className="font-bold text-primary mb-1">💡 Pro Tip</p>
                 Post between 6 PM - 9 PM IST for 20% higher engagement on Reels.
               </div>
               <div className="p-3 rounded-xl bg-secondary/30 border border-white/5 text-xs leading-relaxed">
                 <p className="font-bold text-accent mb-1">📈 Trending</p>
                 "Behind the scenes" content is currently reaching 3x more non-followers.
               </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
