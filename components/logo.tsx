export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#0B1E2D" stroke="#FF6A2C" strokeWidth="3" />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="800"
        fontSize="26"
        fill="#EAF1F2"
        letterSpacing="-1"
      >
        ST
      </text>
    </svg>
  )
}
