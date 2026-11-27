import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, ArrowRight, Languages } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export function LearningHeader({ title, hebrewQuick }: { title?: string; hebrewQuick?: boolean }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setEmail(s?.user?.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  const signOut = async () => { await supabase.auth.signOut(); navigate({ to: "/auth", replace: true }); };
  return <header className="border-b border-border bg-card"><div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-5">
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <Link to="/" className="flex items-center gap-3 font-extrabold text-primary"><BookOpen size={27}/><span className="text-xl">سُلَّم المعرفة</span></Link>
      {hebrewQuick && <Button variant="outline" size="sm" asChild className="gap-1.5"><Link to="/hebrew"><Languages size={15}/>اللغة العبرية</Link></Button>}
    </div>
    <div className="flex items-center gap-2">
      {title && <Button variant="ghost" asChild><Link to="/"><ArrowRight size={16}/>الرئيسية</Link></Button>}
      {email
        ? <><span className="hidden text-sm text-muted-foreground sm:block" dir="ltr">{email}</span><Button variant="outline" onClick={signOut}>تسجيل الخروج</Button></>
        : <Button asChild><Link to="/auth">تسجيل الدخول</Link></Button>}
    </div>
  </div></header>;
}
