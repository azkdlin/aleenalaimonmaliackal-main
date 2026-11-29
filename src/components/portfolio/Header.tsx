import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ThemeControls } from "./ThemeControls";
import { NAV_GROUPS, NAV_ITEMS } from "./nav";
import { PROFILE } from "@/lib/content";
import { cn } from "@/lib/utils";

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return active;
}

function Dropdown({ label, items, active }: { label: string; items: { id: string; label: string }[]; active: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isActive = items.some((i) => i.id === active);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        onClick={() => setOpen(!open)}
        onMouseEnter={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn("inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors hover:text-highlight", isActive ? "text-foreground font-medium" : "text-muted-foreground")}
      >
        {label} <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-1">
          <ul className="min-w-56 rounded-lg border border-border bg-popover p-1.5 shadow-card">
            {items.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} onClick={() => setOpen(false)} className={cn("block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent", active === i.id ? "text-highlight" : "text-popover-foreground")}>{i.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <a href="#home" aria-label={PROFILE.name} className="font-display text-sm font-bold tracking-tight text-foreground">{PROFILE.wordmark}</a>
        <nav className="hidden items-center lg:flex" aria-label="Main">
          {NAV_GROUPS.map((g) =>
            g.items.length === 1 ? (
              <a key={g.label} href={`#${g.items[0]!.id}`} className={cn("rounded-md px-3 py-2 text-sm transition-colors hover:text-highlight", active === g.items[0]!.id ? "font-medium text-foreground" : "text-muted-foreground")}>{g.label}</a>
            ) : (
              <Dropdown key={g.label} label={g.label} items={g.items} active={active} />
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeControls />
          <button className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background px-6 py-4 lg:hidden" aria-label="Mobile">
          {NAV_GROUPS.map((g) => (
            <div key={g.label} className="py-2">
              {g.items.length > 1 && <p className="eyebrow mb-1">{g.label}</p>}
              {g.items.map((i) => (
                <a key={i.id} href={`#${i.id}`} onClick={() => setOpen(false)} className={cn("block py-2 text-sm", active === i.id ? "text-highlight" : "text-foreground")}>{i.label}</a>
              ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
