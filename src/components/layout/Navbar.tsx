"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Bell, Menu, User, LogOut, Settings } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const isCreator = pathname.includes("/creator");
  const isBrand = pathname.includes("/brand");
  const isInfluencer = pathname.includes("/influencer");

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-lg"
          >
            <span className="text-xl font-bold font-outfit uppercase">CC</span>
          </motion.div>
          <span className="hidden text-xl font-bold font-outfit tracking-tight sm:block whitespace-nowrap">
            Collab with <span className="text-primary lowercase italic opacity-80">Creator</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center space-x-8 md:flex">
          {!isCreator && !isBrand && !isInfluencer && (
            <>
              <Link href="/discovery" className="text-sm font-medium hover:text-primary transition-colors">
                Discover
              </Link>
              <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors">
                Pricing
              </Link>
              <div className="h-4 w-px bg-white/10 mx-2" />
              <div className="flex items-center space-x-2">
                <Link href="/register?role=creator">
                  <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-wider h-8">Creator</Button>
                </Link>
                <Link href="/register?role=influencer">
                  <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-wider h-8">Influencer</Button>
                </Link>
                <Link href="/register?role=brand">
                  <Button size="sm" className="text-[10px] font-bold uppercase tracking-wider h-8 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30">Brand</Button>
                </Link>
              </div>
            </>
          )}
          {isCreator && (
            <>
              <Link href="/creator/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link href="/creator/portfolio" className="text-sm font-medium hover:text-primary transition-colors">
                Portfolio
              </Link>
              <Link href="/creator/messages" className="text-sm font-medium hover:text-primary transition-colors">
                Messages
              </Link>
            </>
          )}
          {isBrand && (
            <>
              <Link href="/brand/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link href="/brand/discovery" className="text-sm font-medium hover:text-primary transition-colors">
                Find Creators
              </Link>
              <Link href="/brand/campaigns" className="text-sm font-medium hover:text-primary transition-colors">
                Campaigns
              </Link>
            </>
          )}
          {isInfluencer && (
            <>
              <Link href="/influencer/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link href="/influencer/profile" className="text-sm font-medium hover:text-primary transition-colors">
                Profile
              </Link>
              <Link href="/influencer/analytics" className="text-sm font-medium hover:text-primary transition-colors">
                Analytics
              </Link>
            </>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="h-9 rounded-full bg-secondary/50 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>

          {/* <ThemeToggle /> */}

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center space-x-2 focus:outline-none">
                <Avatar className="h-9 w-9 border border-primary/20">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 glass-card border-white/10">
              <DropdownMenuItem className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
