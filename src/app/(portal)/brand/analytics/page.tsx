"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MousePointerClick,
  Download,
  Eye,
  ArrowUpRight,
  Instagram,
  Youtube,
  Twitter
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const metrics = [
  { label: "Total Impressions", value: "2.4M", change: "+18.2%", icon: Eye, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Avg Engagement", value: "5.8%", change: "+1.2%", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Link Clicks", value: "142.5K", change: "+24.5%", icon: MousePointerClick, color: "text-purple-500", bg: "bg-purple-500/10" },
  { label: "Conversion Value", value: "$84,250", change: "+32.1%", icon: BarChart3, color: "text-orange-500", bg: "bg-orange-500/10" },
];

const topCreators = [
  {
    id: 1,
    name: "Jessica Chen",
    handle: "@jessicachen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    impressions: "450K",
    engagement: "6.2%",
    roi: "3.2x",
    platform: Instagram,
    platformColor: "text-pink-500"
  },
  {
    id: 2,
    name: "Marcus Johnson",
    handle: "@marcusj_tech",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    impressions: "380K",
    engagement: "5.8%",
    roi: "2.8x",
    platform: Youtube,
    platformColor: "text-red-500"
  },
  {
    id: 3,
    name: "Sarah Miller",
    handle: "@sarah.style",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    impressions: "290K",
    engagement: "7.1%",
    roi: "4.1x",
    platform: Instagram,
    platformColor: "text-pink-500"
  },
  {
    id: 4,
    name: "David Smith",
    handle: "@davidsmith",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    impressions: "185K",
    engagement: "4.5%",
    roi: "1.9x",
    platform: Twitter,
    platformColor: "text-blue-400"
  }
];

const platformStats = [
  { name: "Instagram", value: 65, color: "bg-pink-500", icon: Instagram },
  { name: "TikTok", value: 25, color: "bg-cyan-500", icon: Users },
  { name: "YouTube", value: 10, color: "bg-red-500", icon: Youtube },
];

export default function BrandAnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Analytics</h1>
          <p className="text-muted-foreground mt-1">Measure campaign performance and influencer ROI in real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="glass-card border-white/10 rounded-xl h-11 px-5 transition-colors hover:bg-white/10 font-medium">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
          <select className="bg-primary hover:bg-primary/90 text-black font-bold h-11 px-4 rounded-xl shadow-lg shadow-primary/20 transition-all outline-none cursor-pointer appearance-none">
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>This Year</option>
            <option>All Time</option>
          </select>
        </div>
      </div>

      {/* High-Level Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="p-6 hover:bg-white/[0.02] transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-2xl shadow-inner-light", metric.bg, metric.color)}>
                  <metric.icon className="h-6 w-6" />
                </div>
                <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-none font-bold py-1 px-2 rounded-lg">
                  <ArrowUpRight className="h-3 w-3 mr-1 inline" /> {metric.change}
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

      {/* Main Charts & Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Big Chart */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-0 border-white/10 overflow-hidden flex flex-col h-full">
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/20">
              <h3 className="text-xl font-bold font-outfit">Audience Reach & Impressions</h3>
            </div>
            <div className="p-8 flex-1 flex flex-col items-center justify-center relative min-h-[350px] group">
              {/* Visual mockup of a graph area */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent bottom-0 h-2/3 opacity-30 pointer-events-none" />
              
              {/* Grid lines */}
              <div className="absolute inset-x-0 inset-y-8 w-full h-[calc(100%-4rem)] flex flex-col justify-between px-8 pointer-events-none">
                {[1,2,3,4,5,6].map(i => <div key={i} className="w-full h-px bg-white/5" />)}
              </div>

              <div className="relative z-10 flex flex-col items-center text-center opacity-70 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/5 shadow-2xl">
                <div className="p-4 rounded-full bg-primary/20 mb-4 shadow-inner-light text-primary">
                  <BarChart3 className="h-8 w-8" />
                </div>
                <p className="font-outfit font-bold text-lg">Interactive Chart Area</p>
                <p className="text-sm text-muted-foreground mt-1 max-w-xs">Integrate Recharts or Chart.js for beautiful spline areas and bar charts.</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Platform Breakdown & Demographics */}
        <div className="space-y-8">
          <GlassCard className="p-6">
            <h3 className="text-xl font-bold font-outfit mb-6">Traffic by Platform</h3>
            <div className="space-y-6">
              {platformStats.map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 font-medium">
                      <stat.icon className={cn("h-4 w-4", stat.name === "Instagram" ? "text-pink-500" : stat.name === "YouTube" ? "text-red-500" : "text-blue-400")} />
                      {stat.name}
                    </div>
                    <span className="font-bold">{stat.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full transition-all duration-1000", stat.color)} style={{ width: `${stat.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6 bg-secondary/10 border-primary/20 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <h4 className="font-bold mb-2">ROI Benchmark</h4>
            <div className="text-4xl font-outfit font-bold text-primary my-2">2.8x</div>
            <p className="text-sm text-muted-foreground">Your campaigns perform <span className="text-white font-medium">15% better</span> than the industry average.</p>
          </GlassCard>
        </div>
      </div>

      {/* Top Creators Table */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-outfit">Top Performing Creators</h3>
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 font-bold transition-colors">
            View All Performance
          </Button>
        </div>

        <GlassCard className="p-0 overflow-hidden border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-muted-foreground bg-black/40 border-b border-white/10">
                <tr>
                  <th className="px-6 py-5 font-bold tracking-wider">Creator</th>
                  <th className="px-6 py-5 font-bold tracking-wider">Platform</th>
                  <th className="px-6 py-5 font-bold tracking-wider text-right">Impressions</th>
                  <th className="px-6 py-5 font-bold tracking-wider text-right">Engagement</th>
                  <th className="px-6 py-5 font-bold tracking-wider text-center">Calculated ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-black/10">
                {topCreators.map((creator, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={creator.id} 
                    className="hover:bg-white/[0.04] transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full border border-white/10 overflow-hidden relative shadow-inner-light">
                          <Image src={creator.avatar} alt={creator.name} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-white group-hover:text-primary transition-colors text-base">{creator.name}</p>
                          <p className="text-xs text-muted-foreground">{creator.handle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn("p-1.5 rounded-lg bg-white/5", creator.platformColor)}>
                          <creator.platform className="h-4 w-4" />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <p className="font-bold font-outfit text-white">{creator.impressions}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 border-none font-bold">
                        {creator.engagement}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <p className="font-bold font-outfit text-primary tracking-wide">{creator.roi}</p>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
