export interface GuestProgress {
  level: number;
  stars: number;
  verb_stars: number;
}

const KEY = "sullam-guest-progress";
const initial: GuestProgress = { level: 1, stars: 0, verb_stars: 0 };

export function readGuestProgress(): GuestProgress {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "null");
    const number = (v: unknown, fallback: number) => typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : fallback;
    return { level: Math.max(1, number(value?.level, 1)), stars: number(value?.stars, 0), verb_stars: number(value?.verb_stars, 0) };
  } catch {
    return { ...initial };
  }
}

export function saveGuestProgress(update: Partial<GuestProgress>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readGuestProgress(), ...update }));
  } catch {
    // Practice stays available when browser storage is blocked.
  }
}