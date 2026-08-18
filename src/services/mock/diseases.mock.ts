import type { Disease } from "@/types";

const now = new Date().toISOString();

export const mockDiseases: Disease[] = [
  {
    id: "dis-1",
    name: "مرض هاشيموتو",
    nameEn: "Hashimoto's disease",
    slug: "hashimoto",
    summary: "اضطراب مناعي ذاتي يهاجم فيه الجهاز المناعي الغدة الدرقية، وهو السبب الأكثر شيوعاً لقصور الغدة الدرقية.",
    description:
      "اضطراب مناعي ذاتي يهاجم فيه الجهاز المناعي الغدة الدرقية، وهو السبب الأكثر شيوعاً لقصور الغدة الدرقية. يتطور المرض تدريجياً على مدى سنوات وقد لا تظهر أعراضه إلا بعد تلف كبير في أنسجة الغدة.",
    category: "autoimmune",
    iconName: "shield-alert",
    relatedSymptomIds: ["sym-3", "sym-6"],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "dis-2",
    name: "فرط نشاط الغدة الدرقية",
    nameEn: "Hyperthyroidism",
    slug: "hyperthyroidism",
    summary: "إنتاج مفرط لهرمونات الغدة الدرقية، مما يسرع عملية الأيض ويسبب فقدان الوزن غير المبرر وسرعة ضربات القلب.",
    description:
      "إنتاج مفرط لهرمونات الغدة الدرقية، مما يسرع عملية الأيض ويسبب فقدان الوزن غير المبرر وسرعة ضربات القلب وزيادة التوتر.",
    category: "hyperthyroidism",
    iconName: "trending-up",
    relatedSymptomIds: ["sym-1", "sym-5"],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "dis-3",
    name: "قصور الغدة الدرقية",
    nameEn: "Hypothyroidism",
    slug: "hypothyroidism",
    summary: "حالة لا تنتج فيها الغدة الدرقية ما يكفي من الهرمونات، مما يؤدي إلى تباطؤ وظائف الجسم والشعور بالإرهاق وزيادة الوزن.",
    description:
      "حالة لا تنتج فيها الغدة الدرقية ما يكفي من الهرمونات، مما يؤدي إلى تباطؤ وظائف الجسم والشعور بالإرهاق وزيادة الوزن.",
    category: "hypothyroidism",
    iconName: "trending-down",
    relatedSymptomIds: ["sym-2", "sym-4"],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "dis-4",
    name: "مرض جريفز",
    nameEn: "Graves' disease",
    slug: "graves",
    summary: "اضطراب مناعي يسبب فرط نشاط الغدة الدرقية، وغالباً ما يترافق مع بروز العينين (جحوظ).",
    description:
      "اضطراب مناعي يسبب فرط نشاط الغدة الدرقية، وغالباً ما يترافق مع بروز العينين (جحوظ). يعتبر من أشهر أسباب فرط نشاط الغدة الدرقية.",
    category: "autoimmune",
    iconName: "eye",
    relatedSymptomIds: ["sym-1"],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "dis-5",
    name: "عقيدات الغدة الدرقية",
    nameEn: "Thyroid Nodules",
    slug: "nodules",
    summary: "كتل صلبة أو مليئة بالسوائل تتشكل داخل الغدة الدرقية، معظمها حميد ولكن بعضها قد يتطلب تدخلاً طبياً.",
    description:
      "كتل صلبة أو مليئة بالسوائل تتشكل داخل الغدة الدرقية، معظمها حميد ولكن بعضها قد يتطلب تدخلاً طبياً وفحوصات دقيقة لاستبعاد الأورام.",
    category: "nodules",
    iconName: "scatter-chart",
    relatedSymptomIds: [],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "dis-6",
    name: "تضخم الغدة الدرقية (الدراق)",
    nameEn: "Goiter",
    slug: "goiter",
    summary: "تضخم غير طبيعي في حجم الغدة الدرقية، قد يكون مصحوباً بتغيرات في وظيفة الغدة أو يكون مجرد تضخم حميد.",
    description:
      "تضخم غير طبيعي في حجم الغدة الدرقية. لا يعني بالضرورة وجود خلل في عمل الغدة، فقد يكون مصحوباً بإفراز طبيعي أو زائد أو ناقص للهرمونات.",
    category: "other",
    iconName: "activity",
    relatedSymptomIds: [],
    createdAt: now,
    updatedAt: now,
  },
];
