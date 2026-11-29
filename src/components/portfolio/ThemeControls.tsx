import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { applyTheme, MODE_KEY, PALETTE_KEY, type Mode } from "@/lib/theme";

export function ThemeControls() {
  const [mode, setMode] = useState<Mode>("light");
  useEffect(() => {
    const saved = localStorage.getItem(MODE_KEY);
    const initial: Mode = saved === "dark" ? "dark" : "light";
    setMode(initial);
    applyTheme(initial, "aubergine");
    localStorage.setItem(PALETTE_KEY, "aubergine");
  }, []);
  const toggle = () => {
    const next: Mode = mode === "dark" ? "light" : "dark";
    setMode(next);
    localStorage.setItem(MODE_KEY, next);
    applyTheme(next, "aubergine");
  };
  return <button onClick={toggle} aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={mode === "dark" ? "Light mode" : "Dark mode"} className="theme-toggle"><span>{mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</span><span className="hidden sm:inline">{mode === "dark" ? "Light" : "Dark"}</span></button>;
}
