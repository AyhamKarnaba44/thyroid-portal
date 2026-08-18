import { useState } from "react";
import { Search, Info } from "lucide-react";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";
import { SymptomCard } from "@/components/common/SymptomCard";
import { HeroMedicalArt } from "@/components/common/HeroMedicalArt";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import { useAsync } from "@/hooks/useAsync";
import { symptomsService } from "@/services/symptomsService";
import type { SymptomGroup } from "@/types";

const groupLabels: Record<SymptomGroup, string> = {
  energy: "الطاقة والحالة العامة",
  weight: "تغيرات الوزن",
  mood: "المزاج والحالة النفسية",
  physical: "أعراض جسدية",
  other: "أعراض أخرى",
};

export function SymptomsListPage() {
  const [search, setSearch] = useState("");
  const { data: symptoms, isLoading, error, reload } = useAsync(() => symptomsService.listAll(), []);

  const filtered = symptoms?.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = filtered?.reduce<Record<string, typeof filtered>>((acc, s) => {
    (acc[s.group] ??= []).push(s);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-8">
      <div className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div className="order-1">
          <HeroMedicalArt caption="الأعراض | درقية - دليل أعراض الغدة الدرقية" />
        </div>
        <div className="order-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 text-label-sm font-medium text-on-secondary-container">
            <Info className="h-3.5 w-3.5" />
            دليل الأعراض الشامل
          </span>
          <h1 className="mt-3 text-headline-lg font-bold text-on-surface">أعراض الغدة الدرقية</h1>
          <p className="mt-3 text-body-md text-on-surface-variant">
            استكشف الأعراض الشائعة المرتبطة باضطرابات الغدة الدرقية. فهم هذه العلامات هو الخطوة الأولى نحو التشخيص
            الصحيح والعلاج الفعّال.
          </p>
          <div className="relative mt-5">
            <Search className="pointer-events-none absolute inset-y-0 end-4 my-auto h-4 w-4 text-outline" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              placeholder="ابحث عن عرض..."
              className="h-12 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-11 ps-4 text-body-md focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
          </div>
        </div>
      </div>

      <div className="mb-10">
        <MedicalDisclaimer />
      </div>

      {isLoading && <LoadingSkeleton rows={4} />}
      {error && <ErrorState onRetry={reload} />}
      {grouped && Object.keys(grouped).length === 0 && <EmptyState />}

      {grouped &&
        Object.entries(grouped).map(([group, items]) => (
          <section key={group} className="mb-12">
            <h2 className="mb-4 text-headline-md font-bold text-on-surface">{groupLabels[group as SymptomGroup]}</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items!.map((symptom) => (
                <SymptomCard key={symptom.id} symptom={symptom} />
              ))}
            </div>
          </section>
        ))}
    </div>
  );
}
