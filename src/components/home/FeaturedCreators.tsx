import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Star, Zap, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Creator {
  id: string;
  name: string;
  role: string;
  price: number;
  location: string;
  rating: number;
  followers: string;
  imageUrl: string;
  tags: string[];
  badges: string[];
}

const featuredCreators: Creator[] = [
  {
    id: "1",
    name: "Sydney St-Aubin",
    role: "Micro-Influencer / Ugc Creator",
    price: 150,
    location: "Whitby, ON, CA",
    rating: 4.9,
    followers: "4.5k",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["Ugc Creator"],
    badges: ["Top Creator", "Responds Fast"],
  },
  {
    id: "2",
    name: "Nia Treasure",
    role: "Vibrant, Positive Creator Wit...",
    price: 50,
    location: "Bath, BAS, GB",
    rating: 5.0,
    followers: "6.7k",
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["TikTok"],
    badges: ["Top Creator"],
  },
  {
    id: "3",
    name: "Mia Basoglu",
    role: "Full Time Content Creator & M...",
    price: 150,
    location: "San Diego, CA, US",
    rating: 4.9,
    followers: "UGC",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["UGC"],
    badges: ["Top Creator", "Responds Fast"],
  },
  {
    id: "4",
    name: "Kevin Cuenca",
    role: "Emmy Award-Winning Tv Reporte...",
    price: 250,
    location: "Los Angeles, CA, US",
    rating: 5.0,
    followers: "UGC",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["UGC"],
    badges: ["Top Creator"],
  },
];

export const instagramCreators: Creator[] = [
  {
    id: "ig-1",
    name: "Shelby Hunstad",
    role: "Beauty, Lifestyle, And Fashio...",
    price: 600,
    location: "Los Angeles, CA, US",
    rating: 5.0,
    followers: "43.0k",
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["Instagram"],
    badges: [],
  },
  {
    id: "ig-2",
    name: "Jake Jackson",
    role: "Fitness/Lifestyle Content Cre...",
    price: 150,
    location: "Gold Coast, QLD, AU",
    rating: 5.0,
    followers: "19.1k",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["Instagram"],
    badges: ["Top Creator"],
  },
  {
    id: "ig-3",
    name: "Michael Swigunski",
    role: "#1 Bestselling Author & Entre...",
    price: 497,
    location: "Saint Louis, MO, US",
    rating: 5.0,
    followers: "116.9k",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["Instagram"],
    badges: ["Top Creator", "Responds Fast"],
  },
  {
    id: "ig-4",
    name: "Mila",
    role: "Food And Fitness Content Crea...",
    price: 300,
    location: "Toronto, ON, CA",
    rating: 5.0,
    followers: "47.1k",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["Instagram"],
    badges: ["Top Creator", "Responds Fast"],
  },
];

export const youtubeCreators: Creator[] = [
  {
    id: "yt-1",
    name: "David Tech",
    role: "Tech Reviewer & Software Dev...",
    price: 800,
    location: "Austin, TX, US",
    rating: 4.8,
    followers: "120k",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["YouTube"],
    badges: ["Top Creator"],
  },
  {
    id: "yt-2",
    name: "Sarah's Kitchen",
    role: "Cooking & Recipes Creator...",
    price: 350,
    location: "New York, NY, US",
    rating: 4.9,
    followers: "85k",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["YouTube"],
    badges: ["Responds Fast"],
  },
  {
    id: "yt-3",
    name: "Marcus Vlogs",
    role: "Travel Vlogger & Cinematic...",
    price: 450,
    location: "London, UK",
    rating: 5.0,
    followers: "230k",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["YouTube"],
    badges: ["Top Creator", "Responds Fast"],
  },
  {
    id: "yt-4",
    name: "Fit with Emma",
    role: "Fitness Instructor & Wellness...",
    price: 400,
    location: "Sydney, NSW, AU",
    rating: 4.9,
    followers: "95k",
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?dpr=2&h=250&w=250&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tags: ["YouTube"],
    badges: [],
  },
];

