"use client"; // Wajib karena pake useState & useEffect

import { useState, useEffect } from "react";

export default function RealTimeClock() {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    // Set waktu awal pas browser kelar loading
    setDate(new Date());

    // Update waktu setiap 1 detik (1000ms)
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);

    // Bersihin timer kalau pindah halaman (biar ga memori bocor)
    return () => clearInterval(timer);
  }, []);

  // Cegah error "Hydration Mismatch" (tunggu sampai date ada isinya)
  if (!date) return <p className="text-green-100 mt-1">Loading time...</p>;

  // Format Waktu Indonesia (ID) - WIB (Asia/Jakarta)
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long", // Senin
    year: "numeric", // 2025
    month: "long",   // Oktober
    day: "numeric",  // 31
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Asia/Jakarta", // Kunci biar tetep WIB walau dibuka di London
    timeZoneName: "short", // WIB
  }).format(date);

  return <p className="text-green-100 mt-1 text-sm font-medium">{formattedDate}</p>;
}