import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  /** scroll axis */
  direction?: "horizontal" | "vertical";
  /** seconds for one full loop — higher = slower */
  speed?: number;
  /** equal space placed after every phrase (also fills the seam, so the loop is seamless) */
  gap?: string;
  className?: string;
  /** how many phrases per group — enough copies to overflow the viewport */
  count?: number;
};

/**
 * Seamless infinite marquee. Renders two identical groups; each phrase carries a
 * trailing margin equal to `gap`, so spacing is uniform everywhere — including the
 * wrap point — and translating the track by -50% loops perfectly with no pause.
 */
export function Marquee({
  children,
  direction = "horizontal",
  speed = 20,
  gap = "4rem",
  className,
  count = 8,
}: Props) {
  const horizontal = direction === "horizontal";

  const group = (groupKey: number) => (
    <div
      key={groupKey}
      className={cn("flex shrink-0 items-center", horizontal ? "flex-row" : "flex-col")}
      aria-hidden={groupKey !== 0}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="shrink-0"
          style={horizontal ? { marginRight: gap } : { marginBottom: gap }}
        >
          {children}
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={cn("overflow-hidden", horizontal ? "w-full" : "h-full", className)}
    >
      <div
        className={cn(
          "flex w-max items-center",
          horizontal ? "flex-row" : "h-max flex-col",
        )}
        style={{
          animation: `${horizontal ? "marquee-x" : "marquee-y"} ${speed}s linear infinite`,
        }}
      >
        {group(0)}
        {group(1)}
      </div>
    </div>
  );
}
