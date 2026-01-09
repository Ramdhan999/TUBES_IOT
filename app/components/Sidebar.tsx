"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Settings, History, Leaf } from "lucide-react";

// Ini daftar menu sesuai desain kamu
const menuItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Controls", href: "/controls", icon: Settings },
  { name: "History", href: "/history", icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 z-50">
      {/* Bagian Logo */}
      <div className="p-6 flex items-center gap-3">
        <Leaf className="w-8 h-8 text-green-500" />
        <span className="text-xl font-bold text-gray-800">Smart Aquaponic</span>
      </div>

      {/* Bagian Menu */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-green-100 text-green-600 font-semibold" // Kalau aktif jadi Hijau
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900" // Kalau enggak, jadi abu
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}