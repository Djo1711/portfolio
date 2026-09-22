export function GradientBackground({
  variant = "default",
}: {
  variant?: "default" | "reverse";
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`absolute h-[420px] w-[420px] rounded-full bg-accent-pink/40 blur-[100px] motion-safe:animate-blob-drift ${
          variant === "reverse" ? "right-[-120px] top-[-80px]" : "left-[-100px] top-[-60px]"
        }`}
      />
      <div
        className={`absolute h-[380px] w-[380px] rounded-full bg-accent-cyan/35 blur-[100px] motion-safe:animate-blob-drift-reverse ${
          variant === "reverse" ? "left-[-80px] bottom-[-100px]" : "right-[-60px] bottom-[-80px]"
        }`}
      />
    </div>
  );
}
