import { GlassCard } from "@/components/ui/GlassCard";
import { ShieldCheck, Zap, Star, Globe, Camera, Layers } from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <GlassCard className="p-6 text-center group">
    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
      <Icon className="h-8 w-8 text-primary" />
    </div>
    <h3 className="mb-2 text-xl font-bold font-outfit">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </GlassCard>
);

export function Features() {
  return (
    <section id="features" className="py-20 bg-secondary/10">
      <div className="mx-auto max-w-7xl px-6 text-center mb-16">
        <h2 className="text-3xl font-bold font-outfit mb-4">Everything you need to <span className="text-primary italic">thrive</span></h2>
        <p className="text-muted-foreground">The most complete ecosystem for content creation and distribution.</p>
      </div>
      <div className="mx-auto max-w-7xl px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          icon={ShieldCheck}
          title="Escrow Payments"
          description="Secure end-to-end payments. Funds are held in escrow and released only when deliverables are approved."
        />
        <FeatureCard
          icon={Zap}
          title="Fast Turnaround"
          description="Our efficient workflow engine helps you get high-quality content delivered in as little as 48 hours."
        />
        <FeatureCard
          icon={Star}
          title="Verified Talent"
          description="We vet every creator in our network to ensure quality, engagement, and professionalism for every project."
        />
        <FeatureCard
          icon={Globe}
          title="Global Reach"
          description="Find creators from around the world to match your target demographic and local market nuances."
        />
        <FeatureCard
          icon={Camera}
          title="High Res Delivery"
          description="Native support for 4K video, RAW images, and specialized formats for every social media platform."
        />
        <FeatureCard
          icon={Layers}
          title="Campaign Metrics"
          description="Track your performance with integrated analytics for every campaign and creator collaboration."
        />
      </div>
    </section>
  );
}
