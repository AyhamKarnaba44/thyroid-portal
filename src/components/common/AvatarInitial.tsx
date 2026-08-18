export function AvatarInitial({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
  const initial = name.replace("د. ", "").charAt(0);
  const sizeClasses = size === "sm" ? "h-7 w-7 text-label-sm" : "h-11 w-11 text-label-md";
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary-fixed font-semibold text-on-primary-fixed ${sizeClasses}`}
    >
      {initial}
    </span>
  );
}
