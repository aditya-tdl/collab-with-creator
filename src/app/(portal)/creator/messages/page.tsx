"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Send,
  Paperclip,
  MoreVertical,
  CheckCheck,
  Circle,
  Image as ImageIcon,
  ArrowLeft
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Mock Data
const contacts = [
  {
    id: 1,
    name: "Lumina Skincare",
    avatar: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=100&h=100&fit=crop",
    lastMessage: "That looks perfect! Let's proceed.",
    time: "10:42 AM",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "TechNova Audio",
    avatar: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=100&h=100&fit=crop",
    lastMessage: "Could you review the script?",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: "Aura Home",
    avatar: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=100&h=100&fit=crop",
    lastMessage: "Payment has been cleared.",
    time: "Mon",
    unread: 0,
    online: true,
  },
  {
    id: 4,
    name: "FitLife Supplements",
    avatar: "https://images.unsplash.com/photo-1594882645126-14020914d58d?w=100&h=100&fit=crop",
    lastMessage: "Can we get the analytics for the last reel?",
    time: "Mon",
    unread: 0,
    online: false,
  },
  {
    id: 5,
    name: "Nomad Apparel",
    avatar: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=100&h=100&fit=crop",
    lastMessage: "The new collection is on its way to you!",
    time: "Sun",
    unread: 1,
    online: true,
  },
  {
    id: 6,
    name: "Glow Beauty Cosmetics",
    avatar: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?w=100&h=100&fit=crop",
    lastMessage: "Are you available for a campaign next month?",
    time: "Sun",
    unread: 0,
    online: false,
  },
  {
    id: 7,
    name: "Peak Performance Gear",
    avatar: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=100&h=100&fit=crop",
    lastMessage: "Thanks for the incredible content!",
    time: "Last week",
    unread: 0,
    online: true,
  },
  {
    id: 8,
    name: "Urban Roast Coffee",
    avatar: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&h=100&fit=crop",
    lastMessage: "We'd love to sponsor your morning vlog.",
    time: "Last week",
    unread: 0,
    online: false,
  },
  {
    id: 9,
    name: "Wanderlust Luggage",
    avatar: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=100&fit=crop",
    lastMessage: "Have a safe flight! Don't forget to tag us.",
    time: "Last week",
    unread: 0,
    online: false,
  },
  {
    id: 10,
    name: "Zenith Watches",
    avatar: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=100&h=100&fit=crop",
    lastMessage: "Contract signed. Let's start the onboarding.",
    time: "2 weeks ago",
    unread: 0,
    online: true,
  }
];

const messages = [
  { id: 1, text: "Hi Jessica! We loved your recent skincare videos.", sender: "brand", time: "10:00 AM" },
  { id: 2, text: "Would you be interested in our Summer Glow campaign?", sender: "brand", time: "10:01 AM" },
  { id: 3, text: "Hi! Yes, I'd absolutely love to collaborate. What are the deliverables and timeline?", sender: "me", time: "10:15 AM" },
  { id: 4, text: "We're looking for one 15-30s TikTok video, by next Friday. Payout is $250.", sender: "brand", time: "10:20 AM" },
  { id: 5, text: "Sounds like a great fit. Can you send over the creative brief?", sender: "me", time: "10:35 AM" },
  { id: 6, text: "Just attached it. Let me know if you have any questions!", sender: "brand", time: "10:40 AM" },
  { id: 7, text: "That looks perfect! Let's proceed.", sender: "brand", time: "10:42 AM" },
];

