"use client";

import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  Users,
  Briefcase,
  DollarSign,
  ArrowRight,
  MoreVertical,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Total Earnings",
    value: "$12,450",
    change: "+12.5%",
    icon: DollarSign,
    color: "text-green-500",
  },
  {
    label: "Active Orders",
    value: "8",
    change: "3 New",
    icon: Briefcase,
    color: "text-blue-500",
  },
  {
    label: "Profile Views",
    value: "1,240",
    change: "+18%",
    icon: Users,
    color: "text-purple-500",
  },
  {
    label: "Completion Rate",
    value: "98%",
    change: "+2%",
    icon: TrendingUp,
    color: "text-orange-500",
  },
];

const activeOrders = [
  {
    id: "ORD-721",
    brand: "Luxe Beauty",
    package: "Premium Video Pack",
    price: "$850",
    status: "In Progress",
    deadline: "Mar 24",
  },
  {
    id: "ORD-718",
    brand: "TechFlow",
    package: "Social Media Reel",
    price: "$350",
    status: "Review",
    deadline: "Mar 21",
  },
  {
    id: "ORD-715",
    brand: "Glow & Grow",
    package: "User Testimonial",
    price: "$200",
    status: "Action Required",
    deadline: "Mar 19",
  },
];

export default function CreatorDashboard() {
  return (
    <div className="space-y-8 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col justify-between space-y-4 sm:flex-row sm:items-center sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Welcome back, Jessica!</h1>
          <p className="text-muted-foreground text-sm mt-1">
            You have 3 new orders and 5 unread messages today.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="glass-card border-white/10">
            View Analytics
          </Button>
          <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            Create New Package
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
        {/* Active Orders Table */}
        <GlassCard className="lg:col-span-2 p-0">
          <div className="flex items-center justify-between p-6">
            <h2 className="text-xl font-bold font-outfit">Active Orders</h2>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-xs font-semibold uppercase tracking-wider">Order ID</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider">Brand</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider">Status</TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-right">Deadline</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeOrders.map((order) => (
                  <TableRow key={order.id} className="border-white/5 group hover:bg-secondary/10 transition-colors cursor-pointer">
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <div className="font-medium">{order.brand}</div>
                      <div className="text-xs text-muted-foreground">{order.package}</div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-xs font-medium border-none",
                          order.status === "In Progress" && "bg-blue-500/10 text-blue-500",
                          order.status === "Review" && "bg-orange-500/10 text-orange-500",
                          order.status === "Action Required" && "bg-destructive/10 text-destructive"
                        )}
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="font-medium">{order.deadline}</div>
                      <div className="text-xs text-muted-foreground">3 days left</div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </GlassCard>

        {/* Messaging Preview */}
        <GlassCard className="p-0">
          <div className="flex items-center justify-between p-6">
            <h2 className="text-xl font-bold font-outfit">Messages</h2>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
          <div className="px-2 pb-4 space-y-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-start space-x-4 rounded-xl p-3 transition-colors hover:bg-secondary/10 cursor-pointer group"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-accent p-0.5">
                  <div className="h-full w-full rounded-full bg-background flex items-center justify-center font-bold text-xs">
                    LB
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold truncate group-hover:text-primary transition-colors">Luxe Beauty</p>
                    <span className="text-[10px] text-muted-foreground">2:30 PM</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    Hey Jessica, we loved the first draft! Can we...
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-6 pt-0 mt-2">
            <Button asChild variant="outline" className="w-full glass-card border-white/10">
              <Link href="/creator/messages">Open Inbox</Link>
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}


