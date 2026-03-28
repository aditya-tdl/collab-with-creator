import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { caseStudiesData } from "@/components/home/CaseStudies";
import { notFound } from "next/navigation";

export default async function SingleCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudiesData.find(s => s.slug === slug);
  
  if (!study) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          href="/" 
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
        
        <article className="space-y-12">
          <header className="space-y-6">
            <div className="inline-flex items-center px-3 py-1 bg-yellow-400 text-black text-sm font-bold rounded-full mb-4">
              Case Study
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-outfit text-foreground leading-tight tracking-tight">
              {study.title}
            </h1>
          </header>
          
          <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-border/50">
            <Image 
              src={study.image}
              alt={study.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          </div>
          
          <div className="prose prose-invert prose-lg max-w-none text-muted-foreground pt-4 pb-8 space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold font-outfit text-foreground mb-4">The Challenge</h2>
              <p className="leading-relaxed">
                When {study.title.split(' ')[0]} approached us, they were looking for a way to scale their influencer marketing efforts without dramatically increasing their internal headcount. They needed a reliable way to source, vet, and collaborate with high-quality creators quickly, securely, and within an unpredictable timeline.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold font-outfit text-foreground mb-4">The Solution</h2>
              <p className="leading-relaxed">
                By leveraging our platform, they were able to set up targeted campaigns that automatically attracted relevant influencers perfectly suited for their niche. Our escrow system and built-in communication tools completely streamlined the entire workflow—from initial creative brief to the final invoice payment.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold font-outfit text-foreground mb-6">The Results</h2>
              <div className="bg-secondary/20 border border-border/50 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-yellow-400 shrink-0 mt-0.5" />
                  <p className="text-foreground"><strong className="text-white">50+ successful collaborations</strong> in the first month following their new campaign launch.</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-yellow-400 shrink-0 mt-0.5" />
                  <p className="text-foreground"><strong className="text-white">40% reduction in time spent</strong> managing communications, deliverables, and payments.</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-yellow-400 shrink-0 mt-0.5" />
                  <p className="text-foreground"><strong className="text-white">2.5x increase in engagement</strong> consistently delivered across their brand's primary social channels.</p>
                </div>
              </div>
            </section>
            
            <section className="mt-16 pt-8 border-t border-border/50">
              <div className="p-8 sm:p-12 bg-gradient-to-br from-secondary/30 to-background rounded-3xl border border-pink-500/20 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold font-outfit text-foreground mb-4 tracking-tight">Ready to see similar results?</h3>
                  <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                    Join thousands of competitive brands effortlessly growing their business with top creators inside Collab with Creator.
                  </p>
                  <Link href="/brand" className="inline-block px-10 py-4 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 hover:scale-105 transition-all shadow-lg shadow-yellow-400/20">
                    Get Started as a Brand
                  </Link>
                </div>
              </div>
            </section>

          </div>
        </article>
      </div>
    </main>
  );
}
