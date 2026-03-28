"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, User, MapPin, Globe, Instagram, Youtube, Twitter, Save, Upload } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function EditProfilePage() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1000);
  };

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/creator/portfolio">
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl glass-card border-white/10 hover:bg-white/10">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold font-outfit">Edit Profile</h1>
            <p className="text-muted-foreground">Manage your public presence and portfolio details.</p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="rounded-xl h-10 px-6 bg-primary hover:bg-primary/90 text-black font-bold shadow-lg shadow-primary/20 whitespace-nowrap">
          {isSaving ? "Saving..." : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
        </Button>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-secondary/10 p-1 glass-card border-white/10 h-14 rounded-2xl mb-8 w-full justify-start overflow-x-auto flex-nowrap hide-scrollbar">
          <TabsTrigger value="general" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all">
            General Info
          </TabsTrigger>
          <TabsTrigger value="social" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all">
            Social Links
          </TabsTrigger>
          <TabsTrigger value="settings" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all">
            Account Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-0 outline-none">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-1 space-y-6">
              <GlassCard className="p-6 flex flex-col items-center justify-center space-y-5 text-center">
                <div className="h-40 w-40 rounded-[2.5rem] border-4 border-white/10 overflow-hidden relative group shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
                    alt="Profile"
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:blur-[2px]"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
                      <Upload className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold font-outfit text-lg">Profile Picture</h3>
                  <p className="text-xs text-muted-foreground mt-1 px-4">Recommended size: 400x400px. Max square 2MB.</p>
                </div>
                <Button variant="outline" className="w-full glass-card border-white/10 rounded-xl hover:bg-white/5 transition-colors">
                  Change Image
                </Button>
              </GlassCard>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <GlassCard className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Full Name</Label>
                    <div className="relative group">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10" />
                      <Input defaultValue="Jessica Chen" className="pl-11 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl hover:bg-white/[0.05]" />
                    </div>
                  </div>
                  
                  <div className="space-y-2.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Location</Label>
                    <div className="relative group">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10" />
                      <Input defaultValue="Los Angeles, CA" className="pl-11 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl hover:bg-white/[0.05]" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Headline / Tagline</Label>
                  <Input defaultValue="UGC Creator & Lifestyle Influencer" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05]" />
                </div>

                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Content Niches</Label>
                  <Input defaultValue="Skincare, Fashion, Lifestyle" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05] placeholder:text-muted-foreground" placeholder="e.g. Beauty, Tech, Fitness" />
                  <p className="text-xs text-muted-foreground mt-1 ml-1">Separate by commas for better discovery matching.</p>
                </div>

                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Bio / About Me</Label>
                  <textarea 
                    className="w-full min-h-[140px] p-4 bg-white/[0.03] border border-white/10 rounded-xl focus:outline-none focus:border-primary/50 transition-all resize-none text-sm placeholder:text-muted-foreground hover:bg-white/[0.05]"
                    defaultValue="I specialize in high-conversion product demonstrations and aesthetic lifestyle content. My goal is to help modern brands connect with their audience through authentic and relatable storytelling."
                  />
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="social" className="mt-0 outline-none">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
          >
            <GlassCard className="p-8 max-w-2xl mx-auto space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold font-outfit mb-2">Social Profiles</h3>
                <p className="text-muted-foreground text-sm">Link your active platforms so brands can verify your audience size and engagement.</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1 flex items-center"><Instagram className="mr-2 h-4 w-4 text-pink-500" /> Instagram</Label>
                  <Input defaultValue="https://instagram.com/jessicachen" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05]" />
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1 flex items-center"><Youtube className="mr-2 h-4 w-4 text-red-500" /> YouTube</Label>
                  <Input defaultValue="https://youtube.com/c/jessicachen" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05]" />
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1 flex items-center"><Twitter className="mr-2 h-4 w-4 text-blue-400" /> Twitter (X)</Label>
                  <Input placeholder="https://twitter.com/yourhandle" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05]" />
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1 flex items-center"><Globe className="mr-2 h-4 w-4 text-primary" /> Personal Website</Label>
                  <Input defaultValue="https://jessicachen.co" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05]" />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </TabsContent>

        <TabsContent value="settings" className="mt-0 outline-none">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
          >
            <GlassCard className="p-8 max-w-2xl mx-auto space-y-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold font-outfit">Contact Information</h3>
                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Public Email</Label>
                  <Input defaultValue="collab@jessicachen.co" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05]" />
                  <p className="text-xs text-muted-foreground mt-2 ml-1">This email will be visible to brands for collaborations.</p>
                </div>
              </div>

              <div className="h-px w-full bg-white/10 my-8" />

              <div className="space-y-4 bg-red-500/5 p-6 rounded-2xl border border-red-500/20">
                <h3 className="text-xl font-bold font-outfit text-red-500">Danger Zone</h3>
                <p className="text-sm text-red-500/70 mb-4">Once you deactivate your account, there is no going back. Please be certain.</p>
                <Button variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10 hover:text-red-400 rounded-xl h-12 w-full sm:w-auto px-8 transition-colors">
                  Deactivate Account
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
