import symptomsHero from "@/assets/hero/symptoms-hero.jpg";

export function HeroMedicalArt({ caption }: { caption: string }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-container-high">
      <img src={symptomsHero} alt="" className="h-full w-full object-cover" />
      <span className="absolute bottom-3 start-3 rounded-md bg-inverse-surface/60 px-2.5 py-1 text-label-sm text-inverse-on-surface backdrop-blur">
        {caption}
      </span>
    </div>
  );
}
