export const THEME = {
  light: {
    bg:           "#F5F4F0",
    bgCard:       "#FFFFFF",
    bgSidebar:    "#1A1F2E",
    bgSidebarHov: "#252B3B",
    border:       "#E8E6E0",
    borderDim:    "#F0EEE8",
    text:         "#1A1A2E",
    textMuted:    "#8A8FAA",
    textDim:      "#B8BCCC",
    textInv:      "#FFFFFF",
    textInvMuted: "rgba(255,255,255,0.55)",
    accent:       "#3E6BF5",
    accentHov:    "#2E5AE0",
    accentSoft:   "#EEF2FF",
    green:        "#16A96E",
    greenSoft:    "#E8F8F2",
    red:          "#E05252",
    redSoft:      "#FDEAEA",
    amber:        "#E8A020",
    amberSoft:    "#FEF6E7",
    purple:       "#8B5CF6",
    purpleSoft:   "#F0EBFF",
    teal:         "#0D9488",
    coral:        "#F97316",
    shadow:       "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.05)",
    shadowMd:     "0 4px 24px rgba(0,0,0,0.10)",
  },
  dark: {
    bg:           "#0D1117",
    bgCard:       "#161B27",
    bgSidebar:    "#0D1117",
    bgSidebarHov: "#1A2030",
    border:       "#252D3D",
    borderDim:    "#1D2535",
    text:         "#E6EDF8",
    textMuted:    "#6A7899",
    textDim:      "#3A4560",
    textInv:      "#FFFFFF",
    textInvMuted: "rgba(255,255,255,0.45)",
    accent:       "#5B8DEF",
    accentHov:    "#4A7ADE",
    accentSoft:   "#1A2545",
    green:        "#34D399",
    greenSoft:    "#0D2D22",
    red:          "#F87171",
    redSoft:      "#2D1010",
    amber:        "#FBBF24",
    amberSoft:    "#2D2010",
    purple:       "#A78BFA",
    purpleSoft:   "#1E1535",
    teal:         "#2DD4BF",
    coral:        "#FB923C",
    shadow:       "0 1px 3px rgba(0,0,0,0.3), 0 4px 16px rgba(0,0,0,0.25)",
    shadowMd:     "0 4px 24px rgba(0,0,0,0.4)",
  }
};

export const CAT_COLORS = {
  Software:  "#5B8DEF",
  Food:      "#FB923C",
  Transport: "#2DD4BF",
  Utilities: "#A78BFA",
  Education: "#FBBF24",
  Health:    "#34D399",
  Office:    "#F472B6",
  Income:    "#34D399",
};

export const fmt = (n, opts = {}) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0, ...opts }).format(Math.abs(n));

export const fmtDate = (d) => {
  const date = new Date(d + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};
