import { describe, expect, it } from "vitest";
import { MAX_LEVEL, answerHelp, check, earnedStars, generate } from "./hebrew";

describe("hebrew topic", () => {
  it("reveals the first Arabic answer letter for the hint", () => {
    expect(answerHelp(["تفاحة", "تفاح"]).hint).toContain("«ت»");
    expect(answerHelp(["1", "واحد"]).hint).toContain("«و»");
  });

  it("reveals the second answer letter at the first step", () => {
    expect(answerHelp(["تُفّاحة"]).steps[0]).toContain("«ف»");
  });

  it("reveals every accepted answer at the second step", () => {
    const help = answerHelp(["كيكة", "كعكة", "حلوى"]);
    for (const answer of ["كيكة", "كعكة", "حلوى"]) expect(help.steps[1]).toContain(answer);
  });

  it("awards two stars with a hint", () => { expect(earnedStars(true, 0)).toBe(2); });
  it("awards one star with the first step", () => { expect(earnedStars(true, 1)).toBe(1); });
  it("awards zero stars after the full answer", () => { expect(earnedStars(true, 2)).toBe(0); });
  it("keeps three stars without assistance", () => { expect(earnedStars(false, 0)).toBe(3); });
  it("generates a question for every level", () => {
    for (let l = 1; l <= MAX_LEVEL; l++) {
      const q = generate(l);
      expect(q.text.length).toBeGreaterThan(5);
      expect(q.accepted.length).toBeGreaterThan(0);
      expect(q.steps.length).toBe(2);
    }
  });

  it("accepts the correct Arabic answer", () => {
    const q = generate(1);
    expect(check(q, q.accepted[0]!)).toBe(true);
  });

  it("rejects a wrong answer", () => {
    expect(check(generate(1), "برتقالة")).toBe(false);
    expect(check(generate(1), "")).toBe(false);
  });

  it("normalizes hamza, taa marbuta and diacritics", () => {
    // قاعدة: الإملاء القريب مقبول (أ/إ/آ، ة/ه، الحركات)
    expect(check({ level: 1, text: "", accepted: ["ماء"], hint: "", steps: [] }, "ماءً")).toBe(true);
    expect(check({ level: 1, text: "", accepted: ["تفاحة"], hint: "", steps: [] }, "تفاحه")).toBe(true);
  });

  it("accepts numeric and word answers for the numbers level", () => {
    const q = generate(10);
    const numericItem = q.accepted[0]!;
    if (/^[0-9]+$/.test(numericItem)) {
      expect(check(q, numericItem)).toBe(true);
      const word = q.accepted.find((a) => !/^[0-9]+$/.test(a));
      if (word) expect(check(q, word)).toBe(true);
    }
    expect(check(q, "منو")).toBe(false);
  });

  it("accepts any listed alternative for sentences", () => {
    const q = { level: 9, text: "", accepted: ["الشباك مفتوح", "النافذة مفتوحة"], hint: "", steps: [] };
    expect(check(q, "الشباك مفتوح")).toBe(true);
    expect(check(q, "النافذة مفتوحة")).toBe(true);
    expect(check(q, "الباب مغلق")).toBe(false);
  });
});
