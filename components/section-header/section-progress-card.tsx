export function SectionProgressCard({
  verseCount,
  read,
  percent,
}: {
  verseCount: number;
  read: number;
  percent: number;
}) {
  return (
    <div className="bg-card w-full shrink-0 rounded-xl border p-4 sm:w-48">
      <div className="flex items-baseline justify-between">
        <span className="text-muted-foreground text-xs font-medium">Progress</span>
        <span className="text-muted-foreground text-xs tabular-nums">{percent}%</span>
      </div>
      <div className="bg-primary/15 mt-2.5 h-1.5 overflow-hidden rounded-full">
        <div
          className="bg-primary h-full w-full origin-left rounded-full transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${percent / 100})` }}
        />
      </div>
      <p className="text-muted-foreground mt-2.5 text-[11px]">
        {read} of {verseCount} verses read
      </p>
    </div>
  );
}
