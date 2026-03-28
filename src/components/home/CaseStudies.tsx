import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import Link from "next/link";

export const caseStudiesData = [
  {
    slug: "techflow-fintech-launch",
    title: "TechFlow Launches New Fintech App With Instagram and YouTube Influencers on Collab with Creator",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop", 
  },
  {
    slug: "lumina-spring-collection",
    title: "Lumina Generates 50,000+ YouTube Impressions for New Spring Collection with Collab with Creator",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop",
  },
  {
    slug: "advertising-agency-autopilot",
    title: "Advertising Agency Gets 100+ Instagram Influencers Per Month on Autopilot with Collab with Creator",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop",
  }
];

const testimonials = [
  {
    title: "5 stars from a creator and a brand",
    text: "I've used Collab with Creator from both the Creator side and the Brand side! It is extremely user-friendly and has lead to some great relationships with creators/brands I wouldn't have been connected to otherwise. Love the platform!",
    author: "Layla - Influencer & Founder"
  },
  {
    title: "Best platform to connect with influencers",
    text: "Best platform to connect with influencers and content creators. I've signed up to many platforms, Collab with Creator is the easiest to use and gives the best results for my brand.",
    author: "Myriam - Founder of BBeyond"
  },
  {
    title: "Great way to generate content",
    text: "Been using Collab with Creator to generate content for our seasonal clothing lines. Super easy for us to search for relevant influencers and pay them. We save at least 10-20 hours a month on this.",
    author: "Courtney - Marketer"
  }
];

export function CaseStudies() {
  return (
    <section className="py-20 md:py-32 bg-background border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Case Studies Section */}
        <div className="mb-24">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-outfit text-foreground mb-12">
            Case Studies
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudiesData.map((study, idx) => (
              <Link 
                href={`/case-studies/${study.slug}`}
                key={idx} 
                className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-border/50 block"
              >
                <Image 
                  src={study.image} 
                  alt={study.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay to ensure text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                
                <div className="absolute bottom-0 left-0 w-full p-6 lg:p-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                  <p className="text-white font-medium text-lg leading-snug drop-shadow-md">
                    {study.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-24 md:mt-32">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-outfit text-foreground mb-16 max-w-4xl">
            330,000+ Brands Work With Influencers on Collab with Creator
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="flex flex-col space-y-6">
                {/* Large Theme-Colored Quote Icon */}
                <Quote className="w-12 h-12 text-yellow-400 rotate-180 opacity-90 drop-shadow-sm" />
                
                <div className="space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-foreground italic">
                    {testimonial.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {testimonial.text}
                  </p>
                </div>
                
                <div className="mt-auto pt-6">
                  <p className="text-foreground font-semibold italic text-sm">
                    {testimonial.author}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
