import { useState, type FormEvent } from "react";
import { Mail, Check } from "lucide-react";

export function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Mock only — no real subscription backend in this phase.
    setSubscribed(true);
  };

  return (
    <div className="flex h-full flex-col justify-center rounded-lg bg-primary p-6 text-on-primary">
      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-on-primary/15">
        <Mail className="h-5 w-5" />
      </span>
      <h3 className="text-body-lg font-semibold">ابقَ على اطلاع دائم</h3>
      <p className="mt-1 text-label-md text-on-primary/80">
        اشترك في النشرة البريدية للحصول على أحدث المقالات والنصائح الطبية مباشرة في صندوق الوارد الخاص بك.
      </p>

      {subscribed ? (
        <div className="mt-4 flex items-center gap-2 rounded-md bg-on-primary/10 px-3 py-2.5 text-label-md">
          <Check className="h-4 w-4 shrink-0" />
          تم الاشتراك بنجاح!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            placeholder="البريد الإلكتروني"
            className="h-11 w-full rounded-md border border-on-primary/30 bg-on-primary/10 px-4 text-body-md text-on-primary placeholder:text-on-primary/60 focus:border-on-primary focus:outline-none"
          />
          <button
            type="submit"
            className="h-11 w-full rounded-md bg-on-primary text-label-md font-semibold text-primary hover:opacity-90"
          >
            اشترك الآن
          </button>
        </form>
      )}
    </div>
  );
}
