import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({ id, title, intro, children, className }: { id: string; title?: string; intro?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-24 border-t border-border py-20 md:py-24", className)}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          {title && <h2 className="text-2xl font-bold text-foreground md:text-3xl">{title}</h2>}
          {intro && <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{intro}</p>}
        </div>
        <div className={cn("mt-10", !title && "mt-6")}>{children}</div>
      </div>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("card-glow rounded-lg border border-border bg-card p-6 shadow-card", className)}>{children}</div>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">{children}</span>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed border-border px-6 py-8 text-sm text-muted-foreground">{children}</p>;
}

export function Field({ label, children }: { label: string; children?: ReactNode }) {
  if (!children || (Array.isArray(children) && children.length === 0)) return null;
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-highlight">{label}</p>
      <div className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((p) => (
        <li key={p} className="flex gap-3"><span className="mt-2.5 h-px w-3 shrink-0 bg-highlight" />{p}</li>
      ))}
    </ul>
  );
}

export function BtnLink({ href, children, variant = "primary", download }: { href: string; children: ReactNode; variant?: "primary" | "outline"; download?: boolean }) {
  return (
    <a
      href={href}
      download={download}
      className={cn(
        "inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "primary" ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-border text-foreground hover:border-highlight hover:text-highlight",
      )}
    >
      {children}
    </a>
  );
}
