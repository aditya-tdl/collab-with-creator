"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Plus, 
  Settings, 
  Trash2, 
  Video, 
  Image as ImageIcon, 
  Star,
  GripVertical,
  Check,
  TrendingUp,
  Package,
  Edit3
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const initialPackages = [
  {
    id: "pkg-1",
    name: "UGC Video (15-30s)",
    price: "250",
    category: "Video",
    icon: Video,
    delivery: "5 days",
    revisions: 1,
    popular: true,
    features: ["Script reading", "Product demonstration", "Raw footage included", "1 Revision"]
  },
  {
    id: "pkg-2",
    name: "Instagram Story Setup",
    price: "150",
    category: "Social",
    icon: ImageIcon,
    delivery: "3 days",
    revisions: 0,
    popular: false,
    features: ["3 Story frames", "Poll/Question sticker", "Swipe up link", "Native text styling"]
  },
  {
    id: "pkg-3",
    name: "Premium Product Shoot",
    price: "500",
    category: "Photo",
    icon: Star,
    delivery: "7 days",
    revisions: 2,
    popular: false,
    features: ["5 High-res edited photos", "Lifestyle backdrop", "Full commercial rights", "2 Revisions"]
  }
];

export default function PricingPage() {
  const [packages, setPackages] = useState(initialPackages);
  const [isEditing, setIsEditing] = useState<string | null>(null);

  const togglePopular = (id: string) => {
    setPackages(packages.map(pkg => ({
      ...pkg,
      popular: pkg.id === id ? !pkg.popular : false // Only one can be popular
    })));
  };

  const deletePackage = (id: string) => {
    setPackages(packages.filter(pkg => pkg.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Pricing & Packages</h1>
          <p className="text-muted-foreground mt-1">Define your service offerings, set your rates, and manage what brands see.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-black font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all">
          <Plus className="mr-2 h-4 w-4" /> Create New Package
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Metrics & Tips */}
        <div className="lg:col-span-1 space-y-6">
          <GlassCard className="p-6 bg-secondary/10 border-primary/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold font-outfit">Conversion Tip</h3>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Creators with exactly <span className="text-white font-bold">3 defined packages</span> see a 40% higher conversion rate from brand profile visits.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-bold font-outfit mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <span className="text-sm text-muted-foreground">Highest Converting</span>
                <span className="font-bold">UGC Video</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <span className="text-sm text-muted-foreground">Avg. Order Value</span>
                <span className="font-bold text-primary">$325.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Active Packages</span>
                <span className="font-bold">{packages.length}/5 Limit</span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Packages List */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                {pkg.popular && (
                  <div className="absolute -top-3 right-6 z-10">
                    <Badge className="bg-primary text-black border-none py-1 px-3 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg shadow-primary/20">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <GlassCard className={cn(
                  "p-0 overflow-hidden group transition-all duration-300",
                  pkg.popular ? "border-primary/50 bg-primary/5 shadow-2xl shadow-primary/5" : "hover:border-white/20"
                )}>
                  <div className="p-6 flex flex-col md:flex-row gap-6">
                    {/* Reorder Handle (Desktop) */}
                    <div className="hidden md:flex flex-col items-center justify-center cursor-grab active:cursor-grabbing text-muted-foreground hover:text-white transition-colors">
                      <GripVertical className="h-5 w-5 opacity-40 group-hover:opacity-100" />
                    </div>

                    <div className="flex-1 space-y-6">
                      {/* Header row */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className={cn(
                            "h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-inner-light",
                            pkg.popular ? "bg-primary text-black" : "bg-white/10 text-white"
                          )}>
                            <pkg.icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold font-outfit tracking-tight">{pkg.name}</h3>
                            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                              <Badge variant="outline" className="bg-white/5 border-none text-muted-foreground font-medium">{pkg.category}</Badge>
                              <span className="text-xs text-muted-foreground flex items-center"><Package className="h-3 w-3 mr-1" /> {pkg.delivery} Delivery</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-3xl font-bold font-outfit leading-none mb-1 text-white">${pkg.price}</p>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Base Price</p>
                        </div>
                      </div>

                      {/* Features List */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                        {pkg.features.map((feature, i) => (
                          <div key={i} className="flex items-center text-sm text-muted-foreground">
                            <Check className="h-4 w-4 mr-2 text-primary flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      {/* Editing Actions */}
                      <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/5">
                        <Button variant="outline" size="sm" className="glass-card border-white/10 rounded-lg hover:bg-white/10 transition-colors">
                          <Edit3 className="mr-2 h-4 w-4" /> Edit Details
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => togglePopular(pkg.id)}
                          className={cn(
                            "rounded-lg transition-colors border",
                            pkg.popular ? "text-primary border-primary/30 bg-primary/10 hover:bg-primary/20 hover:text-primary" : "text-muted-foreground border-transparent hover:text-white"
                          )}
                        >
                          <Star className={cn("mr-2 h-4 w-4", pkg.popular && "fill-primary text-primary")} /> 
                          {pkg.popular ? "Featured" : "Set as Featured"}
                        </Button>
                        <div className="flex-1" />
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => deletePackage(pkg.id)}
                          className="h-9 w-9 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>

          {packages.length === 0 && (
            <GlassCard className="p-12 text-center flex flex-col items-center justify-center border-dashed border-2">
              <Package className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-bold font-outfit mb-2">No Packages Yet</h3>
              <p className="text-muted-foreground max-w-sm mb-6">Create your first service package to allow brands to instantly book your services.</p>
              <Button className="bg-primary hover:bg-primary/90 text-black font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all">
                <Plus className="mr-2 h-4 w-4" /> Create Package
              </Button>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
