"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-white/10 px-6 py-7 text-center text-sm text-gray-500">
      <p>
        © {currentYear ?? 2026} Anisha. All rights reserved.
      </p>
    </footer>
  );
}