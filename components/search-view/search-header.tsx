export function SearchHeader({ onReference }: { onReference: (value: string) => void }) {
  return (
    <div className="text-center">
      <p className="verse-label text-primary-ink">Find a passage</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
        Search the library
      </h1>
      <p className="text-muted-foreground mx-auto mt-3 max-w-md text-sm leading-relaxed">
        Search Sanskrit, transliteration and translations across all four texts. Or type a reference
        like{" "}
        <button
          type="button"
          className="text-foreground decoration-border hover:decoration-primary font-mono underline underline-offset-2"
          onClick={() => onReference("2.47")}
        >
          2.47
        </button>{" "}
        to go straight there.
      </p>
    </div>
  );
}
