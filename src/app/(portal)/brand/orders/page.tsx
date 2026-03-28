"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MessageSquare,
  PlayCircle,
  ExternalLink,
  MoreVertical,
  Download,
  Eye,
  Check
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const orders = [
  {
    id: "ORD-7023",
    creator: "Jessica Chen",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    campaign: "Summer Glow Launch",
    status: "needs_review",
    amount: "$500",
    deadline: "Tomorrow",
    deliverable: "1x TikTok Video (30s)",
    description: "Completed raw footage and final edited draft. Requesting approval to post."
  },
  {
    id: "ORD-7022",
    creator: "Marcus Johnson",
    creatorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    campaign: "Everyday Tech Review",
    status: "in_progress",
    amount: "$800",
    deadline: "Mar 28, 2026",
    deliverable: "YouTube Dedicated Review",
    description: "Currently filming the product overlay shots."
  },
  {
    id: "ORD-7019",
    creator: "Sarah Miller",
    creatorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    campaign: "Winter Activewear",
    status: "completed",
    amount: "$350",
    deadline: "Passed",
    deliverable: "Instagram Carousel",
    description: "Content approved and live on creator's channel."
  }
];

const statusStyles = {
  needs_review: { label: "Needs Review", color: "bg-orange-500/10 text-orange-500 border-none px-3 font-bold", icon: AlertCircle },
  in_progress: { label: "In Progress", color: "bg-blue-500/10 text-blue-500 border-none px-3 font-bold", icon: Clock },
  completed: { label: "Completed", color: "bg-green-500/10 text-green-500 border-none px-3 font-bold", icon: CheckCircle2 },
};

export default function ManageOrdersPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredOrders = orders.filter(
    order => activeTab === "all" || order.status === activeTab
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Manage Orders</h1>
          <p className="text-muted-foreground mt-1">Track active deliverables, review submissions, and approve content.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="glass-card border-white/10 rounded-xl h-11 px-5 transition-colors hover:bg-white/10">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <Tabs defaultValue="all" className="w-full sm:w-auto" onValueChange={setActiveTab}>
          <TabsList className="bg-secondary/10 p-1 glass-card border-white/10 h-14 rounded-2xl w-full sm:w-auto overflow-x-auto flex-nowrap hide-scrollbar">
            <TabsTrigger value="all" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">All Orders</TabsTrigger>
            <TabsTrigger value="needs_review" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">Needs Review</TabsTrigger>
            <TabsTrigger value="in_progress" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">In Progress</TabsTrigger>
            <TabsTrigger value="completed" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative group w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10" />
          <Input 
            placeholder="Search by creator or order ID..." 
            className="pl-10 h-14 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-2xl w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredOrders.map((order, idx) => {
            const StatusIcon = statusStyles[order.status as keyof typeof statusStyles].icon;
            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <GlassCard className={cn(
                  "p-6 group transition-all duration-300 relative overflow-hidden",
                  order.status === "needs_review" ? "border-orange-500/30 bg-orange-500/5 shadow-2xl shadow-orange-500/5" : "hover:border-white/20"
                )}>
                  {order.status === "needs_review" && (
                     <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
                  )}

                  <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="h-14 w-14 rounded-full border border-white/10 overflow-hidden relative shadow-inner-light flex-shrink-0">
                         <Image src={order.creatorAvatar} alt={order.creator} fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-outfit tracking-tight leading-none mb-1">{order.creator}</h3>
                        <div className="flex items-center gap-2 mt-2">
                           <span className="text-xs text-muted-foreground font-medium bg-white/5 py-0.5 px-2 rounded-md">{order.id}</span>
                           <span className="text-xs text-white/50 flex items-center font-medium"><Calendar className="h-3 w-3 mr-1" /> Due {order.deadline}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-left sm:text-right flex flex-col items-start sm:items-end">
                       <Badge className={cn("uppercase text-[10px] tracking-wider py-1 font-bold", statusStyles[order.status as keyof typeof statusStyles].color)}>
                          <StatusIcon className="h-3 w-3 mr-1.5 inline" /> {statusStyles[order.status as keyof typeof statusStyles].label}
                       </Badge>
                       <p className="font-outfit font-bold text-xl mt-2 tracking-tight">{order.amount}</p>
                    </div>
                  </div>

                  <div className="bg-black/20 rounded-xl p-4 border border-white/5 space-y-3 mb-6">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Campaign</p>
                      <p className="font-medium text-sm text-primary">{order.campaign}</p>
                    </div>
                    <div>
                       <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Deliverable</p>
                       <div className="flex items-start gap-2">
                          <PlayCircle className="h-4 w-4 text-white mt-0.5" />
                          <p className="font-medium text-sm text-white">{order.deliverable}</p>
                       </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Latest Update</p>
                      <p className="text-sm text-white/70 italic">&quot;{order.description}&quot;</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/5">
                    {order.status === "needs_review" ? (
                      <>
                        <Button className="flex-1 sm:flex-none glass-card border-white/10 hover:bg-white/10 transition-colors h-10 px-6 font-bold rounded-lg shadow-xl"><Eye className="mr-2 h-4 w-4" /> Review Content</Button>
                        <Button className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 text-black h-10 px-6 font-bold transition-all rounded-lg shadow-xl shadow-primary/20"><Check className="mr-2 h-4 w-4" /> Approve & Pay</Button>
                      </>
                    ) : order.status === "in_progress" ? (
                      <>
                        <Button variant="outline" className="flex-1 sm:flex-none glass-card border-white/10 hover:bg-white/10 transition-colors h-10 px-6 font-medium rounded-lg"><MessageSquare className="mr-2 h-4 w-4" /> Contact Creator</Button>
                        <Button variant="ghost" className="hidden sm:flex h-10 px-6 text-muted-foreground hover:text-white rounded-lg"><ExternalLink className="mr-2 h-4 w-4" /> Campaign Brief</Button>
                      </>
                    ) : (
                      <>
                         <Button variant="outline" className="glass-card border-white/10 hover:bg-white/10 transition-colors h-10 px-6 font-medium rounded-lg"><Download className="mr-2 h-4 w-4" /> Download Files</Button>
                         <div className="flex-1" />
                         <span className="text-sm font-medium text-muted-foreground">Paid & Released</span>
                      </>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
