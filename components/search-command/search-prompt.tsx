import { Sparkles } from "lucide-react";

export function SearchPrompt() {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
      <Sparkles className="text-accent size-5" strokeWidth={1.75} />
      <p className="text-sm font-medium">Search across four scriptures</p>
      <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
        Try “duty”, “कर्म”, “Ashtakavakra”, or jump directly with a reference like{" "}
        <span className="font-mono">2.47</span>.
      </p>
    </div>
  );
}
