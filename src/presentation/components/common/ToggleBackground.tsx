"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, ReactNode } from "react";

export default function BackgroundToggle({
  children,
}: {
  children: ReactNode;
}) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // ✅ Neutral fallback (prevents hydration mismatch)
    return (
      <main className="min-h-screen flex flex-col transition-colors duration-500 bg-gray-100 text-black dark:bg-gray-900 dark:text-white">
        {children}
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen flex flex-col transition-colors duration-500 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {children}
    </main>
  );
}
