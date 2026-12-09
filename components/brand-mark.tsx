import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={cn("size-8", className)}>
      <path
        d="M20 5.5c3.5 5.2 3.5 10.2 0 15.4-3.5-5.2-3.5-10.2 0-15.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M7.8 12.2c5.6 1.4 9.1 4.6 10.5 10-5.8 1.2-9.4-1.9-10.5-10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M32.2 12.2c-5.6 1.4-9.1 4.6-10.5 10 5.8 1.2 9.4-1.9 10.5-10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M3.8 21.9c5.3-1.1 9.7.1 13.5 3.9-4.5 3.6-9.1 2.2-13.5-3.9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M36.2 21.9c-5.3-1.1-9.7.1-13.5 3.9 4.5 3.6 9.1 2.2 13.5-3.9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 29.8c4-2.5 7.9-3 12-1.4 4.1-1.6 8-.9 11.6 1.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14 33.3c2-1.4 4-1.9 6-1.4 2-.5 4 0 6 1.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
