import {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

const sharedClassName =
  "mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-tide focus:outline-none focus:ring-2 focus:ring-tide/30";

export function Field({
  label,
  hint,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  return (
    <label className="block text-sm text-white/80">
      <span>{label}</span>
      {hint ? <span className="mt-1 block text-xs text-mist">{hint}</span> : null}
      <input className={cn(sharedClassName, className)} {...props} />
    </label>
  );
}

export function SelectField({
  label,
  hint,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm text-white/80">
      <span>{label}</span>
      {hint ? <span className="mt-1 block text-xs text-mist">{hint}</span> : null}
      <select className={cn(sharedClassName, className)} {...props}>
        {children}
      </select>
    </label>
  );
}

export function TextAreaField({
  label,
  hint,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string }) {
  return (
    <label className="block text-sm text-white/80">
      <span>{label}</span>
      {hint ? <span className="mt-1 block text-xs text-mist">{hint}</span> : null}
      <textarea className={cn(sharedClassName, "min-h-28 resize-none", className)} {...props} />
    </label>
  );
}
