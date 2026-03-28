"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * ClientOnly component ensures that its children are only rendered on the client side.
 * This is useful for preventing hydration errors when children rely on client-side only state or APIs.
 */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null;
  }

  return <>{children}</>;
}
