"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Sparkles, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Calendar, 
  ArrowRight,
  MoreVertical,
  Activity
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Mock Data
const metrics = [
  { label: "Active Campaigns", value: "4", change: "+1", icon: Activity, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Total Spend", value: "$12,450", change: "+15%", icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Creators Hired", value: "18", change: "+3", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
  { label: "Avg. Engagement", value: "6.8%", change: "+0.5%", icon: TrendingUp, color: "text-orange-500", bg: "bg-orange-500/10" },
];

const campaigns = [
  {
    id: "CAMP-001",
    name: "Summer Glow Collection Launch",
    status: "active",
    budget: "$8,500",
    spent: "$5,200",
    progress: 60,
    startDate: "Jun 01, 2026",
    endDate: "Jul 15, 2026",
    creatorsTarget: 10,
    creatorsHired: 6,
    creators: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    ]
  },
  {
    id: "CAMP-002",
    name: "Holiday Gift Guide Influencers",
    status: "draft",
    budget: "$15,000",
    spent: "$0",
    progress: 0,
    startDate: "Nov 15, 2026",
    endDate: "Dec 25, 2026",
    creatorsTarget: 20,
    creatorsHired: 0,
    creators: []
  },
  {
    id: "CAMP-003",
    name: "Spring Renewal Skincare",
    status: "completed",
    budget: "$5,000",
    spent: "$5,000",
    progress: 100,
    startDate: "Mar 01, 2026",
    endDate: "Apr 30, 2026",
    creatorsTarget: 5,
    creatorsHired: 5,
    creators: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
    ]
  },
  {
    id: "CAMP-004",
    name: "Urban Streetwear Collab",
    status: "active",
    budget: "$10,000",
    spent: "$2,500",
    progress: 25,
    startDate: "May 10, 2026",
    endDate: "Jun 30, 2026",
    creatorsTarget: 8,
    creatorsHired: 2,
    creators: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
    ]
  }
];

const statusConfig = {
  active: { label: "Active", color: "bg-green-500/10 text-green-500 border-green-500/20" },
  draft: { label: "Draft", color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
  completed: { label: "Completed", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
};

export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredCampaigns = campaigns.filter(
    camp => activeTab === "all" || camp.status === activeTab
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground mt-1">Manage, track, and scale your influencer marketing campaigns.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-black font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all">
          <Plus className="mr-2 h-4 w-4" /> Create Campaign
        </Button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-2xl shadow-inner-light", metric.bg, metric.color)}>
                  <metric.icon className="h-6 w-6" />
                </div>
                <Badge variant="secondary" className="bg-white/5 border-none">
                  {metric.change}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">{metric.label}</p>
                <h3 className="text-3xl font-bold font-outfit">{metric.value}</h3>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Campaigns List */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Tabs defaultValue="all" className="w-full sm:w-auto" onValueChange={setActiveTab}>
            <TabsList className="bg-secondary/10 p-1 glass-card border-white/10 h-14 rounded-2xl w-full sm:w-auto overflow-x-auto flex-nowrap hide-scrollbar">
              <TabsTrigger value="all" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">All Campaigns</TabsTrigger>
              <TabsTrigger value="active" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">Active</TabsTrigger>
              <TabsTrigger value="draft" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">Drafts</TabsTrigger>
              <TabsTrigger value="completed" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">Completed</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCampaigns.map((camp, idx) => (
              <motion.div
                key={camp.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
              >
                <GlassCard className="p-6 group hover:border-primary/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className={cn("uppercase text-[10px] tracking-wider py-0.5 px-2.5 font-bold", statusConfig[camp.status as keyof typeof statusConfig].color)}>
                          {statusConfig[camp.status as keyof typeof statusConfig].label}
                        </Badge>
                        <span className="text-xs text-muted-foreground font-medium">{camp.id}</span>
                      </div>
                      <h3 className="text-xl font-bold font-outfit line-clamp-1">{camp.name}</h3>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg self-end sm:self-start opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider flex items-center"><DollarSign className="h-3 w-3 mr-1" /> Budget</p>
                      <p className="font-outfit font-bold">{camp.spent} / <span className="text-muted-foreground">{camp.budget}</span></p>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-2">
                        <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${camp.progress}%` }} />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider flex items-center"><Calendar className="h-3 w-3 mr-1" /> Timeline</p>
                      <p className="font-outfit font-medium text-sm">{camp.startDate}</p>
                      <p className="text-xs text-muted-foreground mt-1">to {camp.endDate}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {camp.creators.map((img, index) => (
                          <div key={index} className="h-8 w-8 rounded-full border-2 border-background overflow-hidden relative">
                            <Image src={img} alt="Creator" fill className="object-cover" />
                          </div>
                        ))}
                        {camp.creatorsTarget > camp.creators.length && (
                          <div className="h-8 w-8 rounded-full border-2 border-background bg-secondary/80 flex items-center justify-center relative">
                            <span className="text-[10px] font-bold text-muted-foreground">+{camp.creatorsTarget - camp.creators.length}</span>
                          </div>
                        )}
                      </div>
                      <p className="text-xs font-medium text-muted-foreground">
                        <span className="text-white">{camp.creatorsHired}</span> of {camp.creatorsTarget} Creators
                      </p>
                    </div>

                    <Button variant="outline" className="w-full sm:w-auto glass-card border-white/10 hover:bg-white/5 transition-colors rounded-xl font-medium">
                      Manage <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
