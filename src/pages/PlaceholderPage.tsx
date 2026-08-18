export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="mx-auto max-w-[800px] px-4 py-10 md:px-8">
      <h1 className="text-headline-lg font-bold text-on-surface">{title}</h1>
      <p className="mt-4 text-body-lg leading-relaxed text-on-surface-variant">{description}</p>
    </div>
  );
}
