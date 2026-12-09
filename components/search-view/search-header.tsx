export function SearchHeader({ onReference }: { onReference: (value: string) => void }) {
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Search</h1>
      <p className="text-muted-foreground mt-3 max-w-lg text-sm leading-relaxed">
        Search Sanskrit, transliteration and translations across all four texts. Type a reference
        like{" "}
        <button
          type="button"
          className="text-foreground decoration-border hover:decoration-primary font-medium tabular-nums underline underline-offset-2"
          onClick={() => onReference("2.47")}
        >
          2.47
        </button>{" "}
        to go straight to that verse.
      </p>
    </div>
  );
}
