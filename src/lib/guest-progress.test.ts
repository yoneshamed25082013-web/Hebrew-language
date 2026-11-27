import { beforeEach, describe, expect, it } from "vitest";
import { readGuestProgress, saveGuestProgress } from "./guest-progress";

describe("Guest progress", () => {
  beforeEach(() => localStorage.clear());
  it("starts guests at level one with zero stars", () => {
    expect(readGuestProgress()).toEqual({ level: 1, stars: 0, verb_stars: 0 });
  });
  it("keeps both sections' stars and level on the device", () => {
    saveGuestProgress({ level: 2, stars: 5 });
    saveGuestProgress({ verb_stars: 3 });
    expect(readGuestProgress()).toEqual({ level: 2, stars: 5, verb_stars: 3 });
  });
});