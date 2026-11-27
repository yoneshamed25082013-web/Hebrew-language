import { describe, expect, it } from "vitest";
import { PARADIGMS, practiceForm } from "./conjugation";

const paal = PARADIGMS.find((p) => p.binyan === "paal" && p.root === "כ־ת־ב");
const nifal = PARADIGMS.find((p) => p.binyan === "nifal" && p.root === "כ־ת־ב");
describe("partial past niqqud", () => {
  it("keeps only final tav qamats for masculine you", () => {
    if (!paal) throw new Error("Missing paradigm");
    expect(practiceForm(paal, "past", 1)).toBe("כתבתָ");
  });
  it("keeps only final tav sheva for feminine you", () => {
    if (!paal) throw new Error("Missing paradigm");
    expect(practiceForm(paal, "past", 2)).toBe("כתבתְ");
  });
  it.each([8, 9])("keeps only initial qamats for plural pronoun %i", (pronoun) => {
    if (!paal) throw new Error("Missing paradigm");
    expect(practiceForm(paal, "past", pronoun)).toBe("כָתבו");
  });
  it("removes all marks for other past pronouns", () => {
    if (!paal) throw new Error("Missing paradigm");
    expect(practiceForm(paal, "past", 0)).toBe("כתבתי");
  });
  it("does not invent initial qamats in nifal", () => {
    if (!nifal) throw new Error("Missing paradigm");
    expect(practiceForm(nifal, "past", 8)).toBe("נכתבו");
  });
});
import { verbStars } from "./conjugation";
import { test as t2, expect as e2 } from "vitest";
t2("verb stars: 3 no help, 2 after rule, 0 after solution", () => {
  e2(verbStars(0)).toBe(3); e2(verbStars(1)).toBe(2); e2(verbStars(2)).toBe(0);
});
