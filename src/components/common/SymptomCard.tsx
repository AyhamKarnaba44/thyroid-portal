import { Link } from "react-router-dom";
import type { Symptom } from "@/types";
import { StatusChip } from "@/components/ui/StatusChip";
import { SymptomCoverArt } from "@/components/common/SymptomCoverArt";
import { CoverImage } from "@/components/common/CoverImage";
import { symptomImages } from "@/assets/images/symptoms";
import { Card } from "@/components/ui/Card";

const severityLabel: Record<NonNullable<Symptom["severity"]>, string> = {
  low: "خفيف",
  moderate: "متوسط",
  high: "شائع جداً",
};

export function SymptomCard({ symptom }: { symptom: Symptom }) {
  return (
    <Link to={`/symptoms/${symptom.slug}`}>
      <Card padded={false} hover className="flex h-full flex-col overflow-hidden">
        <div className="h-32 w-full">
          <CoverImage
            src={symptomImages[symptom.slug]}
            alt={symptom.name}
            fallback={<SymptomCoverArt group={symptom.group} slug={symptom.slug} />}
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <h3 className="text-headline-md font-semibold text-on-surface">{symptom.name}</h3>
            <p className="mt-2 text-body-md text-on-surface-variant">{symptom.description}</p>
          </div>
          {symptom.severity && (
            <div className="mt-4">
              <StatusChip tone={symptom.severity === "high" ? "error" : symptom.severity === "moderate" ? "warning" : "secondary"}>
                {severityLabel[symptom.severity]}
              </StatusChip>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