interface CreatorSectionProps {
  title: string;
  subtitle: string;
  creators: Creator[];
}

function CreatorSection({ title, subtitle, creators }: CreatorSectionProps) {
  return (
    <section className="py-8 md:py-12 bg-background border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-outfit text-foreground mb-2">{title}</h2>
            <p className="text-muted-foreground">{subtitle}</p>
          </div>
          <Link href="/discovery" className="text-sm font-semibold hover:text-primary transition-colors flex items-center">
            See All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator) => (
            <div key={creator.id} className="group flex flex-col cursor-pointer">
              {/* Card Image Container */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-4 border border-border/50 bg-secondary/20">
                {/* Image */}
                <Image
                  src={creator.imageUrl}
                  alt={creator.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* Top Badges overlay */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-2 z-10">
                  {creator.badges.includes("Top Creator") && (
                    <Badge variant="secondary" className="bg-black/70 hover:bg-black/90 text-white backdrop-blur-md border-transparent text-xs py-1 px-2.5 rounded-md flex items-center gap-1.5 font-medium">
                      <Star className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
                      Top Creator
                    </Badge>
                  )}
                  {creator.badges.includes("Responds Fast") && (
                    <Badge variant="secondary" className="bg-black/70 hover:bg-black/90 text-white backdrop-blur-md border-transparent text-xs py-1 px-2.5 rounded-md flex items-center gap-1.5 font-medium">
                      <Zap className="w-3.5 h-3.5 text-green-400 fill-green-400" />
                      Responds Fast
                    </Badge>
                  )}
                </div>

                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                
                {/* Bottom Info overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-col items-start z-20 gap-1.5">
                  <div className="bg-white/95 hover:bg-white text-black text-[10px] py-0.5 px-2 rounded-md font-bold flex items-center gap-1 shadow-sm transition-colors">
                    {creator.tags.includes("TikTok") ? (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-0.5">
                        <path d="M19.589 6.686a4.793 4.793 0 0 1-3.97-1.535 4.783 4.783 0 0 1-1.144-3.15H10.6v14.453a3.3 3.3 0 1 1-3.3-3.3c.4 0 .783.072 1.139.202V9.389c-.368-.05-.745-.076-1.139-.076a7.276 7.276 0 1 0 7.276 7.276V10.15a8.775 8.775 0 0 0 4.954 1.48v-3.923a4.773 4.773 0 0 1-1.94-.967z" fill="currentColor"/>
                      </svg>
                    ) : creator.tags.includes("Instagram") ? (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-0.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    ) : creator.tags.includes("YouTube") ? (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-0.5"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                    ) : creator.tags.includes("UGC") || creator.tags.includes("Ugc Creator") ? (
                       <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-0.5"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>
                    ) : (
                      <Clock className="w-3 h-3 text-black mr-0.5" />
                    )}
                    {creator.followers}
                  </div>
                  
                  <div className="text-white font-bold text-[15px] leading-tight flex items-center gap-1.5 drop-shadow-lg">
                    {creator.name}
                    <span className="flex items-center text-xs font-bold text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-0.5" />
                      {creator.rating}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Meta Info */}
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h3 className="text-sm font-medium text-foreground line-clamp-1">{creator.role}</h3>
                  <span className="font-bold text-foreground shrink-0">${creator.price}</span>
                </div>
                <p className="text-xs text-muted-foreground">{creator.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedCreators() {
  return <CreatorSection title="Featured" subtitle="Hire top influencers across all platforms" creators={featuredCreators} />;
}

export function InstagramCreators() {
  return <CreatorSection title="Instagram" subtitle="Hire Instagram influencers" creators={instagramCreators} />;
}

export function YoutubeCreators() {
  return <CreatorSection title="YouTube" subtitle="Hire YouTube creators" creators={youtubeCreators} />;
}
