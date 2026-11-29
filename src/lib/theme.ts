export type Mode = "light" | "dark";
export type Palette = "aubergine" | "pine" | "ink";

export const PALETTES: { id: Palette; label: string; swatch: string; accent: string }[] = [
  { id: "aubergine", label: "Aubergine & Antique Rose", swatch: "#302438", accent: "#A66F75" },
  { id: "pine", label: "Deep Pine & Copper", swatch: "#193A35", accent: "#AD7655" },
  { id: "ink", label: "Ink Blue & Citrine", swatch: "#202C45", accent: "#B2A34A" },
];

export const MODE_KEY = "portfolio-mode";
export const PALETTE_KEY = "portfolio-palette";
export const isPalette = (v: unknown): v is Palette => PALETTES.some((p) => p.id === v);

export function applyTheme(mode: Mode, palette: Palette) {
  const el = document.documentElement;
  el.classList.toggle("dark", mode === "dark");
  el.dataset["palette"] = palette;
}

export const themeInitScript = `(function(){try{var m=localStorage.getItem('${MODE_KEY}');var p=localStorage.getItem('${PALETTE_KEY}');if(['aubergine','pine','ink'].indexOf(p)<0)p='aubergine';if(m==='dark')document.documentElement.classList.add('dark');document.documentElement.dataset.palette=p;}catch(e){}})();`;
