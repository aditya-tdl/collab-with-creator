import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Check, MessageCircle, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "No Upfront Cost",
    description: "Search influencers for free. No subscriptions, contracts, or hidden fees.",
    icon: <DollarSign className="w-5 h-5 text-pink-500" />,
  },
  {
    title: "Vetted Influencers",
    description: "Every influencer is vetted by us. Always receive high-quality, professional content.",
    icon: <Check className="w-5 h-5 text-pink-500" />,
  },
  {
    title: "Instant Chat",
    description: "Instantly chat with influencers and stay in touch throughout the whole transaction.",
    icon: <MessageCircle className="w-5 h-5 text-pink-500" />,
  },
  {
    title: "Secure Purchases",
    description: "Your money is held safely until you approve the influencer's work.",
    icon: <Lock className="w-5 h-5 text-pink-500" />,
  },
];

export function MarketplaceSteps() {
  return (
    <section className="py-16 md:py-24 bg-background border-t border-border/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Split Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-16 md:mb-24">
          
          {/* Left Side: Text and Steps */}
          <div className="flex-1 space-y-8">
            <div>
              <Badge variant="secondary" className="bg-yellow-400 text-black hover:bg-yellow-500 border-none px-4 py-1 text-sm font-semibold rounded-full mb-6">
                Search
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold font-outfit text-foreground leading-tight tracking-tight mb-8">
                Find and Hire Influencers in Seconds on the Marketplace
              </h2>
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold font-outfit text-foreground mb-2">Search Influencers</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  Search thousands of vetted Instagram, TikTok, and YouTube influencers.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold font-outfit text-foreground mb-2">Purchase & Chat Securely</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  Safely purchase and communicate through our platform. We hold your payment until the work is completed.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold font-outfit text-foreground mb-2">Receive Quality Content</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  Receive your high-quality content from influencers directly through the platform.
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Side: Image/Mockup */}
          <div className="flex-1 w-full lg:w-auto mt-8 lg:mt-0 relative group">
             <div className="grid grid-cols-2 gap-4 md:gap-6 relative z-10 p-4 md:p-8">
               {/* Left Column */}
               <div className="flex flex-col gap-4 md:gap-6 mt-12 md:mt-20">
                 <div className="relative w-full aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-secondary/30 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2">
                   <Image 
                     src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=600&auto=format&fit=crop" 
                     alt="Collab with Creator Workspace"
                     fill
                     className="object-cover"
                     sizes="(max-width: 768px) 50vw, 25vw"
                   />
                 </div>
                 <div className="relative w-full aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-secondary/30 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2 delay-75">
                   <Image 
                     src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=600&auto=format&fit=crop" 
                     alt="Brands & Agencies"
                     fill
                     className="object-cover"
                     sizes="(max-width: 768px) 50vw, 25vw"
                   />
                 </div>
               </div>
               
               {/* Right Column */}
               <div className="flex flex-col gap-4 md:gap-6 mb-12 md:mb-20">
                 <div className="relative w-full aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-secondary/30 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2 delay-100">
                   <Image 
                     src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop" 
                     alt="Influencer Network"
                     fill
                     className="object-cover"
                     sizes="(max-width: 768px) 50vw, 25vw"
                   />
                 </div>
                 <div className="relative w-full aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-secondary/30 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2 delay-150">
                   <Image 
                     src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=600&auto=format&fit=crop" 
                     alt="Collaboration"
                     fill
                     className="object-cover"
                     sizes="(max-width: 768px) 50vw, 25vw"
                   />
                 </div>
               </div>
             </div>
             
             {/* Decorative glow behind image */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-yellow-400/10 blur-[120px] rounded-full pointer-events-none -z-10" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
          </div>
          
        </div>

        {/* Bottom Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col bg-card/50 backdrop-blur-sm border border-border/50 p-6 md:p-8 rounded-2xl hover:shadow-lg hover:border-border/80 transition-all">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center mb-5 border border-pink-500/20">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold font-outfit text-foreground mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
