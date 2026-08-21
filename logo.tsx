export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ''}`}>
      <span
        aria-hidden="true"
        className="relative flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 18 L9 11 L13 14 L20 5" />
          <path d="M15 5 L20 5 L20 10" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-foreground">
        Raywin
        <span className="text-muted-foreground">.binary</span>
      </span>
    </div>
  )
}
