"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { RegistrationForm } from "@/components/auth/RegistrationForm";
import { motion } from "framer-motion";

function RegisterContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") === "brand" ? "brand" : "creator_influencer";

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[80vh] pt-32 pb-12 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <RegistrationForm defaultRole={role} />
      </motion.div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    }>
      <RegisterContent />
    </Suspense>
  );
}
