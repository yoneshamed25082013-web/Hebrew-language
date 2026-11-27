import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LearningHeader } from "@/components/learning-header";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "سُلَّم المعرفة — إنشاء حساب وتسجيل الدخول" },
    { name: "description", content: "أنشئ حسابك في سُلَّم المعرفة لتحفظ نجومك ودرجتك في تمارين العبرية." },
    { property: "og:title", content: "سُلَّم المعرفة — حسابي" },
    { property: "og:description", content: "سجّل الدخول لتتابع التعلّم وتحفظ نقاطك." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AuthPage,
});

const GOOGLE_G = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true); setMsg("");
    if (mode === "up") {
      const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
      setMsg(error ? "تعذّر إنشاء الحساب: تأكّد من البريد وأن كلمة المرور ٦ أحرف على الأقل." : "تم إنشاء الحساب! افتح بريدك واضغط رابط التأكيد، ثم سجّل الدخول.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMsg("البريد أو كلمة المرور غير صحيحة، أو لم تؤكّد بريدك بعد.");
      else { setBusy(false); return navigate({ to: "/" }); }
    }
    setBusy(false);
  };

  const google = async () => {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) return setMsg("تعذّر الدخول بحساب Google.");
    if (result.redirected) return;
    navigate({ to: "/" });
  };

  return <main className="min-h-screen bg-background"><LearningHeader title="حسابي" />
    <div className="mx-auto max-w-md px-5 py-10">
      <h1 className="mb-2 text-3xl font-extrabold">{mode === "in" ? "تسجيل الدخول" : "إنشاء حساب جديد"}</h1>
      <p className="mb-6 text-muted-foreground">لكل طالب حسابه الخاص، وتُحفظ فيه نجومه ودرجته.</p>
      <Button variant="secondary" asChild className="mb-5 h-12 w-full"><Link to="/">المتابعة بدون تسجيل الدخول</Link></Button>
      <Button type="button" variant="outline" onClick={google} className="mb-5 h-12 w-full gap-3 border-[#747775] bg-[#FFFFFF] text-[#1F1F1F] hover:bg-[#F2F2F2]">{GOOGLE_G}المتابعة بحساب Google</Button>
      <div className="mb-5 text-center text-sm text-muted-foreground">أو بالبريد الإلكتروني</div>
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
        <Input type="email" required dir="ltr" placeholder="البريد الإلكتروني" aria-label="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" />
        <Input type="password" required minLength={6} dir="ltr" placeholder="كلمة المرور" aria-label="كلمة المرور" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12" />
        <Button type="submit" disabled={busy} className="h-12 w-full">{mode === "in" ? "دخول" : "إنشاء الحساب"}</Button>
      </form>
      {msg && <p aria-live="polite" className="mt-4 font-bold">{msg}</p>}
      <button type="button" className="mt-6 text-sm text-primary underline" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }}>{mode === "in" ? "ليس لديك حساب؟ أنشئ حسابًا" : "لديك حساب؟ سجّل الدخول"}</button>
    </div></main>;
}
