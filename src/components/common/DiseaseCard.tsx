import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { Disease } from "@/types";
import { resolveIcon } from "@/lib/iconMap";
import { Card } from "@/components/ui/Card";

export function DiseaseCard({ disease }: { disease: Disease }) {
  const Icon = resolveIcon(disease.iconName);
  return (
    <Card hover className="flex flex-col">
      <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="text-headline-md font-semibold text-on-surface">{disease.name}</h3>
      <p className="mt-2 flex-1 text-body-md text-on-surface-variant">{disease.summary}</p>
      <Link
        to={`/diseases/${disease.slug}`}
        className="mt-4 inline-flex items-center gap-1.5 text-label-md font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        اعرف المزيد
      </Link>
    </Card>
  );
}
