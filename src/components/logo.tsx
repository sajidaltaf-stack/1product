export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={light ? 'brand-logo is-light' : 'brand-logo'}>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="10" fill="#f97316" />
        <path
          d="M7.5 22.5c1.1-6.2 3.4-9 8.5-9s7.4 2.8 8.5 9"
          fill="none"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M12 22.5h8" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span>RoadRest</span>
    </span>
  )
}
