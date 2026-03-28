"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Briefcase,
  MessageSquare,
  User,
  Settings,
  HelpCircle,
  CreditCard,
  LogOut,
  BarChart3,
  Sparkles,
  ClipboardList,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface SidebarItemProps {
  href: string;
  icon: any;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ href, icon: Icon, label, active }: SidebarItemProps) => (
  <Link
    href={href}
    className={cn(
      "group flex items-center space-x-3 rounded-xl px-4 py-3 transition-all duration-200 hover:bg-primary/10",
      active ? "bg-primary/15 text-primary" : "text-muted-foreground"
    )}
  >
    <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", active && "text-primary")} />
    <span className="font-medium">{label}</span>
    {active && (
      <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
    )}
  </Link>
);

export function Sidebar({ type }: { type: "creator" | "brand" | "influencer" }) {
  const pathname = usePathname();

  const creatorItems = [
    { href: "/creator/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/creator/portfolio", icon: User, label: "My Portfolio" },
    { href: "/creator/pricing", icon: Sparkles, label: "Pricing Packages" },
    { href: "/creator/orders", icon: Briefcase, label: "Active Orders" },
    { href: "/creator/messages", icon: MessageSquare, label: "Messages" },
    { href: "/creator/earnings", icon: CreditCard, label: "Earnings" },
  ];

  const influencerItems = [
    { href: "/influencer/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/influencer/profile", icon: User, label: "My Profile" },
    { href: "/influencer/campaigns", icon: Briefcase, label: "Collaborations" },
    { href: "/influencer/messages", icon: MessageSquare, label: "Messages" },
    { href: "/influencer/analytics", icon: BarChart3, label: "Analytics" },
  ];

  const brandItems = [
    { href: "/brand/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/brand/discovery", icon: Briefcase, label: "Discover Creators" },
    { href: "/brand/orders", icon: ClipboardList, label: "Manage Orders" },
    { href: "/brand/campaigns", icon: Sparkles, label: "Campaigns" },
    { href: "/brand/messages", icon: MessageSquare, label: "Messages" },
    { href: "/brand/analytics", icon: BarChart3, label: "Analytics" },
  ];

  const items = type === "creator" ? creatorItems : type === "brand" ? brandItems : influencerItems;

  return (
    <aside className="fixed left-0 top-16 hidden h-[calc(100vh-64px)] w-64 border-r border-white/10 bg-background px-4 py-8 lg:block">
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-2">
          {items.map((item) => (
            <SidebarItem
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              active={pathname === item.href}
            />
          ))}
        </div>

        <div className="space-y-4 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between px-4 py-2">
            <span className="text-sm font-medium text-muted-foreground">Theme</span>
            {/* <ThemeToggle /> */}
          </div>
          <SidebarItem href="/settings" icon={Settings} label="Settings" />
          <SidebarItem href="/help" icon={HelpCircle} label="Help Center" />
          <button className="flex w-full items-center space-x-3 rounded-xl px-4 py-3 text-destructive transition-all hover:bg-destructive/10">
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
