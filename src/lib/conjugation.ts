export type Binyan = "paal" | "nifal";
export type Tense = "past" | "present" | "future" | "imperative" | "infinitive";
export const TENSES: Record<Tense, string> = { past: "الماضي", present: "الحاضر", future: "المستقبل", imperative: "الأمر", infinitive: "المصدر" };
export const PRONOUNS = ["אֲנִי", "אַתָּה", "אַתְּ", "הוּא", "הִיא", "אֲנַחְנוּ", "אַתֶּם", "אַתֶּן", "הֵם", "הֵן"];
export const PRONOUN_MEANINGS = ["أنا", "أنتَ", "أنتِ", "هو", "هي", "نحن", "أنتم", "أنتن", "هم", "هن"];
type Paradigm = { root: string; meaning: string; binyan: Binyan; forms: Record<Tense, string[]>; note?: string };
// Curated paradigms: never infer weak-root niqqud by string substitution.
export const PARADIGMS: Paradigm[] = [
  { root: "כ־ת־ב", meaning: "كتب", binyan: "paal", forms: {
    past: ["כָּתַבְתִּי", "כָּתַבְתָּ", "כָּתַבְתְּ", "כָּתַב", "כָּתְבָה", "כָּתַבְנוּ", "כְּתַבְתֶּם", "כְּתַבְתֶּן", "כָּתְבוּ", "כָּתְבוּ"],
    present: ["כּוֹתֵב", "כּוֹתֵב", "כּוֹתֶבֶת", "כּוֹתֵב", "כּוֹתֶבֶת", "כּוֹתְבִים", "כּוֹתְבִים", "כּוֹתְבוֹת", "כּוֹתְבִים", "כּוֹתְבוֹת"],
    future: ["אֶכְתֹּב", "תִּכְתֹּב", "תִּכְתְּבִי", "יִכְתֹּב", "תִּכְתֹּב", "נִכְתֹּב", "תִּכְתְּבוּ", "תִּכְתֹּבְנָה", "יִכְתְּבוּ", "תִּכְתֹּבְנָה"],
    imperative: ["כְּתֹב", "כִּתְבִי", "כִּתְבוּ", "כְּתֹבְנָה"], infinitive: ["לִכְתֹּב"] } },
  { root: "ש־מ־ר", meaning: "حفظ / حرس", binyan: "paal", forms: {
    past: ["שָׁמַרְתִּי", "שָׁמַרְתָּ", "שָׁמַרְתְּ", "שָׁמַר", "שָׁמְרָה", "שָׁמַרְנוּ", "שְׁמַרְתֶּם", "שְׁמַרְתֶּן", "שָׁמְרוּ", "שָׁמְרוּ"],
    present: ["שׁוֹמֵר", "שׁוֹמֵר", "שׁוֹמֶרֶת", "שׁוֹמֵר", "שׁוֹמֶרֶת", "שׁוֹמְרִים", "שׁוֹמְרִים", "שׁוֹמְרוֹת", "שׁוֹמְרִים", "שׁוֹמְרוֹת"],
    future: ["אֶשְׁמֹר", "תִּשְׁמֹר", "תִּשְׁמְרִי", "יִשְׁמֹר", "תִּשְׁמֹר", "נִשְׁמֹר", "תִּשְׁמְרוּ", "תִּשְׁמֹרְנָה", "יִשְׁמְרוּ", "תִּשְׁמֹרְנָה"],
    imperative: ["שְׁמֹר", "שִׁמְרִי", "שִׁמְרוּ", "שְׁמֹרְנָה"], infinitive: ["לִשְׁמֹר"] } },
  { root: "א־כ־ל", meaning: "أكل", binyan: "paal", note: "الهمزة العبرية א حرف حلقي: لاحظ אֹכַל في المستقبل، وאֱכֹל في الأمر؛ لا نطبّق نمط كتب آليًا.", forms: {
    past: ["אָכַלְתִּי", "אָכַלְתָּ", "אָכַלְתְּ", "אָכַל", "אָכְלָה", "אָכַלְנוּ", "אֲכַלְתֶּם", "אֲכַלְתֶּן", "אָכְלוּ", "אָכְלוּ"],
    present: ["אוֹכֵל", "אוֹכֵל", "אוֹכֶלֶת", "אוֹכֵל", "אוֹכֶלֶת", "אוֹכְלִים", "אוֹכְלִים", "אוֹכְלוֹת", "אוֹכְלִים", "אוֹכְלוֹת"],
    future: ["אֹכַל", "תֹּאכַל", "תֹּאכְלִי", "יֹאכַל", "תֹּאכַל", "נֹאכַל", "תֹּאכְלוּ", "תֹּאכַלְנָה", "יֹאכְלוּ", "תֹּאכַלְנָה"],
    imperative: ["אֱכֹל", "אִכְלִי", "אִכְלוּ", "אֱכֹלְנָה"], infinitive: ["לֶאֱכֹל"] } },
  { root: "ק־ו־ם", meaning: "قام", binyan: "paal", note: "الجذر ק־ו־ם معتل أجوف؛ تختفي ו في بعض الصيغ: קָם، ويختلف عن الجذر الصحيح.", forms: {
    past: ["קַמְתִּי", "קַמְתָּ", "קַמְתְּ", "קָם", "קָמָה", "קַמְנוּ", "קַמְתֶּם", "קַמְתֶּן", "קָמוּ", "קָמוּ"],
    present: ["קָם", "קָם", "קָמָה", "קָם", "קָמָה", "קָמִים", "קָמִים", "קָמוֹת", "קָמִים", "קָמוֹת"],
    future: ["אָקוּם", "תָּקוּם", "תָּקוּמִי", "יָקוּם", "תָּקוּם", "נָקוּם", "תָּקוּמוּ", "תָּקֹמְנָה", "יָקוּמוּ", "תָּקֹמְנָה"],
    imperative: ["קוּם", "קוּמִי", "קוּמוּ", "קֹמְנָה"], infinitive: ["לָקוּם"] } },
  { root: "כ־ת־ב", meaning: "كُتب", binyan: "nifal", forms: {
    past: ["נִכְתַּבְתִּי", "נִכְתַּבְתָּ", "נִכְתַּבְתְּ", "נִכְתַּב", "נִכְתְּבָה", "נִכְתַּבְנוּ", "נִכְתַּבְתֶּם", "נִכְתַּבְתֶּן", "נִכְתְּבוּ", "נִכְתְּבוּ"],
    present: ["נִכְתָּב", "נִכְתָּב", "נִכְתֶּבֶת", "נִכְתָּב", "נִכְתֶּבֶת", "נִכְתָּבִים", "נִכְתָּבִים", "נִכְתָּבוֹת", "נִכְתָּבִים", "נִכְתָּבוֹת"],
    future: ["אֶכָּתֵב", "תִּכָּתֵב", "תִּכָּתְבִי", "יִכָּתֵב", "תִּכָּתֵב", "נִכָּתֵב", "תִּכָּתְבוּ", "תִּכָּתַבְנָה", "יִכָּתְבוּ", "תִּכָּתַבְנָה"],
    imperative: ["הִכָּתֵב", "הִכָּתְבִי", "הִכָּתְבוּ", "הִכָּתַבְנָה"], infinitive: ["לְהִכָּתֵב"] } },
  { root: "ש־מ־ר", meaning: "حُفظ / احتُرس", binyan: "nifal", forms: {
    past: ["נִשְׁמַרְתִּי", "נִשְׁמַרְתָּ", "נִשְׁמַרְתְּ", "נִשְׁמַר", "נִשְׁמְרָה", "נִשְׁמַרְנוּ", "נִשְׁמַרְתֶּם", "נִשְׁמַרְתֶּן", "נִשְׁמְרוּ", "נִשְׁמְרוּ"],
    present: ["נִשְׁמָר", "נִשְׁמָר", "נִשְׁמֶרֶת", "נִשְׁמָר", "נִשְׁמֶרֶת", "נִשְׁמָרִים", "נִשְׁמָרִים", "נִשְׁמָרוֹת", "נִשְׁמָרִים", "נִשְׁמָרוֹת"],
    future: ["אֶשָּׁמֵר", "תִּשָּׁמֵר", "תִּשָּׁמְרִי", "יִשָּׁמֵר", "תִּשָּׁמֵר", "נִשָּׁמֵר", "תִּשָּׁמְרוּ", "תִּשָּׁמַרְנָה", "יִשָּׁמְרוּ", "תִּשָּׁמַרְנָה"],
    imperative: ["הִשָּׁמֵר", "הִשָּׁמְרִי", "הִשָּׁמְרוּ", "הִשָּׁמַרְנָה"], infinitive: ["לְהִשָּׁמֵר"] } },
];
export function pronounIndices(tense: Tense) { return tense === "imperative" ? [1, 2, 6, 7] : tense === "infinitive" ? [-1] : [0,1,2,3,4,5,6,7,8,9]; }
export function formFor(paradigm: Paradigm, tense: Tense, pronoun: number) {
  const index = tense === "imperative" ? pronounIndices(tense).indexOf(pronoun) : tense === "infinitive" ? 0 : pronoun;
  return paradigm.forms[tense][index] ?? "";
}
export function alternativesFor(paradigm: Paradigm, tense: Tense, pronoun: number) {
  const answer = formFor(paradigm, tense, pronoun);
  // Modern Hebrew also uses masculine plural forms for feminine plural future / imperative.
  if ((tense === "future" && (pronoun === 7 || pronoun === 9)) || (tense === "imperative" && pronoun === 7)) {
    return [answer, formFor(paradigm, tense, pronoun === 9 ? 8 : 6)];
  }
  if (tense === "present" && (pronoun === 0 || pronoun === 5)) return [answer, formFor(paradigm, tense, pronoun === 0 ? 4 : 7)];
  return [answer];
}
export function withoutNiqqud(value: string): string {
  return value.normalize("NFD").replace(/[\u0591-\u05C7]/g, "");
}

