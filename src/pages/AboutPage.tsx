import { ShieldCheck, Users, BookOpen } from "lucide-react";

const points = [
  { icon: ShieldCheck, title: "معلومات موثوقة", desc: "نراجع كل محتوى مع أطباء مختصين في الغدد الصماء لضمان الدقة العلمية." },
  { icon: Users, title: "بالعربية الفصحى المبسطة", desc: "نترجم المصطلحات الطبية المعقدة إلى لغة يفهمها كل قارئ عربي." },
  { icon: BookOpen, title: "محتوى محدث باستمرار", desc: "نتابع أحدث الأبحاث والإرشادات الطبية العالمية حول أمراض الغدة الدرقية." },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[800px] px-4 py-10 md:px-8">
      <h1 className="text-headline-lg font-bold text-on-surface">من نحن</h1>
      <p className="mt-4 text-body-lg leading-relaxed text-on-surface-variant">
        "درقية" هي المنصة التعليمية الأولى المتخصصة في أمراض الغدة الدرقية في العالم العربي. نهدف إلى تمكين
        المرضى والمهتمين بالصحة من فهم أمراض الغدة الدرقية وأعراضها من خلال محتوى طبي دقيق وموثوق ومبسّط.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {points.map((p) => (
          <div key={p.title} className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-6">
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
              <p.icon className="h-5 w-5" />
            </span>
            <h3 className="text-body-lg font-semibold text-on-surface">{p.title}</h3>
            <p className="mt-1 text-body-md text-on-surface-variant">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
