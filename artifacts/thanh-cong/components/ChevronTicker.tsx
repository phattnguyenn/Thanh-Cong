const ChevronItem = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    className="flex-shrink-0 mx-2 text-white"
    style={{ opacity: 0.15 }}
  >
    <path
      d="M9 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function ChevronTicker() {
  const count = 60
  return (
    <div className="overflow-hidden w-full pointer-events-none">
      <div className="flex whitespace-nowrap animate-ticker-slow">
        {Array.from({ length: count }).map((_, i) => (
          <ChevronItem key={i} />
        ))}
        {Array.from({ length: count }).map((_, i) => (
          <ChevronItem key={`b-${i}`} />
        ))}
      </div>
    </div>
  )
}
