"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
  TrendingUp,
  LayoutGrid,
  Video,
  Image as ImageIcon,
  ArrowRight,
  ExternalLink,
  Users,
  Eye,
  Briefcase,
  Camera,
} from "lucide-react";
import { cn } from "@/lib/utils";

const portfolioItems = [
  {
    id: 1,
    title: "Eco-Friendly Skincare Demo",
    type: "photo",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
    description: "A high-conversion product demonstration for an eco-conscious skincare brand, focusing on texture and results.",
    stats: { views: "12K", engagement: "4.8%" }
  },
  {
    id: 2,
    title: "Wireless Earbuds Unboxing",
    type: "video",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    description: "Dynamic unboxing and features walkthrough for premium wireless earbuds. High emphasis on audio quality and sleek design.",
    stats: { views: "45K", engagement: "5.2%" }
  },
  {
    id: 3,
    title: "Spring Streetwear Lookbook",
    type: "photo",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    description: "A series of lifestyle shots featuring the latest spring collection for a leading urban fashion label.",
    stats: { views: "18K", engagement: "6.1%" }
  },
  {
    id: 4,
    title: "Morning Coffee Ritual",
    type: "video",
    category: "Home",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    description: "Aesthetic morning routine featuring specialty coffee beans, highlighting a cozy home atmosphere.",
    stats: { views: "32K", engagement: "4.5%" }
  },
  {
    id: 5,
    title: "Organic Superfood Review",
    type: "video",
    category: "Health",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    description: "Honest review and recipe preparation using organic superfood powders for a health-tech startup.",
    stats: { views: "24K", engagement: "5.9%" }
  },
  {
    id: 6,
    title: "Luxury Travel Luggage",
    type: "photo",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    description: "Professional travel photography showcasing durability and style of premium luggage in airport settings.",
    stats: { views: "15K", engagement: "3.2%" }
  },
];

const packages = [
  {
    name: "Starter UGC Video",
    price: "$150",
    description: "Perfect for testing the waters with a single high-quality short-form video.",
    features: ["15-30 sec video", "1 Revision", "7 Day Delivery", "Standard Usage Rights"],
  },
  {
    name: "Premium Content Bundle",
    price: "$450",
    description: "Our most popular package for consistent social media presence.",
    features: ["3 high-quality videos", "Unlimited Revisions", "3 Day Delivery", "Full Commercial Rights"],
    popular: true,
  },
  {
    name: "Brand Growth Package",
    price: "$800",
    description: "A comprehensive solution for serious brands looking to scale content.",
    features: ["5 videos + 5 photos", "Scripting & Strategy", "14 Day Delivery", "Platform Optimization"],
  },
];

const stats = [
  { label: "Followers", value: "85.4K", icon: Users, color: "text-blue-500" },
  { label: "Total Views", value: "1.2M", icon: Eye, color: "text-purple-500" },
  { label: "Engagement", value: "4.2%", icon: TrendingUp, color: "text-green-500" },
  { label: "Projects", value: "142", icon: Briefcase, color: "text-orange-500" },
];

