import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LearningHeader } from "@/components/learning-header";
import { supabase } from "@/integrations/supabase/client";
import { readGuestProgress, saveGuestProgress } from "@/lib/guest-progress";
import { MAX_LEVEL, LEVEL_NAMES, check, earnedStars, generate, type HebrewQuestion } from "@/lib/hebrew";

export const Route = createFileRoute("/vocabulary")({
  head: () => ({
    meta: [
      { title: "سُلَّم المعرفة — تعلّم اللغة العبرية للصف الثامن" },
      { name: "description", content: "تدرّب على اللغة العبرية خطوة بخطوة: مفردات جديدة وقواعد اللغة، والأسئلة تصعب كلما تقدّمت، مع مساعد يحلّ معك." },
      { property: "og:title", content: "سُلَّم المعرفة — تعلّم اللغة العبرية" },
      { property: "og:description", content: "أسئلة متدرّجة في مفردات وقواعد اللغة العبرية مع تصحيح فوري وحلّ خطوة بخطوة، والواجهة كلها بالعربية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

const PER_LEVEL = 3;

function Home() {
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [stars, setStars] = useState(0);
  const [q, setQ] = useState<HebrewQuestion | null>(null);
  const [val, setVal] = useState("");
  const [status, setStatus] = useState<"idle" | "right" | "wrong">("idle");
  const [shownSteps, setShownSteps] = useState(0);
  const [hint, setHint] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) {
        const guest = readGuestProgress();
        const l = Math.min(guest.level, MAX_LEVEL);
        setLevel(l); setStars(guest.stars); setQ(generate(l)); setReady(true);
        return;
      }
      const { data } = await supabase.from("progress").select("level, stars").eq("user_id", u.user.id).maybeSingle();
      const l = Math.min(data?.level || 1, MAX_LEVEL);
      setLevel(l);
      setStars(data?.stars || 0);
      setQ(generate(l));
      setUserId(u.user.id); setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!userId) { saveGuestProgress({ level, stars }); return; }
    void supabase.from("progress").upsert({ user_id: userId, level, stars, updated_at: new Date().toISOString() });
  }, [userId, level, stars, ready]);

  const next = (l = level) => { setQ(generate(l)); setVal(""); setStatus("idle"); setShownSteps(0); setHint(false); };

  const submit = () => {
    if (!q || !val.trim() || status === "right") return;
    if (check(q, val)) {
      setStatus("right");
      setStars((s) => s + earnedStars(hint, shownSteps));
      setStreak((s) => s + 1);
    } else setStatus("wrong");
  };

  const goNext = () => {
    if (streak >= PER_LEVEL && level < MAX_LEVEL) { setLevel(level + 1); setStreak(0); next(level + 1); }
    else next();
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <LearningHeader title="الثروة اللغوية" />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-primary">سُلَّم المعرفة</h1>
            <p className="text-muted-foreground">اللغة العبرية للصف الثامن — مفردات وقواعد، درجة درجة</p>
          </div>
          <div className="rounded-full bg-accent px-4 py-2 font-bold text-accent-foreground">⭐ {stars}</div>
        </header>

        <section className="mb-6 rounded-2xl border border-border bg-card p-4">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-bold">الدرجة {level} من {MAX_LEVEL}: {LEVEL_NAMES[level]}</span>
            <span className="text-muted-foreground">{Math.min(streak, PER_LEVEL)} / {PER_LEVEL} للصعود</span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: MAX_LEVEL }, (_, i) => (
              <div key={i} className={`h-3 flex-1 rounded-full ${i < level ? "bg-primary" : "bg-muted"}`} />
            ))}
          </div>
        </section>

        {q && (
          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <p className="mb-5 text-xl font-bold leading-relaxed">{q.text}</p>
            <div className="flex gap-2">
              <Input dir="rtl" value={val} disabled={status === "right"}
                onChange={(e) => { setVal(e.target.value); if (status === "wrong") setStatus("idle"); }}
                onKeyDown={(e) => e.key === "Enter" && (status === "right" ? goNext() : submit())}
                placeholder="اكتب الجواب بالعربية" className="h-12 text-center text-lg" />
              {status === "right"
                ? <Button className="h-12 px-6" onClick={goNext}>{streak >= PER_LEVEL && level < MAX_LEVEL ? "اصعد للدرجة التالية ⬆" : "السؤال التالي"}</Button>
                : <Button className="h-12 px-6" onClick={submit}>تحقّق</Button>}
            </div>

            {status === "right" && <p className="mt-4 rounded-lg bg-success/15 p-3 font-bold text-success">✔ إجابة صحيحة! أحسنت.</p>}
            {status === "wrong" && <p className="mt-4 rounded-lg bg-destructive/10 p-3 font-bold text-destructive">✘ ليست صحيحة. حاول مرة أخرى أو اطلب مساعدة.</p>}

            <div className="mt-6 rounded-xl bg-secondary p-4">
              <p className="mb-3 font-bold">🤖 المساعد</p>
              {hint && <p className="mb-3">💡 {q.hint}</p>}
              {shownSteps > 0 && (
                <ol className="mb-3 space-y-2">
                  {q.steps.slice(0, shownSteps).map((s, i) => (
                    <li key={i} className="rounded-lg bg-card p-2"><b>الخطوة {i + 1}:</b> <span dir="auto">{s}</span></li>
                  ))}
                </ol>
              )}
              <div className="flex flex-wrap gap-2">
                {!hint && <Button variant="outline" disabled={status === "right"} onClick={() => setHint(true)}>أعطني تلميحًا ⭐⭐</Button>}
                {hint && shownSteps < q.steps.length && (
                  <Button variant="outline" disabled={status === "right"} onClick={() => setShownSteps(shownSteps + 1)}>
                    {shownSteps === 0 ? "الخطوة الأولى ⭐" : "الخطوة الثانية"}
                  </Button>
                )}
              </div>
              <p className="mt-3 text-sm font-bold" aria-live="polite">نجوم هذا السؤال: {earnedStars(hint, shownSteps)}</p>
            </div>
          </section>
        )}
        <button className="mt-6 text-sm text-muted-foreground underline" onClick={() => { setLevel(1); setStreak(0); setStars(0); next(1); }}>ابدأ من جديد</button>
      </div>
    </main>
  );
}
