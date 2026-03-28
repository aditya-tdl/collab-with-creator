"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowUpRight, 
  Wallet,
  Clock,
  Download,
  Landmark,
  TrendingUp,
  BarChart3
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const transactions = [
  {
    id: "TRX-9482",
    brand: "Lumina Skincare",
    amount: "+$250.00",
    date: "Mar 15, 2026",
    status: "cleared",
    type: "Project Payout",
    logo: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=100&h=100&fit=crop"
  },
  {
    id: "TRX-9480",
    brand: "TechNova Audio",
    amount: "+$150.00",
    date: "Mar 12, 2026",
    status: "pending",
    type: "Project Payout",
    logo: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=100&h=100&fit=crop"
  },
  {
    id: "TRX-9475",
    brand: "Collab with Creator Platform",
    amount: "-$800.00",
    date: "Mar 01, 2026",
    status: "withdrawn",
    type: "Bank Withdrawal",
    icon: Landmark
  },
  {
    id: "TRX-9460",
    brand: "Aura Home",
    amount: "+$400.00",
    date: "Feb 28, 2026",
    status: "cleared",
    type: "Project Payout",
    logo: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=100&h=100&fit=crop"
  },
  {
    id: "TRX-9452",
    brand: "FitLife Supplements",
    amount: "+$300.00",
    date: "Feb 15, 2026",
    status: "cleared",
    type: "Project Payout",
    logo: "https://images.unsplash.com/photo-1594882645126-14020914d58d?w=100&h=100&fit=crop"
  }
];

const statusStyles = {
  cleared: "bg-green-500/10 text-green-500 border-green-500/20",
  pending: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  withdrawn: "bg-blue-500/10 text-blue-500 border-blue-500/20",
};

