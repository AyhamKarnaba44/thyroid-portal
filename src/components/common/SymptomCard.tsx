import { Link } from "react-router-dom";
import type { Symptom } from "@/types";
import { StatusChip } from "@/components/ui/StatusChip";

const severityLabel: Record<NonNullable<Symptom["severity"]>, string> = {
  low: "خفيف",
  moderate: "متوسط",
  high: "شائع جداً",
};

export function SymptomCard({ symptom }: { symptom: Symptom }) {
  return (
    <Link
      to={`/symptoms/${symptom.slug}`}
      className="flex flex-col justify-between rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-6 transition-shadow hover:shadow-[0_8px_20px_-4px_rgba(0,40,105,0.08)]"
    >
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
    </Link>
  );
}
