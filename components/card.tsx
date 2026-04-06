import { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-calm backdrop-blur",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