// Filter existing marks only: never invent a vowel for a different binyan/root.
export function practiceForm(paradigm: Paradigm, tense: Tense, pronoun: number): string {
  const full = formFor(paradigm, tense, pronoun);
  if (tense !== "past") return full;
  const letters = full.normalize("NFD").match(/[\u05D0-\u05EA][\u0591-\u05C7]*/g) ?? [];
  return letters.map((cluster, i) => {
    const letter = cluster.charAt(0);
    const suffix = i === letters.length - 1 && letter === "ת";
    const mark = pronoun === 1 && suffix ? "\u05B8" : pronoun === 2 && suffix ? "\u05B0" : (pronoun === 8 || pronoun === 9) && i === 0 ? "\u05B8" : "";
    return letter + (mark && cluster.includes(mark) ? mark : "");
  }).join("");
}

export function pastPracticeNote(paradigm: Paradigm): string {
  const you = practiceForm(paradigm, "past", 1);
  const feminine = practiceForm(paradigm, "past", 2);
  const plural = practiceForm(paradigm, "past", 8);
  return `في الماضي مع أنتَ نُظهر القامتس تحت التاء الأخيرة: ${you}، ومع أنتِ نُظهر السكون تحت التاء الأخيرة: ${feminine}. مع هم وهن: ${plural}. ${paradigm.binyan === "nifal" ? "في نفعال لا نضع قامتس تحت النون؛ أول حرف هنا حركته حيريق في التشكيل الكامل." : "نُظهر القامتس الموجود تحت أول حرف من الفعل مع هم وهن، ونحذف باقي التشكيل."}`;
}
export function checkVerb(input: string, accepted: string[], strict = false) {
  const normalize = (s: string) => {
    const value = s.trim().normalize("NFD");
    return strict ? value : value.replace(/[\u0591-\u05C7]/g, "");
  };
  if (!input.trim()) return false;
  return accepted.some((a) => normalize(a) === normalize(input));
}
export function grammarNote(binyan: Binyan, tense: Tense): string {
  if (tense === "past") return "في الماضي، لاحقة أنتَ תָּ بالقامَتس، وأنتِ תְּ بالشِّڤا. في كتب مع هم/هن: כָּתְבוּ؛ القامَتس على أول حرف من الفعل، لا على الضمير. تتغيّر حركة وسط الجذر مع اللواحق.";
  if (binyan === "nifal" && tense === "present") return "نفعال في الحاضر: נִכְתָּב، والمؤنث נִכְתֶּבֶת بسِجول على الحرفين الأخيرين من الجذر. الجمع נִכְתָּבִים / נִכְתָּבוֹת.";
  if (binyan === "nifal" && tense === "future") return "في نفعال: حرف إيتان ثم قامَتس وداغِش في أول حرف من الجذر: יִכָּתֵב. مع أنا: אֶכָּתֵב، ومع أنتِ: תִּכָּתְבִי؛ تتغيّر الحركات بحسب اللاحقة.";
  if (tense === "imperative") return "الأمر للمخاطب فقط. في قل: כְּתֹב، כִּתְבִי، כִּתְבוּ، כְּתֹבְנָה. الحيريق في أنتِ وأنتم، وليس قاعدة عامة لأنتن. صيغة الجمع المذكر تُستعمل أيضًا للمؤنث في العبرية المعاصرة.";
  if (tense === "infinitive") return "المصدر שֵׁם פֹּעַל لا يتصرّف بحسب الضمير: לִכְתֹּב في قل، وלְהִכָּתֵב في نفعال.";
  if (tense === "present") return "الحاضر له أربع صيغ: مذكر، مؤنث، جمع مذكر وجمع مؤنث. أنا ونحن يقبلان صيغة المذكر أو المؤنث بحسب المتكلم.";
  return "حروف إيتان א، י، ת، נ تبدأ فعل المستقبل. هو يبدأ بـי، وهي بـת؛ لاحظ لاحقة י لأنتِ وוּ للجمع.";
}
/** Stars for a correct conjugation: 3 with no help, 2 after the rule, 0 after the solution. */
export function verbStars(help: number): number {
  return help >= 2 ? 0 : help === 1 ? 2 : 3;
}
