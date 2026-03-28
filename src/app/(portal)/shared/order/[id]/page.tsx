"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  Clock,
  MessageSquare,
  Paperclip,
  Send,
  MoreVertical,
  ChevronRight,
  Download,
  FileText,
  AlertCircle,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, name: "Order Placed", status: "complete" },
  { id: 2, name: "Requirements", status: "complete" },
  { id: 3, name: "Work in Progress", status: "current" },
  { id: 4, name: "Submitted", status: "upcoming" },
  { id: 5, name: "Approved", status: "upcoming" },
];

const messages = [
  {
    id: 1,
    sender: "Jessica Chen",
    role: "creator",
    text: "Hi! I've started working on the skincare demo. The lighting looks great today!",
    time: "10:30 AM",
  },
  {
    id: 2,
    sender: "Luxe Beauty",
    role: "brand",
    text: "That's great! Looking forward to seeing the first draft.",
    time: "11:15 AM",
  },
  {
    id: 3,
    sender: "Jessica Chen",
    role: "creator",
    text: "I might need 24 more hours for the final edit to make sure the transitions are perfect. Is that okay?",
    time: "1:45 PM",
  },
];

export default function OrderDetailsPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "brand"; // 'brand' or 'creator'
  const [inputText, setInputText] = useState("");

  const isCreator = role === "creator";

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Header & Status Stepper */}
      <GlassCard className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-1">
              <span>Orders</span>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-foreground">ORD-721</span>
            </div>
            <h1 className="text-2xl font-bold font-outfit">Premium Skincare Demo</h1>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" size="sm" className="glass-card border-white/10">
              <MoreVertical className="h-4 w-4" />
            </Button>
            {isCreator ? (
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Submit Deliverable
              </Button>
            ) : (
              <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/10 border-none px-4 py-1.5 text-sm font-semibold">
                In Progress
              </Badge>
            )}
          </div>
        </div>

        {/* Stepper */}
        <div className="relative flex justify-between">
          <div className="absolute top-5 left-0 w-full h-0.5 bg-secondary -z-1" />
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center relative z-10">
              <div
                className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center border-4 border-background transition-all duration-300",
                  step.status === "complete" && "bg-primary text-white",
                  step.status === "current" && "bg-background border-primary text-primary",
                  step.status === "upcoming" && "bg-secondary text-muted-foreground"
                )}
              >
                {step.status === "complete" ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-bold">{step.id}</span>
                )}
              </div>
              <span className={cn(
                "mt-2 text-[10px] font-bold uppercase tracking-wider",
                step.status === "current" ? "text-primary" : "text-muted-foreground"
              )}>
                {step.name}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Chat Section */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-0 h-[600px] flex flex-col">
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-primary to-accent" />
                <div>
                  <p className="text-sm font-bold">{isCreator ? "Luxe Beauty" : "Jessica Chen"}</p>
                  <p className="text-[10px] text-green-500 font-bold flex items-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1.5" /> Online
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-8 text-xs font-bold bg-secondary/50">
                View Brief
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-secondary/5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex flex-col max-w-[80%]",
                    (isCreator && message.role === "creator") || (!isCreator && message.role === "brand")
                      ? "ml-auto items-end"
                      : "mr-auto items-start"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-2xl p-4 text-sm",
                      (isCreator && message.role === "creator") || (!isCreator && message.role === "brand")
                        ? "bg-primary text-white rounded-tr-none"
                        : "bg-secondary/80 text-foreground rounded-tl-none border border-white/5"
                    )}
                  >
                    {message.text}
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1.5 font-medium">{message.time}</span>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-white/5 bg-background/50">
              <div className="relative">
                <Input
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message..."
                  className="h-12 rounded-xl bg-secondary/10 border-white/10 pr-24 pl-4 focus:ring-primary/40 focus:border-primary/40"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button size="icon" className="h-8 w-8 bg-primary hover:bg-primary/90">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Info & Files Section */}
        <div className="space-y-6">
          <GlassCard>
            <h3 className="text-lg font-bold font-outfit mb-4">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Package</span>
                <span className="font-bold">Premium Video</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-bold text-primary">$850</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Deadline</span>
                <div className="flex flex-col items-end">
                  <span className="font-bold">Mar 24, 2026</span>
                  <span className="text-[10px] text-orange-500 font-bold">5 days left</span>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-6 glass-card border-white/10 text-xs font-bold h-10">
              Manage Milestones
            </Button>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold font-outfit">Deliverables</h3>
              <Badge variant="outline" className="text-[10px] uppercase font-bold text-muted-foreground border-white/10">0 Files</Badge>
            </div>
            
            {!isCreator ? (
              <div className="flex flex-col items-center justify-center py-8 px-4 rounded-xl border border-dashed border-white/10 bg-secondary/20 text-center">
                <div className="h-12 w-12 rounded-full bg-secondary/50 flex items-center justify-center mb-3">
                  <Clock className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm font-bold">Waiting for delivery</p>
                <p className="text-[10px] text-muted-foreground mt-1 px-4 leading-relaxed">
                  The creator is currently working on your requested content.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="group flex items-center p-3 rounded-xl bg-secondary/10 border border-white/5 hover:border-primary/40 cursor-pointer transition-all">
                  <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center mr-3">
                    <FileText className="h-5 w-5 text-orange-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate">Draft_Review_V1.mp4</p>
                    <p className="text-[10px] text-muted-foreground">Pending Brand Review</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground group-hover:text-primary">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
                <Button className="w-full h-11 bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 font-bold text-xs">
                  Upload Final Delivery
                </Button>
              </div>
            )}
          </GlassCard>

          <GlassCard className="bg-destructive/5 border-destructive/10">
            <h3 className="text-sm font-bold flex items-center text-destructive">
              <AlertCircle className="h-4 w-4 mr-2" /> Raise a Dispute
            </h3>
            <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed">
              If you're having issues with the order and communication has failed, you can raise a dispute for mediation.
            </p>
            <Button variant="ghost" className="w-full mt-4 h-9 text-xs font-bold text-destructive hover:bg-destructive/10">
              Dispute Resolution Center
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