export default function MessagesPage() {
  const [activeContact, setActiveContact] = useState(contacts[0]);
  const [message, setMessage] = useState("");
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-120px)] min-h-[600px] flex flex-col pb-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-outfit tracking-tight">Messages</h1>
        <p className="text-muted-foreground mt-1">Communicate directly with brands and manage collaborations.</p>
      </div>

      <div className="flex-1 overflow-hidden p-0 flex flex-col md:flex-row shadow-2xl glass-card rounded-[2rem] border border-white/10 relative">
        {/* Sidebar Contacts */}
        <div className={cn(
          "w-full md:w-80 lg:w-96 border-b md:border-b-0 md:border-r border-white/5 flex-col bg-black/20",
          isMobileChatOpen ? "hidden md:flex" : "flex"
        )}>
          <div className="p-4 border-b border-white/5">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10" />
              <Input
                placeholder="Search messages..."
                className="pl-10 h-11 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto hide-scrollbar p-2 space-y-1 max-h-[200px] md:max-h-full">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => {
                  setActiveContact(contact);
                  setIsMobileChatOpen(true);
                }}
                className={cn(
                  "w-full flex items-start gap-3 p-3 text-left rounded-xl transition-all duration-200",
                  activeContact.id === contact.id
                    ? "bg-primary/20 hover:bg-primary/20 border border-primary/20"
                    : "hover:bg-white/5 border border-transparent"
                )}
              >
                <div className="relative flex-shrink-0">
                  <div className="h-12 w-12 rounded-full overflow-hidden border border-white/10 relative">
                    <Image src={contact.avatar} alt={contact.name} fill className="object-cover" />
                  </div>
                  {contact.online && (
                    <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-bold font-outfit truncate pr-2">{contact.name}</h4>
                    <span className={cn("text-xs flex-shrink-0", contact.unread > 0 ? "text-primary font-bold" : "text-muted-foreground")}>
                      {contact.time}
                    </span>
                  </div>
                  <p className={cn("text-sm truncate", contact.unread > 0 ? "text-white font-medium" : "text-muted-foreground")}>
                    {contact.lastMessage}
                  </p>
                </div>
                {contact.unread > 0 && (
                  <div className="h-5 w-5 rounded-full bg-primary text-[10px] font-bold text-black flex items-center justify-center self-center flex-shrink-0 shadow-lg shadow-primary/20 mt-1">
                    {contact.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={cn(
          "flex-1 flex-col min-w-0 bg-secondary/5 relative",
          !isMobileChatOpen ? "hidden md:flex" : "flex"
        )}>
          {/* Chat Header */}
          <div className="h-[72px] border-b border-white/5 px-4 sm:px-6 flex items-center justify-between bg-black/20 flex-shrink-0">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileChatOpen(false)}
                className="md:hidden h-9 w-9 -ml-2 rounded-xl hover:bg-white/10 transition-colors"
                aria-label="Back to contacts"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="h-10 w-10 rounded-full overflow-hidden border border-white/10 relative">
                <Image src={activeContact.avatar} alt={activeContact.name} fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-bold font-outfit leading-none">{activeContact.name}</h3>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  {activeContact.online ? (
                    <><Circle className="h-2 w-2 text-green-500 fill-green-500 mr-1.5" /> Online</>
                  ) : (
                    "Offline"
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="hidden sm:flex glass-card border-white/10 rounded-xl h-9 hover:bg-white/10 hover:text-white transition-colors">
                View Project
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-white/10 transition-colors">
                <MoreVertical className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 hide-scrollbar flex flex-col">
            <div className="text-center mb-4">
              <Badge variant="outline" className="bg-white/5 border-white/10 text-muted-foreground px-3 py-1 font-normal text-xs">
                Today, 10:00 AM
              </Badge>
            </div>

            {messages.map((msg) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id}
                className={cn("flex", msg.sender === "me" ? "justify-end" : "justify-start")}
              >
                <div className={cn(
                  "max-w-[85%] lg:max-w-[70%] rounded-2xl px-5 py-3",
                  msg.sender === "me"
                    ? "bg-primary text-black rounded-br-sm shadow-xl shadow-primary/10"
                    : "bg-white/5 border border-white/10 text-foreground rounded-bl-sm backdrop-blur-sm"
                )}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <div className={cn(
                    "flex items-center justify-end mt-1.5 gap-1.5",
                    msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    <span className="text-[10px]">{msg.time}</span>
                    {msg.sender === "me" && <CheckCheck className="h-3 w-3" />}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/5 bg-black/20 flex-shrink-0">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl hover:bg-white/10 flex-shrink-0 text-muted-foreground transition-colors">
                <Paperclip className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl hover:bg-white/10 flex-shrink-0 text-muted-foreground hidden sm:flex transition-colors">
                <ImageIcon className="h-5 w-5" />
              </Button>
              <Input
                placeholder="Type your message..."
                className="flex-1 h-12 bg-white/[0.03] border-white/10 focus:border-primary/50 transition-all rounded-xl hover:bg-white/[0.05]"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && message.trim()) {
                    setMessage("");
                  }
                }}
              />
              <Button
                onClick={() => {
                  if (message.trim()) setMessage("");
                }}
                className={cn(
                  "h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300",
                  message.length > 0 ? "bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10"
                )}
              >
                <Send className="h-5 w-5 ml-0.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