export default function PortfolioPage() {
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);
  const [profileImage, setProfileImage] = useState<string>("https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="relative rounded-[2.5rem] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 blur-3xl -z-10" />
        <GlassCard className="border-none shadow-none bg-secondary/20 backdrop-blur-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative group"
              >
                <div className="h-40 w-40 rounded-[2.5rem] border-4 border-white/20 overflow-hidden shadow-2xl relative cursor-pointer">
                  <Image
                    src={profileImage}
                    alt="Jessica Chen"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center backdrop-blur-sm pointer-events-none">
                    <Camera className="h-8 w-8 text-white mb-1" />
                    <span className="text-white text-xs font-bold font-outfit tracking-wider uppercase">Change</span>
                  </div>
                  <input 
                    type="file" 
                    accept="image/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const url = URL.createObjectURL(file);
                        setProfileImage(url);
                      }
                    }}
                    title="Upload new profile picture"
                  />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-2 -right-2 h-10 w-10 rounded-2xl bg-primary flex items-center justify-center border-4 border-background shadow-lg pointer-events-none z-20"
                >
                  <CheckCircle2 className="h-5 w-5 text-black" />
                </motion.div>
              </motion.div>

              <div className="text-center md:text-left space-y-2">
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-4xl md:text-5xl font-bold font-outfit"
                >
                  Jessica Chen
                </motion.h1>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl text-muted-foreground font-medium"
                >
                  UGC Creator & Lifestyle Influencer
                </motion.p>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4"
                >
                  <Badge variant="secondary" className="bg-white/10 hover:bg-white/20 border-white/10 px-4 py-1.5 rounded-full">
                    <MapPin className="mr-2 h-3.5 w-3.5" /> Los Angeles, CA
                  </Badge>
                  <Badge variant="secondary" className="bg-white/10 hover:bg-white/20 border-white/10 px-4 py-1.5 rounded-full">
                    <Star className="mr-2 h-3.5 w-3.5 text-yellow-500 fill-yellow-500" /> 4.9 (124 reviews)
                  </Badge>
                </motion.div>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-4"
                >
                  {["Skincare", "Fashion", "Lifestyle"].map((niche, i) => (
                    <Badge key={i} className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors border-primary/20 px-3 py-1 font-medium">
                      {niche}
                    </Badge>
                  ))}
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-4"
            >
              <Button asChild variant="outline" size="lg" className="rounded-2xl glass-card border-white/10 hover:bg-white/10 px-8">
                <Link href="/creator/edit-profile">
                  Edit Profile
                </Link>
              </Button>
              <Button size="lg" className="rounded-2xl bg-gradient-to-r from-primary to-accent hover:opacity-90 px-8 shadow-lg shadow-primary/20">
                Share Portfolio
              </Button>
            </motion.div>
          </div>
        </GlassCard>
      </section>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, i) => (
          <motion.div key={i} variants={itemVariants}>
            <GlassCard className="p-6 hover:shadow-xl hover:shadow-primary/5 transition-all group overflow-hidden relative">
              <div className={cn("inline-flex p-3 rounded-2xl bg-secondary/20 mb-4 group-hover:scale-110 transition-transform", stat.color)}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-bold font-outfit">{stat.value}</p>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-5 h-24 w-24 group-hover:scale-125 transition-transform">
                <stat.icon className="h-full w-full" />
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Portfolio Section */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h2 className="text-3xl font-bold font-outfit">Featured Work</h2>
            <p className="text-muted-foreground">Showcasing my best content across various niches.</p>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass-card border-white/10 rounded-2xl">
              <Plus className="mr-2 h-4 w-4" /> Upload
            </Button>
            <div className="h-10 w-[1px] bg-white/10 hidden md:block" />
            <Tabs defaultValue="all" className="w-full md:w-auto">
              <TabsList className="bg-secondary/10 p-1 glass-card border-white/10 h-12 rounded-2xl">
                <TabsTrigger value="all" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black">
                  <LayoutGrid className="mr-2 h-4 w-4" /> All
                </TabsTrigger>
                <TabsTrigger value="video" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black">
                  <Video className="mr-2 h-4 w-4" /> Videos
                </TabsTrigger>
                <TabsTrigger value="photo" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black">
                  <ImageIcon className="mr-2 h-4 w-4" /> Photos
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <Tabs defaultValue="all">
          <AnimatePresence mode="wait">
            <TabsContent value="all" className="mt-0">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {portfolioItems.map((item) => (
                  <motion.div key={item.id} variants={itemVariants}>
                    <GlassCard
                      className="p-0 overflow-hidden group cursor-pointer hover:border-primary/50 transition-all"
                      onClick={() => setSelectedItem(item)}
                    >
                      <div className="aspect-[4/5] relative">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                          <div className="space-y-4">
                            <Badge className="bg-primary hover:bg-primary border-none">{item.category}</Badge>
                            <h3 className="text-xl font-bold text-white font-outfit">{item.title}</h3>
                            <div className="flex items-center gap-4 text-white/80 text-sm">
                              <span className="flex items-center"><Eye className="mr-1.5 h-4 w-4 text-primary" /> {item.stats.views}</span>
                              <span className="flex items-center"><TrendingUp className="mr-1.5 h-4 w-4 text-primary" /> {item.stats.engagement}</span>
                            </div>
                            <Button className="w-full bg-white text-black hover:bg-white/90 rounded-xl">
                              View Project <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        {item.type === "video" && (
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 transition-all group-hover:scale-110">
                            <PlayCircle className="h-8 w-8 text-white fill-white" />
                          </div>
                        )}
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </section>

      {/* Packages Section */}
      <section className="space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-outfit">Collaborate With Me</h2>
          <p className="text-muted-foreground">Select a package that fits your brand's needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <GlassCard
              key={i}
              className={cn(
                "p-8 relative flex flex-col hover:border-primary/50 transition-all h-full",
                pkg.popular && "border-primary/50 bg-primary/5"
              )}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-black border-none py-1 px-4 text-xs font-bold uppercase tracking-widest rounded-full">Most Popular</Badge>
                </div>
              )}

              <div className="space-y-6 flex-grow">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-outfit">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold font-outfit text-primary">{pkg.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{pkg.description}</p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Includes:</p>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, j) => (
                      <li key={j} className="flex items-center text-sm">
                        <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center mr-3 flex-shrink-0">
                          <CheckCircle2 className="h-3 w-3 text-primary" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                className={cn(
                  "w-full mt-10 rounded-2xl h-12 font-bold",
                  pkg.popular ? "bg-primary hover:bg-primary/90" : "glass-card border-white/10 hover:bg-white/5"
                )}
              >
                Choose {pkg.name}
              </Button>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Item View Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="max-w-4xl glass-card border-white/10 bg-black/80 p-0 overflow-hidden outline-none">
          <DialogTitle className="sr-only">Project Detail</DialogTitle>
          {selectedItem && (
            <div className="grid md:grid-cols-2">
              <div className="aspect-[4/5] relative">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                />
                {selectedItem.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <PlayCircle className="h-20 w-20 text-white fill-white/20" />
                  </div>
                )}
              </div>
              <div className="p-8 md:p-12 space-y-8 flex flex-col justify-center">
                <div className="space-y-4">
                  <Badge className="bg-primary/20 text-primary border-none">{selectedItem.category}</Badge>
                  <h2 className="text-3xl font-bold font-outfit">{selectedItem.title}</h2>
                  <p className="text-muted-foreground leading-relaxed italic border-l-4 border-primary/30 pl-6 py-2">
                    "{selectedItem.description}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 p-6 rounded-3xl bg-secondary/10 border border-white/10">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Views</p>
                    <p className="text-2xl font-bold font-outfit flex items-center gap-2">
                      <Eye className="h-5 w-5 text-primary" /> {selectedItem.stats.views}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Engagement</p>
                    <p className="text-2xl font-bold font-outfit flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" /> {selectedItem.stats.engagement}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button className="flex-1 bg-primary hover:bg-primary/90 rounded-2xl h-14 font-bold text-lg">
                    Book Similar Project
                  </Button>
                  <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl glass-card border-white/10">
                    <ExternalLink className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
