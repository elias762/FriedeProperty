"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import {
  LayoutDashboard,
  BarChart3,
  TrendingUp,
  Building2,
  Settings,
  User,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/market", label: "Market Analysis", icon: BarChart3 },
  { href: "/investment", label: "Investment", icon: TrendingUp },
  { href: "/portfolio", label: "Our Villas", icon: Building2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-white border-r border-stone-200/80 flex flex-col z-50">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-stone-100">
        <Logo className="text-brand" size="small" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-brand/10 text-brand"
                  : "text-stone-400 hover:bg-stone-50 hover:text-stone-600"
              }`}
            >
              <item.icon size={20} strokeWidth={1.8} />
              <span className="tracking-wide">{item.label}</span>
              {isActive && (
                <ChevronRight size={14} className="ml-auto opacity-60" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-3 py-3 border-t border-stone-100 space-y-1">
        <a
          href="https://www.friede-property.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-stone-400 hover:bg-stone-50 hover:text-stone-600 transition-all w-full"
        >
          <ExternalLink size={18} strokeWidth={1.8} />
          <span>friede-property.com</span>
        </a>
        <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-stone-400 hover:bg-stone-50 hover:text-stone-600 transition-all w-full">
          <Settings size={18} strokeWidth={1.8} />
          <span>Settings</span>
        </button>
      </div>

      {/* User */}
      <div className="px-4 py-4 border-t border-stone-100">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-full bg-brand/10 flex items-center justify-center">
            <User size={16} className="text-brand" strokeWidth={1.8} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-stone-600 truncate">Investor Demo</p>
            <p className="text-xs text-stone-400 truncate">Villa Owner</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
