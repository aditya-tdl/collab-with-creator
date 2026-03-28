"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  MoreHorizontal,
  Filter,
  ArrowUpRight,
  Package,
  Calendar
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Mock Data
const orders = [
  {
    id: "ORD-7092",
    brand: "Lumina Skincare",
    brandLogo: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=100&h=100&fit=crop",
    title: "Summer Glow UGC Campaign",
    status: "in_progress",
    deadline: "2026-03-25",
    payout: "$250",
    type: "1x Video (15-30s)",
    nextStep: "Upload Draft Video",
  },
  {
    id: "ORD-7085",
    brand: "TechNova Audio",
    brandLogo: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=100&h=100&fit=crop",
    title: "Wireless Earbuds Unboxing",
    status: "needs_revision",
    deadline: "2026-03-24",
    payout: "$150",
    type: "1x Video + 3x Photos",
    nextStep: "Review Brand Feedback",
  },
  {
    id: "ORD-7104",
    brand: "Aura Home",
    brandLogo: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=100&h=100&fit=crop",
    title: "Minimalist Desk Setup",
    status: "pending_approval",
    deadline: "2026-03-28",
    payout: "$400",
    type: "Instagram Reel + Story",
    nextStep: "Wait for Approval",
  },
  {
    id: "ORD-6992",
    brand: "FitLife Supplements",
    brandLogo: "https://images.unsplash.com/photo-1594882645126-14020914d58d?w=100&h=100&fit=crop",
    title: "Protein Powder Review",
    status: "completed",
    deadline: "2026-03-15",
    payout: "$300",
    type: "YouTube Review",
    nextStep: "View Final Analytics",
  }
];

const statusStyles = {
  in_progress: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  needs_revision: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  pending_approval: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  completed: "bg-green-500/10 text-green-500 border-green-500/20",
};

const statusIcons = {
  in_progress: <Clock className="w-3.5 h-3.5 mr-1.5" />,
  needs_revision: <AlertCircle className="w-3.5 h-3.5 mr-1.5" />,
  pending_approval: <Clock className="w-3.5 h-3.5 mr-1.5" />,
  completed: <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />,
};

const statusLabels = {
  in_progress: "In Progress",
  needs_revision: "Needs Revision",
  pending_approval: "Pending Approval",
  completed: "Completed",
};

export default function ActiveOrdersPage() {
  const [filter, setFilter] = useState("all");

  const filteredOrders = orders.filter(
    order => filter === "all" ? order.status !== "completed" : order.status === filter
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Active Orders</h1>
          <p className="text-muted-foreground mt-1">Manage your ongoing brand collaborations and deliverables.</p>
        </div>
        <Button className="bg-white text-black hover:bg-white/90 rounded-xl h-11 px-6 shadow-xl shadow-white/5 font-bold">
          <ArrowUpRight className="mr-2 h-4 w-4" /> View All History
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Projects", value: "3", icon: Package, color: "text-blue-500" },
          { label: "Pending Approval", value: "1", icon: Clock, color: "text-purple-500" },
          { label: "Needs Revision", value: "1", icon: AlertCircle, color: "text-orange-500" },
          { label: "Completed This Month", value: "12", icon: CheckCircle2, color: "text-green-500" },
        ].map((metric, i) => (
          <GlassCard key={i} className="p-5 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
            <div className={cn("p-3 rounded-xl bg-white/5", metric.color)}>
              <metric.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold font-outfit leading-none mb-1">{metric.value}</p>
              <p className="text-xs font-medium text-muted-foreground uppercase  tracking-wider">{metric.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Tabs and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <Tabs defaultValue="all" className="w-full sm:w-auto" onValueChange={setFilter}>
          <TabsList className="bg-secondary/10 p-1 glass-card border-white/10 h-14 rounded-2xl w-full sm:w-auto justify-start overflow-x-auto hide-scrollbar">
            <TabsTrigger value="all" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all">
              All Active
            </TabsTrigger>
            <TabsTrigger value="in_progress" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all">
              In Progress
            </TabsTrigger>
            <TabsTrigger value="pending_approval" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all">
              Pending Approval
            </TabsTrigger>
            <TabsTrigger value="needs_revision" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all">
              Needs Revision
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <Button variant="outline" className="glass-card border-white/10 rounded-xl h-14 sm:h-11 px-6 sm:px-4 w-full sm:w-auto">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      {/* Orders Grid */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        key={filter}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <GlassCard key={order.id} className="p-6 flex flex-col justify-between hover:border-primary/30 transition-all group">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full overflow-hidden border border-white/10 relative">
                      <Image src={order.brandLogo} alt={order.brand} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{order.brand}</p>
                      <h3 className="text-xl font-bold font-outfit leading-tight mt-0.5">{order.title}</h3>
                    </div>
                  </div>
                  <Badge variant="outline" className={cn("rounded-full border px-3 py-1 font-semibold whitespace-nowrap", statusStyles[order.status as keyof typeof statusStyles])}>
                    <span className="flex items-center">
                      {statusIcons[order.status as keyof typeof statusIcons]}
                      {statusLabels[order.status as keyof typeof statusLabels]}
                    </span>
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 py-4 my-2 border-y border-white/5">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Order ID</p>
                    <p className="text-sm font-medium">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 flex items-center"><Calendar className="h-3 w-3 mr-1" /> Deadline</p>
                    <p className="text-sm font-medium">{new Date(order.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Payout</p>
                    <p className="text-sm font-bold text-primary">{order.payout}</p>
                  </div>
                </div>

                <div className="mb-6 mt-4">
                  <p className="text-sm">
                    <span className="text-muted-foreground">Deliverables: </span>
                    <span className="font-medium">{order.type}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <Button
                  className={cn(
                    "flex-1 rounded-xl h-11 font-bold transition-all",
                    order.status === "in_progress" ? "bg-primary hover:bg-primary/90 text-black" :
                      order.status === "needs_revision" ? "bg-orange-500 hover:bg-orange-600 text-white" :
                        "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  )}
                >
                  {order.nextStep}
                </Button>
                <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl glass-card border-white/10 hover:bg-white/10">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl glass-card border-white/10 hover:bg-white/10">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </GlassCard>
          ))
        ) : (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-center glass-card rounded-3xl border-white/5">
            <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold font-outfit mb-2">No active orders</h3>
            <p className="text-muted-foreground max-w-sm">You don't have any orders matching this filter right now.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
