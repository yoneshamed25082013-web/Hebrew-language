import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { readGuestProgress, saveGuestProgress } from "@/lib/guest-progress";
import { verbStars } from "@/lib/conjugation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LearningHeader } from "@/components/learning-header";
import { PARADIGMS, PRONOUNS, alternativesFor, checkVerb, formFor, grammarNote, pastPracticeNote, practiceForm, withoutNiqqud, pronounIndices, type Binyan, type Tense } from "@/lib/conjugation";

const HEBREW_TENSES: Record<Tense, string> = { past: "עָבָר", present: "הוֹוֶה", future: "עָתִיד", imperative: "צִוּוּי", infinitive: "שֵׁם פֹּעַל" };

export const Route = createFileRoute("/hebrew")({
  head: () => ({ meta: [
    { title: "سُلَّم المعرفة — تصريف الأفعال العبرية" },
    { name: "description", content: "تمارين تصريف الأفعال في بنيان قل ونفعال، مع الأزمنة والضمائر وجدول مشكول وشرح عربي." },
    { property: "og:title", content: "سُلَّم المعرفة — تصريف الأفعال العبرية" },
    { property: "og:description", content: "تدرّب على الماضي والحاضر والمستقبل والأمر والمصدر مع تصحيح الإجابة ومساعد عربي." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: HebrewPractice,
});

function HebrewPractice() {
  const [binyan, setBinyan] = useState<Binyan>("paal");
  const [tense, setTense] = useState<Tense>("past");
  const [root, setRoot] = useState("כ־ת־ב");
  const [pronoun, setPronoun] = useState(0);
  const [input, setInput] = useState("");
  const [strict, setStrict] = useState(false);
  const [status, setStatus] = useState<"idle" | "right" | "wrong">("idle");
  const [help, setHelp] = useState(0);
  const [table, setTable] = useState(false);
  const [stars, setStars] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { (async () => {
    setStars(readGuestProgress().verb_stars);
    const { data: u } = await supabase.auth.getUser(); if (!u.user) { setReady(true); return; }
    const { data } = await supabase.from("progress").select("verb_stars").eq("user_id", u.user.id).maybeSingle();
    setStars(data?.verb_stars ?? 0); setUserId(u.user.id); setReady(true);
  })(); }, []);
  const award = (n: number) => { const total = stars + n; setStars(total); if (!userId) saveGuestProgress({ verb_stars: total }); if (userId) void supabase.from("progress").upsert({ user_id: userId, verb_stars: total, updated_at: new Date().toISOString() }).then(({ error }) => { if (error) console.error("save stars", error.message); }); };
  const available = PARADIGMS.filter((p) => p.binyan === binyan);
  const paradigm = available.find((p) => p.root === root) ?? available[0];
  const indices = pronounIndices(tense);
  const currentPronoun = indices.includes(pronoun) ? pronoun : (indices[0] ?? 0);
  const clear = () => { setInput(""); setStatus("idle"); setHelp(0); };
  const label = (value: string) => tense === "past" ? withoutNiqqud(value) : value;
  if (!paradigm) return null;
  const submit = () => {
    if (!ready || !input.trim() || status === "right") return;
    const accepted = alternativesFor(paradigm, tense, currentPronoun);
    if (tense === "past") accepted.push(practiceForm(paradigm, tense, currentPronoun));
    const ok = checkVerb(input, accepted, strict); setStatus(ok ? "right" : "wrong"); if (ok) award(verbStars(help));
  };
  const next = () => {
    const position = indices.indexOf(currentPronoun);
    setPronoun(indices[(position + 1) % indices.length] ?? 0);
    clear();
  };
  const selectClass = "h-12 w-full rounded-md border border-input bg-background px-3 text-foreground";
  return <main className="min-h-screen bg-background">
    <LearningHeader title="اللغة العبرية" />
    <div className="mx-auto max-w-4xl px-5 py-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-extrabold">تصريف الأفعال العبرية</h1><div className="rounded-full bg-accent px-4 py-2 font-bold text-accent-foreground">⭐ {stars}</div></div>
      <div className="mb-8 grid gap-4 sm:grid-cols-2" lang="he" dir="rtl">
        <label className="space-y-2 font-bold"><span className="block">{label("בִּנְיָן")}</span><select className={selectClass} value={binyan} onChange={(e) => { setBinyan(e.target.value as Binyan); clear(); }}><option value="paal">{label("פָּעַל / קַל")}</option><option value="nifal">{label("נִפְעַל")}</option></select></label>
        <label className="space-y-2 font-bold"><span className="block">{label("זְמַן")}</span><select className={selectClass} value={tense} onChange={(e) => { setTense(e.target.value as Tense); clear(); }}>{Object.entries(HEBREW_TENSES).map(([value, name]) => <option key={value} value={value}>{label(name)}</option>)}</select></label>
        <label className="space-y-2 font-bold"><span className="block">{label("הַפֹּעַל וְהַשֹּׁרֶשׁ")}</span><select className={selectClass} value={paradigm.root} onChange={(e) => { setRoot(e.target.value); clear(); }}>{available.map((p) => <option key={p.root} value={p.root}>{label(formFor(p, "past", 3))} — {p.root}</option>)}</select></label>
        <label className="space-y-2 font-bold"><span className="block">{label("כִּנּוּי גּוּף")}</span><select className={selectClass} value={currentPronoun} onChange={(e) => { setPronoun(Number(e.target.value)); clear(); }}>{indices.map((i) => <option key={i} value={i}>{label(i === -1 ? "לְלֹא כִּנּוּי גּוּף" : PRONOUNS[i] ?? "")}</option>)}</select></label>
      </div>
      <section className="border-y border-border py-7">
        <h2 className="text-xl font-bold leading-loose" lang="he" dir="rtl">{label(tense === "infinitive" ? `כִּתְבוּ אֶת שֵׁם הַפֹּעַל שֶׁל «${formFor(paradigm, "past", 3)}».` : `הַטּוּ אֶת הַפֹּעַל «${formFor(paradigm, "past", 3)}» בִּזְמַן ${HEBREW_TENSES[tense]} עִם כִּנּוּי הַגּוּף «${PRONOUNS[currentPronoun]}».`)}</h2>
        {currentPronoun !== -1 && <p className="mt-3 text-2xl" lang="he" dir="rtl">{label(PRONOUNS[currentPronoun] ?? "")}</p>}
        <label className="my-5 flex items-center gap-2 text-sm"><input type="checkbox" checked={strict} onChange={(e) => { setStrict(e.target.checked); setStatus("idle"); }} />تدقيق التشكيل</label>
        <form className="flex flex-wrap gap-3" onSubmit={(e) => { e.preventDefault(); status === "right" ? next() : submit(); }}>
          <Input aria-label="الإجابة بالعبرية" placeholder="اكتب الفعل بالعبرية" dir="rtl" lang="he" className="h-12 min-w-0 flex-1 text-xl" disabled={status === "right"} value={input} onChange={(e) => { setInput(e.target.value); setStatus("idle"); }} />
          <Button type="submit" disabled={!ready} className="h-12">{status === "right" ? "السؤال التالي" : "تحقّق"}</Button>
        </form>
        <div aria-live="polite" className="mt-4 min-h-7 font-bold">{status === "right" ? <p className="text-primary">إجابة صحيحة! أحسنت. نجوم هذا السؤال: {verbStars(help)}</p> : status === "wrong" ? <p className="text-destructive">ليست صحيحة. حاول مجددًا أو اطلب مساعدة.</p> : null}</div>
      </section>
      <section className="py-6">
        <h2 className="mb-4 text-lg font-bold">المساعد</h2>
        {help > 0 && <p className="mb-4 leading-loose">{tense === "past" ? pastPracticeNote(paradigm) : grammarNote(binyan, tense)} {tense === "past" ? withoutNiqqud(paradigm.note ?? "") : paradigm.note}</p>}
        {help > 1 && <p className="mb-4 text-lg">الصيغة الصحيحة: <b lang="he" dir="rtl">{practiceForm(paradigm, tense, currentPronoun)}</b></p>}
        {help < 2 && <Button variant="outline" onClick={() => setHelp(help + 1)}>{help === 0 ? "اشرح لي القاعدة ⭐⭐" : "اعرض الحل (بلا نجوم)"}</Button>}
      </section>
      <Button variant="outline" aria-expanded={table} onClick={() => setTable(!table)}>{table ? "إخفاء جدول التصريف" : "جدول التصريف"}</Button>
      {table && <div className="mt-5 overflow-x-auto" lang="he" dir="rtl"><table className="w-full text-right"><thead><tr className="border-b border-border"><th className="p-3">{label("כִּנּוּי גּוּף")}</th><th className="p-3">{label(`הַפֹּעַל — ${HEBREW_TENSES[tense]}`)}</th></tr></thead><tbody>{indices.map((i) => <tr key={i} className="border-b border-border"><td className="p-3">{label(i === -1 ? "שֵׁם פֹּעַל" : PRONOUNS[i] ?? "")}</td><td className="p-3 text-xl" lang="he" dir="rtl">{practiceForm(paradigm, tense, i)}</td></tr>)}</tbody></table></div>}
    </div>
  </main>;
}