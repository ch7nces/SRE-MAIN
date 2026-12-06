import { cn } from "@/lib/utils";

/** Official SHRII RAM ENTERPRISESZ logo (supplied file, unmodified). Sits on a white tile so it reads on dark backgrounds too. */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("inline-flex items-center rounded-sm bg-white p-1", className)}>
      <img
        src="/images/branding/shrii-ram-logo.png"
        alt="SHRII RAM ENTERPRISESZ — Quality You Can Trust"
        width={640}
        height={640}
        className={cn("w-auto object-contain", size === "lg" ? "h-32" : "h-14")}
      />
    </span>
  );
}
