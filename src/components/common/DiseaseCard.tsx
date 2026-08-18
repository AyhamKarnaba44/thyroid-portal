import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { Disease } from "@/types";
import { resolveIcon } from "@/lib/iconMap";
import { Card } from "@/components/ui/Card";
import { DiseaseCoverArt } from "@/components/common/DiseaseCoverArt";
import { CoverImage } from "@/components/common/CoverImage";
import { diseaseImages } from "@/assets/images/diseases";

export function DiseaseCard({ disease, showCover = false }: { disease: Disease; showCover?: boolean }) {
  const Icon = resolveIcon(disease.iconName);

  if (showCover) {
    return (
      <Card padded={false} hover className="flex flex-col overflow-hidden">
        <div className="h-32 w-full">
          <CoverImage
            src={diseaseImages[disease.slug]}
            alt={disease.name}
            fallback={<DiseaseCoverArt category={disease.category} />}
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-headline-md font-semibold text-on-surface">
            {disease.name}
            {disease.nameEn && <span className="text-on-surface-variant"> ({disease.nameEn})</span>}
          </h3>
          <p className="mt-2 flex-1 text-body-md text-on-surface-variant">{disease.summary}</p>
          <Link
            to={`/diseases/${disease.slug}`}
            className="mt-4 inline-flex items-center gap-1.5 text-label-md font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            اقرأ المزيد
          </Link>
        </div>
      </Card>
    );
  }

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