export default function EarningsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit tracking-tight">Earnings</h1>
          <p className="text-muted-foreground mt-1">Track your revenue, manage payouts, and analyze growth.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="glass-card border-white/10 rounded-xl h-11 px-5 transition-colors hover:bg-white/10">
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-black rounded-xl h-11 px-6 shadow-xl shadow-primary/20 font-bold transition-all">
            <Landmark className="mr-2 h-4 w-4" /> Withdraw Funds
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-8 border-primary/30 bg-primary/5 hover:border-primary/50 transition-colors shadow-2xl shadow-primary/5 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 h-32 w-32 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 rounded-2xl bg-primary/20 text-primary shadow-inner-light">
              <Wallet className="h-6 w-6" />
            </div>
            <Badge className="bg-green-500/20 text-green-500 border-none font-bold py-1 px-3 rounded-full">
              <ArrowUpRight className="h-3 w-3 mr-1" /> +12%
            </Badge>
          </div>
          <div className="relative z-10">
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Available to Withdraw</p>
            <h2 className="text-4xl sm:text-5xl font-bold font-outfit text-white tracking-tight">$1,240.00</h2>
          </div>
        </GlassCard>

        <GlassCard className="p-8 hover:bg-white/[0.04] transition-colors border-white/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500 border border-orange-500/10 shadow-inner-light">
              <Clock className="h-6 w-6" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Pending Clearance</p>
            <h2 className="text-4xl font-bold font-outfit text-white tracking-tight">$150.00</h2>
            <p className="text-xs text-muted-foreground mt-2 font-medium">Clears in approx. 3-5 days</p>
          </div>
        </GlassCard>

        <GlassCard className="p-8 hover:bg-white/[0.04] transition-colors border-white/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-white/10 text-white shadow-inner-light">
              <TrendingUp className="h-6 w-6" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Earned (All Time)</p>
            <h2 className="text-4xl font-bold font-outfit text-white tracking-tight">$8,450.00</h2>
            <p className="text-xs text-muted-foreground mt-2 font-medium">Over 24 completed projects</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-outfit">Revenue Overview</h3>
            <select className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm outline-none focus:border-primary hover:border-white/20 transition-colors appearance-none cursor-pointer">
              <option>This Year</option>
              <option>Last 6 Months</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <GlassCard className="p-8 h-[350px] flex flex-col items-center justify-center relative overflow-hidden group border-white/10">
            {/* Visual mockup of a graph area */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent bottom-0 h-1/2 opacity-30 pointer-events-none" />
            
            {/* Grid lines */}
            <div className="absolute inset-x-0 inset-y-8 w-full h-[calc(100%-4rem)] flex flex-col justify-between px-8 pointer-events-none">
              {[1,2,3,4,5].map(i => <div key={i} className="w-full h-px bg-white/5" />)}
            </div>

            <div className="relative z-10 flex flex-col items-center text-center opacity-60 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/5">
              <div className="p-4 rounded-full bg-primary/20 mb-4 shadow-inner-light text-primary">
                <BarChart3 className="h-8 w-8" />
              </div>
              <p className="font-outfit font-bold text-lg">Interactive Chart Area</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">Integrate Recharts or similar library for detailed analytics.</p>
            </div>
          </GlassCard>
        </div>

        {/* Payment Methods */}
        <div className="space-y-6">
           <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-outfit">Payout Methods</h3>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 text-xs font-bold uppercase transition-colors">Add New</Button>
          </div>
          <GlassCard className="p-6 border-white/10 bg-black/20 hover:bg-black/30 transition-colors relative overflow-hidden">
            <div className="absolute -right-6 -top-6 h-28 w-28 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-center gap-5 mb-6">
              <div className="h-14 w-20 bg-white shadow-xl rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-blue-700 font-bold text-xl italic font-serif leading-none mt-1">PayPal</span>
              </div>
              <div className="relative z-10">
                <p className="font-bold text-white tracking-wide">jessica.c***@gmail.com</p>
                <div className="flex items-center mt-2">
                  <Badge variant="outline" className="text-[10px] px-2 py-0 border-primary/40 text-primary uppercase font-bold tracking-widest bg-primary/5">Primary</Badge>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 pt-4 border-t border-white/10 opacity-70">
              <div className="h-10 w-14 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
                <Landmark className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-sm">Bank ending in 4092</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 bg-secondary/10 border-primary/20 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <h4 className="font-bold mb-2">Next Auto-Payout</h4>
            <p className="text-sm text-muted-foreground">Your available balance will be processed on <span className="text-white font-medium block mt-1 text-base">April 1st, 2026</span></p>
          </GlassCard>
        </div>
      </div>

      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-outfit">Recent Transactions</h3>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white transition-colors">View All History</Button>
        </div>

        <GlassCard className="p-0 overflow-hidden border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-muted-foreground bg-black/40 border-b border-white/10">
                <tr>
                  <th className="px-6 py-5 font-bold tracking-wider">Transaction</th>
                  <th className="px-6 py-5 font-bold tracking-wider">Date</th>
                  <th className="px-6 py-5 font-bold tracking-wider">Type</th>
                  <th className="px-6 py-5 font-bold tracking-wider text-right">Amount</th>
                  <th className="px-6 py-5 font-bold tracking-wider text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-black/10">
                {transactions.map((trx, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={trx.id} 
                    className="hover:bg-white/[0.04] transition-colors group"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-11 w-11 rounded-full border border-white/10 overflow-hidden flex items-center justify-center bg-white/5 shadow-inner-light">
                          {trx.logo ? (
                            <Image src={trx.logo} alt={trx.brand} width={44} height={44} className="object-cover h-full w-full" />
                          ) : trx.icon ? (
                            <trx.icon className="h-5 w-5 text-muted-foreground group-hover:text-white transition-colors" />
                          ) : null}
                        </div>
                        <div>
                          <p className="font-bold text-white group-hover:text-primary transition-colors text-base">{trx.brand}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{trx.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-muted-foreground font-medium">{trx.date}</td>
                    <td className="px-6 py-5 text-muted-foreground">{trx.type}</td>
                    <td className="px-6 py-5 text-right">
                      <p className={cn("font-bold font-outfit text-lg tracking-tight", trx.amount.startsWith("+") ? "text-green-500" : "text-white")}>
                        {trx.amount}
                      </p>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <Badge variant="outline" className={cn("uppercase text-[10px] tracking-wider py-1 px-3 font-bold", statusStyles[trx.status as keyof typeof statusStyles])}>
                        {trx.status}
                      </Badge>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
