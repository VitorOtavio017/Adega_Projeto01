interface BottleSVGProps {
  color: string
  className?: string
}

export default function BottleSVG({ color, className = "card-bottle-svg" }: BottleSVGProps) {
  return (
    <svg className={className} viewBox="0 0 80 260" fill="none">
      <rect x="30" y="0" width="20" height="30" rx="2" fill="#C9A84C" opacity=".8" />
      <path
        d="M27 42 C20 55 15 75 15 100 L15 230 C15 240 22 247 40 247 C58 247 65 240 65 230 L65 100 C65 75 60 55 53 42 Z"
        fill={color}
      />
      <path
        d="M27 42 C20 55 15 75 15 100 L15 230 C15 240 22 247 40 247 C58 247 65 240 65 230 L65 100 C65 75 60 55 53 42 Z"
        fill="url(#cg)"
        opacity=".3"
      />
      <defs>
        <linearGradient id="cg" x1="15" y1="0" x2="65" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity=".4" />
          <stop offset="100%" stopColor="#000" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <rect x="22" y="120" width="36" height="45" rx="2" fill="rgba(245,239,230,.06)" stroke="rgba(201,168,76,.3)" strokeWidth=".5" />
      <ellipse cx="40" cy="244" rx="25" ry="4" fill="rgba(0,0,0,.3)" />
    </svg>
  )
}
