import type { FAQItem, AdminUser } from "@/types";

export const mockFAQs: FAQItem[] = [
  {
    id: "faq-1",
    question: "ما هي الغدة الدرقية وما وظيفتها؟",
    answer:
      "الغدة الدرقية هي غدة صغيرة على شكل فراشة تقع في مقدمة الرقبة، وتفرز هرمونات تنظم عملية الأيض في الجسم وتؤثر على معدل ضربات القلب ودرجة حرارة الجسم والطاقة.",
    order: 1,
  },
  {
    id: "faq-2",
    question: "هل اضطرابات الغدة الدرقية وراثية؟",
    answer:
      "بعض اضطرابات الغدة الدرقية، خاصة أمراض المناعة الذاتية مثل هاشيموتو وجريفز، لها استعداد وراثي، لكن العوامل البيئية تلعب دوراً مهماً أيضاً في ظهورها.",
    order: 2,
  },
  {
    id: "faq-3",
    question: "متى يجب مراجعة الطبيب؟",
    answer:
      "يُنصح بمراجعة الطبيب عند ملاحظة أعراض مستمرة مثل التعب الشديد، تغير غير مبرر في الوزن، أو أي تورم في منطقة الرقبة.",
    order: 3,
  },
];

export const mockAdminUsers: AdminUser[] = [
  { id: "usr-1", name: "د. سارة أحمد", email: "sara@daraqiya.example", role: "admin" },
  { id: "usr-2", name: "د. خالد محمود", email: "khaled@daraqiya.example", role: "editor" },
];
