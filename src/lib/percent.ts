export type Question = { level: number; text: string; answer: number; unit?: string; steps: string[]; hint: string };

const r = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const pick = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)] as T;
const fmt = (n: number) => String(Math.round(n * 100) / 100);

export const MAX_LEVEL = 10;

export const LEVEL_NAMES = [
  "", "نسبة سهلة من عدد", "نسبة من عدد", "كم بالمئة؟", "زيادة بنسبة مئوية", "تخفيض (خصم)",
  "إيجاد الكل من الجزء", "السعر الأصلي بعد الخصم", "نسبة التغيّر", "تغيّران متتاليان", "السعر قبل الزيادة",
];

export function generate(level: number): Question {
  switch (level) {
    case 1: {
      const p = pick([10, 25, 50]); const n = r(2, 20) * 20; const a = (p * n) / 100;
      return { level, text: `احسب ${p}% من ${n}`, answer: a, hint: `${p}% تعني ${p} من كل 100. اضرب العدد في ${p} ثم اقسم على 100.`,
        steps: [`${p}% = ${p}/100`, `${n} × ${p} ÷ 100`, `= ${n * p} ÷ 100 = ${a}`] };
    }
    case 2: {
      const p = pick([5, 12, 15, 20, 30, 35, 40, 60, 75]); const n = r(2, 30) * 20; const a = (p * n) / 100;
      return { level, text: `احسب ${p}% من ${n}`, answer: a, hint: "اضرب العدد في النسبة ثم اقسم على 100.",
        steps: [`${n} × ${p} = ${n * p}`, `${n * p} ÷ 100 = ${fmt(a)}`] };
    }
    case 3: {
      const b = pick([20, 25, 40, 50, 80, 200]); const p = pick([10, 20, 25, 40, 50, 60, 75]); const a = (b * p) / 100;
      return { level, text: `في صف ${b} طالبًا، ${a} منهم يحبون كرة القدم. ما النسبة المئوية لمحبي كرة القدم؟`, answer: p, unit: "%",
        hint: "اقسم الجزء على الكل ثم اضرب في 100.", steps: [`الجزء ÷ الكل = ${a} ÷ ${b}`, `= ${fmt(a / b)}`, `${fmt(a / b)} × 100 = ${p}%`] };
    }
    case 4: {
      const n = r(2, 20) * 50; const p = pick([10, 20, 25, 30, 40]); const inc = (n * p) / 100;
      return { level, text: `راتب عامل ${n} شيكل. ارتفع بنسبة ${p}%. كم الراتب الجديد؟`, answer: n + inc, unit: "₪",
        hint: `احسب ${p}% من ${n} ثم أضِفها إلى الراتب، أو اضرب في ${fmt(1 + p / 100)}.`,
        steps: [`الزيادة = ${n} × ${p} ÷ 100 = ${inc}`, `الراتب الجديد = ${n} + ${inc} = ${n + inc}`, `طريقة أخرى: ${n} × ${fmt(1 + p / 100)} = ${n + inc}`] };
    }
    case 5: {
      const n = r(2, 30) * 20; const p = pick([10, 15, 20, 25, 30, 50]); const d = (n * p) / 100;
      return { level, text: `قميص سعره ${n} شيكل، عليه خصم ${p}%. كم ستدفع؟`, answer: n - d, unit: "₪",
        hint: `احسب الخصم (${p}% من السعر) ثم اطرحه، أو اضرب في ${fmt(1 - p / 100)}.`,
        steps: [`الخصم = ${n} × ${p} ÷ 100 = ${fmt(d)}`, `السعر بعد الخصم = ${n} − ${fmt(d)} = ${fmt(n - d)}`] };
    }
    case 6: {
      const p = pick([10, 20, 25, 40, 50]); const whole = r(2, 20) * 20; const part = (whole * p) / 100;
      return { level, text: `العدد ${part} يساوي ${p}% من عدد ما. ما هو العدد؟`, answer: whole,
        hint: `سمِّ العدد x. إذن ${p}/100 × x = ${part}. حلّ المعادلة.`,
        steps: [`${p}/100 × x = ${part}`, `x = ${part} × 100 ÷ ${p}`, `x = ${part * 100} ÷ ${p} = ${whole}`] };
    }
    case 7: {
      const p = pick([10, 20, 25, 40, 50]); const orig = r(2, 20) * 40; const after = (orig * (100 - p)) / 100;
      return { level, text: `بعد خصم ${p}% صار سعر حذاء ${after} شيكل. ما كان سعره الأصلي؟`, answer: orig, unit: "₪",
        hint: `بعد الخصم بقي ${100 - p}% من السعر الأصلي. إذن ${after} = ${100 - p}% من السعر الأصلي.`,
        steps: [`السعر بعد الخصم = ${100 - p}% من السعر الأصلي`, `${fmt((100 - p) / 100)} × x = ${after}`, `x = ${after} ÷ ${fmt((100 - p) / 100)} = ${orig}`] };
    }
    case 8: {
      const oldV = pick([20, 40, 50, 80, 200, 250]); const p = pick([10, 20, 25, 50, -10, -20, -25, -50]); const newV = (oldV * (100 + p)) / 100;
      return { level, text: `تغيّر سعر منتج من ${oldV} إلى ${newV} شيكل. ما نسبة التغيّر؟ (اكتب عددًا سالبًا إذا كان انخفاضًا)`, answer: p, unit: "%",
        hint: "نسبة التغيّر = (الجديد − القديم) ÷ القديم × 100.",
        steps: [`الفرق = ${newV} − ${oldV} = ${newV - oldV}`, `${newV - oldV} ÷ ${oldV} = ${fmt((newV - oldV) / oldV)}`, `× 100 = ${p}%`] };
    }
    case 9: {
      const n = pick([100, 200, 400, 500, 1000]); const a = pick([10, 20, 25, 50]); const b = pick([10, 20, 50]);
      const m = (n * (100 + a)) / 100; const f = (m * (100 - b)) / 100;
      return { level, text: `سعر هاتف ${n} شيكل. ارتفع ${a}% ثم انخفض ${b}%. كم سعره النهائي؟`, answer: f, unit: "₪",
        hint: "انتبه: الخصم الثاني يُحسب من السعر الجديد، لا من السعر الأصلي!",
        steps: [`بعد الزيادة: ${n} × ${fmt(1 + a / 100)} = ${fmt(m)}`, `بعد الانخفاض: ${fmt(m)} × ${fmt(1 - b / 100)} = ${fmt(f)}`] };
    }
    default: {
      const p = pick([10, 20, 25, 50]); const orig = r(2, 20) * 40; const after = (orig * (100 + p)) / 100;
      return { level: 10, text: `بعد زيادة ${p}% صار ثمن تذكرة ${after} شيكل. كم كان الثمن قبل الزيادة؟`, answer: orig, unit: "₪",
        hint: `بعد الزيادة صار الثمن ${100 + p}% من الثمن الأصلي.`,
        steps: [`${fmt(1 + p / 100)} × x = ${after}`, `x = ${after} ÷ ${fmt(1 + p / 100)}`, `x = ${orig}`] };
    }
  }
}

export function check(q: Question, input: string): boolean {
  const v = parseFloat(input.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(",", ".").replace(/[%₪\s]/g, ""));
  return !isNaN(v) && Math.abs(v - q.answer) < 0.01;
}
