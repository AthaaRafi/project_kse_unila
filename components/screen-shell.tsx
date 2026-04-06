import Link from "next/link";
import { ReactNode } from "react";

import { BottomNav } from "@/components/bottom-nav";
import { LogoMark } from "@/components/logo-mark";
import { cn } from "@/lib/utils";

export function ScreenShell({
  title,
  subtitle,
  showNav = true,
  children,
  rightAction,
  compact = false,
}: {
  title: string;
  subtitle: string;
  showNav?: boolean;
  children: ReactNode;
  rightAction?: ReactNode;
  compact?: boolean;
}) {
  const logoHref = showNav ? "/home" : "/";

  return (
    <main className="min-h-screen bg-screen-glow px-4 pb-36 pt-6">
      <div className={cn("mx-auto max-w-md", compact && "max-w-sm")}>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <Link href={logoHref} className="inline-block">
              <LogoMark />
            </Link>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.3em] text-mist">Mobile MVP</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">{title}</h1>
              <p className="mt-2 max-w-sm text-sm leading-6 text-mist">{subtitle}</p>
            </div>
          </div>
          {rightAction}
        </div>
        <div className="space-y-4">{children}</div>
      </div>
      {showNav ? <BottomNav /> : null}
    </main>
  );
}
