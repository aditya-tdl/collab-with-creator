"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import {
  Mail,
  Lock,
  User,
  Building2,
  Globe,
  ArrowRight,
  Eye,
  EyeOff,
  Video,
  Star,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    fbAsyncInit: () => void;
    FB: any;
  }
}

type MainRole = "creator_influencer" | "brand";
type SubRole = "creator" | "influencer";

const SUB_ROLE_OPTIONS: { value: SubRole; label: string; icon: React.ReactNode; desc: string }[] = [
  {
    value: "creator",
    label: "Creator",
    icon: <Video className="h-4 w-4" />,
    desc: "Monetize your content & skills",
  },
  {
    value: "influencer",
    label: "Influencer",
    icon: <Star className="h-4 w-4" />,
    desc: "Collaborate with top brands",
  },
];

interface RegistrationFormProps {
  defaultRole?: MainRole;
}

export function RegistrationForm({ defaultRole = "creator_influencer" }: RegistrationFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mainRole, setMainRole] = useState<MainRole>(defaultRole);
  const [subRole, setSubRole] = useState<SubRole>("creator");

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    brandName: "",
    website: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.FB) {
      window.FB.init({
        appId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || "YOUR_APP_ID_HERE",
        cookie: true,
        xfbml: true,
        version: "v20.0",
      });
    } else if (typeof window !== "undefined") {
      window.fbAsyncInit = function () {
        window.FB.init({
          appId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || "YOUR_APP_ID_HERE",
          cookie: true,
          xfbml: true,
          version: "v20.0",
        });
      };
    }
  }, []);

  const handleFacebookLogin = () => {
    if (typeof window === "undefined" || !window.FB) {
      console.error("Facebook SDK not loaded.");
      return;
    }

    setIsLoading(true);
    window.FB.login(
      (response: any) => {
        if (response.authResponse) {
          console.log("Welcome! Fetching your information....");
          window.FB.api("/me", { fields: "name,email,picture" }, (userInfo: any) => {
            console.log("Facebook Login Success:", { authResponse: response.authResponse, userInfo });

            // NOTE: The access token from response.authResponse.accessToken should be sent to your backend.
            // App Secret is only used server-side to verify the token.

            setTimeout(() => {
              setIsLoading(false);
              const target = mainRole === "brand" ? "brand" : subRole;
              router.push(`/${target}/dashboard`);
            }, 800);
          });
        } else {
          console.log("User cancelled login or did not fully authorize.");
          setIsLoading(false);
        }
      },
      { scope: "public_profile,email" }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const target = mainRole === "brand" ? "brand" : subRole;
      router.push(`/${target}/dashboard`);
    }, 800);
  };

  const isBrand = mainRole === "brand";

  return (
    <div className="w-full max-w-md mx-auto">
      <Script
        id="facebook-jssdk"
        src="https://connect.facebook.net/en_US/sdk.js"
        strategy="lazyOnload"
        onLoad={() => {
          if (window.FB) {
            window.FB.init({
              appId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || "YOUR_APP_ID_HERE",
              cookie: true,
              xfbml: true,
              version: "v20.0",
            });
          }
        }}
      />
      {/* Main Role Switcher */}
      <div className="flex p-1 mb-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
        <button
          onClick={() => setMainRole("creator_influencer")}
          className={cn(
            "flex-1 py-2.5 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all duration-300",
            mainRole === "creator_influencer"
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
          )}
        >
          Creator & Influencer
        </button>
        <button
          onClick={() => setMainRole("brand")}
          className={cn(
            "flex-1 py-2.5 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all duration-300",
            mainRole === "brand"
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
          )}
        >
          Brand
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mainRole}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <GlassCard className="p-8 border-white/10 bg-background/40 backdrop-blur-xl shadow-2xl relative overflow-hidden group/card">
            {/* Top accent glow */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50 group-hover/card:opacity-100 transition-opacity" />

            {/* Header */}
            <div className="mb-6 text-center sm:text-left">
              <h2 className="text-2xl font-bold font-outfit mb-1 tracking-tight">
                {isBrand ? "Register Your Brand" : "Join as a Creator & Influencer"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {isBrand
                  ? "Find the perfect creators & influencers for your campaigns."
                  : "Start growing, creating, and earning on Collab with Creator."}
              </p>
            </div>

            {/* Sub-Role Selector for Creator/Influencer */}
            {/* {!isBrand && (
              <div className="grid grid-cols-2 gap-3 mb-8 p-1 bg-white/5 border border-white/5 rounded-2xl">
                {SUB_ROLE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSubRole(option.value)}
                    className={cn(
                      "flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 border",
                      subRole === option.value
                        ? "bg-primary/10 border-primary/50 text-white shadow-lg shadow-primary/5"
                        : "bg-transparent border-transparent text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg transition-colors",
                      subRole === option.value ? "bg-primary text-primary-foreground" : "bg-white/5"
                    )}>
                      {option.icon}
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-bold uppercase tracking-wider">{option.label}</div>
                      <div className="text-[10px] opacity-60 font-medium">{option.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            )} */}


            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-4">
                {/* Brand Name (brand only) */}
                {isBrand && (
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
                      Brand / Company Name
                    </Label>
                    <div className="relative group">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input
                        name="brandName"
                        placeholder="Your brand or company name"
                        className="pl-10 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl"
                        value={formData.brandName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Full Name */}
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
                    {isBrand ? "Contact Person Name" : "Full Name"}
                  </Label>
                  <div className="relative group">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                    <Input
                      name="name"
                      placeholder={isBrand ? "Your full name" : "Enter your full name"}
                      className="pl-10 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                {/* Username (Creators & Influencers only) */}
                {!isBrand && (
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
                      Username
                    </Label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium pr-1 border-r border-white/10 group-focus-within:text-primary group-focus-within:border-primary/30">
                        @
                      </div>
                      <Input
                        name="username"
                        placeholder="yourname"
                        className="pl-12 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl"
                        value={formData.username}
                        onChange={(e) => {
                          const val = e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, "");
                          setFormData(prev => ({ ...prev, username: val }));
                        }}
                        required
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground/50 ml-1">
                      Unique ID for your profile. Only lowercase letters, numbers, and underscores.
                    </p>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
                    Email Address
                  </Label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                    <Input
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      className="pl-10 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                {/* Website (brand only, optional) */}
                {isBrand && (
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
                      Website <span className="normal-case font-normal tracking-normal text-muted-foreground/40">(optional)</span>
                    </Label>
                    <div className="relative group">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input
                        name="website"
                        type="url"
                        placeholder="https://yourbrand.com"
                        className="pl-10 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl"
                        value={formData.website}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                )}

                {/* Password */}
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
                    Password
                  </Label>
                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                    <Input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimum 8 characters"
                      className="pl-10 pr-10 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all group active:scale-[0.98]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    Create Account{" "}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/5" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            {isBrand ? (
              <Button
                type="button"
                variant="outline"
                className="w-full h-12 rounded-xl border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:text-white transition-all font-bold group relative overflow-hidden"
                onClick={() => console.log("Google Sign In")}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <FcGoogle className="mr-2 h-7 w-7" />
                Sign up with Google
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-12 rounded-xl border-white/10 bg-white/[0.02] hover:bg-[#1877F2]/20 hover:border-[#1877F2]/50 hover:text-[#1877F2] transition-all font-bold group"
                  onClick={handleFacebookLogin}
                >
                  <FaFacebook className="mr-2 h-5 w-5 text-[#1877F2] group-hover:scale-110 transition-transform" />
                  Facebook
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full h-12 rounded-xl border-white/10 bg-white/[0.02] hover:bg-[#E1306C]/20 hover:border-[#E1306C]/50 hover:text-[#E1306C] transition-all font-bold group"
                  onClick={() => console.log("Instagram Sign In")}
                >
                  <FaInstagram className="mr-2 h-5 w-5 text-[#E1306C] group-hover:scale-110 transition-transform" />
                  Instagram
                </Button>
              </div>
            )}

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline font-bold">
                  Log in
                </Link>
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
