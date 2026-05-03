const Chevron = () => (
  <svg
    width="42"
    height="42"
    viewBox="0 0 24 24"
    fill="none"
    className="flex-shrink-0 text-white"
  >
    <path
      d="M9 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function ChevronTicker() {
  const count = 36
  return (
    <div
      className="absolute top-0 left-0 right-0 z-[1] overflow-hidden pointer-events-none flex items-center justify-between px-4"
      style={{ opacity: 0.12, height: '90px' }}
      aria-hidden
    >
      {Array.from({ length: count }).map((_, i) => (
        <Chevron key={i} />
      ))}
    </div>
  )
}
