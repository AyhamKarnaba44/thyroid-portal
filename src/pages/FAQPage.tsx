import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { faqService } from "@/services/faqService";
import { LoadingSkeleton, ErrorState, EmptyState } from "@/components/ui/States";

export function FAQPage() {
  const { data: faqs, isLoading, error, reload } = useAsync(() => faqService.list(), []);
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-[800px] px-4 py-10 md:px-8">
      <div className="mb-8">
        <h1 className="text-headline-lg font-bold text-on-surface">الأسئلة الشائعة</h1>
        <p className="mt-2 text-body-md text-on-surface-variant">إجابات على أكثر الأسئلة شيوعاً حول صحة الغدة الدرقية.</p>
      </div>

      {isLoading && <LoadingSkeleton rows={4} />}
      {error && <ErrorState onRetry={reload} />}
      {faqs && faqs.length === 0 && <EmptyState />}

      {faqs && faqs.length > 0 && (
        <div className="flex flex-col gap-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest">
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
                  aria-expanded={isOpen}
                >
                  <span className="text-body-lg font-semibold text-on-surface">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-on-surface-variant transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && <p className="px-5 pb-4 text-body-md text-on-surface-variant">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
