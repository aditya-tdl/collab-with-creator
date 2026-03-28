"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building2, 
  CreditCard, 
  Users, 
  Bell, 
  Globe, 
  Mail, 
  Camera, 
  Shield,
  Plus,
  Download
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [brandLogo, setBrandLogo] = useState("https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&h=200&fit=crop");

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your company profile, billing, and team preferences.</p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={isSaving} 
          className="rounded-xl h-11 px-8 bg-primary hover:bg-primary/90 text-black font-bold shadow-lg shadow-primary/20 transition-all"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-secondary/10 p-1 glass-card border-white/10 h-14 rounded-2xl mb-8 w-full justify-start overflow-x-auto flex-nowrap hide-scrollbar">
          <TabsTrigger value="profile" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">
            <Building2 className="w-4 h-4 mr-2" /> Company Profile
          </TabsTrigger>
          <TabsTrigger value="billing" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">
            <CreditCard className="w-4 h-4 mr-2" /> Billing
          </TabsTrigger>
          <TabsTrigger value="team" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">
            <Users className="w-4 h-4 mr-2" /> Team
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-xl h-10 px-6 data-[state=active]:bg-primary data-[state=active]:text-black whitespace-nowrap transition-all font-medium">
            <Bell className="w-4 h-4 mr-2" /> Notifications
          </TabsTrigger>
        </TabsList>

        {/* Company Profile Tab */}
        <TabsContent value="profile" className="mt-0 outline-none">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <GlassCard className="p-6 flex flex-col items-center justify-center space-y-5 text-center">
                <div className="h-32 w-32 rounded-3xl border-4 border-white/10 overflow-hidden relative group shadow-2xl cursor-pointer">
                  <Image src={brandLogo} alt="Brand Logo" fill sizes="128px" className="object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center backdrop-blur-sm pointer-events-none">
                    <Camera className="h-6 w-6 text-white mb-1" />
                    <span className="text-white text-[10px] font-bold uppercase tracking-wider">Change</span>
                  </div>
                  <input 
                    type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setBrandLogo(URL.createObjectURL(file));
                    }}
                    title="Upload Company Logo"
                  />
                </div>
                <div>
                  <h3 className="font-bold font-outfit text-lg">Company Logo</h3>
                  <p className="text-xs text-muted-foreground mt-1 px-2">Recommended: 400x400px. Max 2MB.</p>
                </div>
              </GlassCard>

              <GlassCard className="p-6 space-y-4 bg-secondary/10">
                <div className="flex items-center gap-3 text-sm font-medium">
                  <Shield className="h-5 w-5 text-green-500" />
                  Account Verified
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Your business entity has been verified. You have full access to campaign launches and unlimted creator outreach.
                </p>
              </GlassCard>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <GlassCard className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Company Name</Label>
                    <div className="relative group">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10" />
                      <Input defaultValue="Lumina Skincare" className="pl-11 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl hover:bg-white/[0.05]" />
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Industry</Label>
                    <Input defaultValue="Health & Beauty" className="h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl px-4 hover:bg-white/[0.05]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Website</Label>
                    <div className="relative group">
                      <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10" />
                      <Input defaultValue="https://luminaskincare.com" className="pl-11 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl hover:bg-white/[0.05]" />
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Support Email</Label>
                    <div className="relative group">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10" />
                      <Input defaultValue="hello@luminaskincare.com" className="pl-11 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl hover:bg-white/[0.05]" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70 ml-1">Company Description</Label>
                  <textarea 
                    className="w-full min-h-[120px] p-4 bg-white/[0.03] border border-white/10 rounded-xl focus:outline-none focus:border-primary/50 transition-all resize-none text-sm hover:bg-white/[0.05] placeholder:text-muted-foreground"
                    defaultValue="Lumina Skincare creates eco-friendly, organic skincare products designed to give you a natural, radiant glow. We believe in sustainable beauty and transparent ingredient sourcing."
                  />
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </TabsContent>

        {/* Billing Tab */}
        <TabsContent value="billing" className="mt-0 outline-none">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GlassCard className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold font-outfit text-xl">Payment Method</h3>
                  <Button variant="outline" size="sm" className="h-8 glass-card border-white/10 rounded-lg">Update</Button>
                </div>
                <div className="flex items-center gap-4 bg-secondary/20 p-4 rounded-xl border border-white/5">
                  <div className="h-10 w-16 bg-white rounded-md flex items-center justify-center">
                    <span className="text-blue-900 font-bold italic tracking-tighter">VISA</span>
                  </div>
                  <div>
                    <p className="font-bold tracking-widest leading-none">•••• •••• •••• 4242</p>
                    <p className="text-xs text-muted-foreground mt-1">Expires 12/28</p>
                  </div>
                  <Badge className="ml-auto bg-green-500/10 text-green-500 border-none font-bold">Primary</Badge>
                </div>
              </GlassCard>

              <GlassCard className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold font-outfit text-xl">Billing Address</h3>
                  <Button variant="outline" size="sm" className="h-8 glass-card border-white/10 rounded-lg">Edit</Button>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p className="font-bold text-white mb-2">Lumina LLC</p>
                  <p>123 Innovation Drive, Suite 400</p>
                  <p>San Francisco, CA 94103</p>
                  <p>United States</p>
                </div>
              </GlassCard>
            </div>
            
            <GlassCard className="p-0 overflow-hidden">
              <div className="p-6 border-b border-white/5 bg-black/20">
                <h3 className="font-bold font-outfit text-xl">Billing History</h3>
              </div>
              <div className="p-2">
                {[
                  { date: "Mar 01, 2026", desc: "Campaign Escrow - Summer Glow", amount: "$5,000.00", status: "Paid" },
                  { date: "Feb 01, 2026", desc: "Platform Subscription", amount: "$299.00", status: "Paid" },
                  { date: "Jan 15, 2026", desc: "Campaign Escrow - Winter Refresh", amount: "$2,500.00", status: "Paid" }
                ].map((inv, i) => (
                  <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 hover:bg-white/[0.02] rounded-xl transition-colors gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-secondary/30 flex items-center justify-center border border-white/5">
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-bold text-sm tracking-wide">{inv.desc}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{inv.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                      <p className="font-bold font-outfit text-lg">{inv.amount}</p>
                      <Badge className="bg-white/10 text-white border-none font-medium">{inv.status}</Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white"><Download className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </TabsContent>

        {/* Team Tab Placeholder */}
        <TabsContent value="team" className="mt-0 outline-none">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
             <GlassCard className="p-12 text-center space-y-5">
               <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-primary/5">
                 <Users className="h-10 w-10 text-primary" />
               </div>
               <div>
                  <h3 className="text-2xl font-bold font-outfit">Team Management</h3>
                  <p className="text-muted-foreground max-w-md mx-auto mt-2">Invite team members, manage permissions, and collaborate on campaigns together.</p>
               </div>
               <Button className="mt-6 bg-primary text-black font-bold hover:bg-primary/90 rounded-xl h-11 px-8"><Plus className="mr-2 h-4 w-4" /> Invite Member</Button>
             </GlassCard>
          </motion.div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="mt-0 outline-none">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
             <GlassCard className="p-8">
                <h3 className="text-xl font-bold font-outfit mb-6">Notification Preferences</h3>
                <div className="space-y-1">
                  {[
                    { title: 'New Creator Messages', desc: 'Get notified when a creator replies to a conversation.' },
                    { title: 'Campaign Milestones', desc: 'Alerts when campaigns hit specific lifecycle stages.' },
                    { title: 'Creator Applications', desc: 'When influencers apply to join your public campaigns.' },
                    { title: 'Weekly Reports', desc: 'A digest of your campaign performance sent every Monday.' }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-5 border-b border-white/5 last:border-0">
                      <div>
                        <p className="font-bold tracking-wide">{item.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer ml-4">
                        <input type="checkbox" className="sr-only peer" defaultChecked={i !== 3} />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  ))}
                </div>
             </GlassCard>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
