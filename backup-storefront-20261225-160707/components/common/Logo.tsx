interface LogoProps {
  light?: boolean
}

export default function Logo({ light = false }: LogoProps) {
  return (
    <div
      className={`inline-flex flex-col items-center ${
        light ? 'text-ivory' : 'text-walnut'
      }`}
      aria-label="Lingora Furniture and Living"
    >
      <svg
        width="32"
        height="36"
        viewBox="0 0 40 44"
        fill="none"
        aria-hidden="true"
        className="mb-2 text-gold"
      >
        <path
          d="M6 2V40H36M14 2V32H36M22 2V24H36"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      <span className="font-display text-4xl font-semibold tracking-[0.18em]">
        LINGORA
      </span>

      <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em]">
        Furniture &amp; Living
      </span>
    </div>
  )
}
