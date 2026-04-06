"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useAppState } from "@/providers/app-state-provider";

export function BottomNav() {
  const pathname = usePathname();
  const { state } = useAppState();
  const copy = t(state.user.language);
  const items = [
    { href: "/home", label: copy.navHome },
    { href: "/book", label: copy.navBook },
    { href: "/qr", label: copy.navQr },
    { href: "/history", label: copy.navHistory },
    { href: "/profile", label: copy.navProfile },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md px-4 pb-5">
      <div className="grid grid-cols-5 rounded-[28px] border border-white/10 bg-slate-950/90 px-2 py-2 shadow-calm backdrop-blur">
        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/home" && pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-[20px] px-2 py-3 text-center text-[11px] font-medium transition",
                active ? "bg-tide text-slate-950" : "text-white/62 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
