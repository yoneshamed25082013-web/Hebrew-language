import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Languages, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LearningHeader } from "@/components/learning-header";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import learning from "@/assets/learning.jpg";
import { readGuestProgress } from "@/lib/guest-progress";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "سُلَّم المعرفة — اختر مسارك للتعلّم" }, { name: "description", content: "مساحة تعليمية عربية للصف الثامن: تصريف الأفعال العبرية في قل ونفعال وثروة لغوية متدرّجة." }, { property: "og:title", content: "سُلَّم المعرفة — مسارات التعلّم" }, { property: "og:description", content: "اختر اللغة العبرية أو الثروة اللغوية وابدأ تدريبًا متدرّجًا مع مساعد عربي." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Home,
});
function Home() {
  const [total, setTotal] = useState<number | null>(null);
  useEffect(() => { (async () => {
    const guest = readGuestProgress(); setTotal(guest.stars + guest.verb_stars);
    const { data: u } = await supabase.auth.getUser(); if (!u.user) return;
    const { data } = await supabase.from("progress").select("stars, verb_stars").eq("user_id", u.user.id).maybeSingle();
    setTotal((data?.stars ?? 0) + (data?.verb_stars ?? 0));
  })(); }, []);
  return <main className="min-h-screen bg-background"><LearningHeader hebrewQuick/><div className="mx-auto max-w-4xl px-5 py-10 sm:py-14"><div className="mb-8 flex items-center gap-2 text-sm font-bold text-primary"><Sparkles size={17}/>للصف الثامن</div><h1 className="text-4xl font-extrabold leading-normal sm:text-5xl">سُلَّم المعرفة</h1><p className="mt-3 text-lg text-muted-foreground">كل خطوة، معرفة جديدة.</p>{total !== null && <div className="mt-5 inline-flex rounded-full bg-accent px-5 py-2 text-lg font-bold text-accent-foreground">مجموع نجومك: ⭐ {total}</div>}<img src={learning} alt="دفتر مفتوح وقلم وأشكال ورقية" width={1152} height={576} className="my-6 h-44 w-full object-contain sm:h-52"/><h2 className="mb-5 text-xl font-bold">ماذا سنتعلّم اليوم؟</h2><div className="space-y-4">{[{ to: "/hebrew" as const, title: "اللغة العبرية", note: "تصريف الأفعال والقواعد", detail: "بنيان فعال / قل · بنيان نفعال", icon: Languages, tone: "bg-secondary text-primary", num: "01" }, { to: "/vocabulary" as const, title: "الثروة اللغوية", note: "كلمات مألوفة، ومعانٍ جديدة", detail: "مفردات · جمل · تحديات الصف الثامن", icon: BookOpen, tone: "bg-accent/20 text-accent-foreground", num: "02" }].map((item) => <Button key={item.to} variant="outline" asChild className="h-auto w-full justify-start whitespace-normal rounded-lg border-border bg-card p-5 text-right transition-transform hover:-translate-y-0.5 sm:p-6"><Link to={item.to}><span className={`flex size-14 shrink-0 items-center justify-center rounded-lg ${item.tone}`}><item.icon size={28}/></span><span className="min-w-0 flex-1"><span className="mb-1 block text-xs text-muted-foreground">{item.num} / {item.note}</span><span className="block text-2xl font-extrabold">{item.title}</span><span className="mt-2 block text-sm font-normal text-muted-foreground">{item.detail}</span></span><ArrowLeft className="shrink-0 text-primary" size={23}/></Link></Button>)}</div><footer className="mt-10 border-t border-border pt-5 text-sm text-muted-foreground">رحلة معرفة، خطوة بخطوة.</footer></div></main>;
}