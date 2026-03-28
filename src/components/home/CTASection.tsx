import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-32 px-6">
      <GlassCard className="mx-auto max-w-5xl overflow-hidden p-0 bg-gradient-to-br from-primary/20 to-accent/20 border-white/10">
        <div className="relative px-8 py-16 text-center md:px-16 md:py-24">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-accent/20 blur-[80px]" />

          <h2 className="mb-6 text-4xl font-bold font-outfit md:text-5xl">Ready to transform your brand?</h2>
          <p className="mb-10 mx-auto max-w-xl text-lg text-muted-foreground">
            Join thousands of creators and brands already scaling with Collab with Creator. Get started today with no upfront costs.
          </p>
          <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6 justify-center">
            <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 font-bold px-10 h-14 rounded-2xl">
              Get Started Now
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 font-bold px-10 h-14 rounded-2xl glass-card">
              Contact Sales
            </Button>
          </div>
        </div>
      </GlassCard>
    </section>
  );
}
