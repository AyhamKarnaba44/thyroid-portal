export type ActivityAction = "edit" | "add" | "delete" | "review";

export interface ActivityLogEntry {
  id: string;
  userName: string;
  action: ActivityAction;
  target: string;
  timestamp: string;
}

const hoursAgo = (n: number) => new Date(Date.now() - n * 3600000).toISOString();

export const mockActivityLog: ActivityLogEntry[] = [
  { id: "act-1", userName: "أحمد محمد", action: "edit", target: "مقال: أعراض الغدة الدرقية...", timestamp: hoursAgo(1) },
  { id: "act-2", userName: "سارة أحمد", action: "add", target: "تصنيف جديد: التوعية الصحية", timestamp: hoursAgo(3) },
  { id: "act-3", userName: "خالد عبدالله", action: "delete", target: "تعليق مسيء", timestamp: hoursAgo(5) },
  { id: "act-4", userName: "طبيب زائر", action: "review", target: "مقال: ضغط الدم والغدة الدرقية...", timestamp: hoursAgo(8) },
  { id: "act-5", userName: "سارة أحمد", action: "edit", target: "مرض: قصور الغدة الدرقية", timestamp: hoursAgo(12) },
];

/** Mock 7-day reader engagement trend (arbitrary but plausible shape). */
export const mockEngagementTrend = [
  { day: "السبت", value: 120 },
  { day: "الأحد", value: 210 },
  { day: "الإثنين", value: 340 },
  { day: "الثلاثاء", value: 300 },
  { day: "الأربعاء", value: 260 },
  { day: "الخميس", value: 180 },
  { day: "الجمعة", value: 420 },
];
