export default function CampusEatsLogo() {
  return (
    <div className="flex items-center gap-2">
      {/* SVG Logo */}
      <svg width="40" height="40" viewBox="0 0 40 40" className="flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
        {/* Rounded Rectangle Background */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="8"
          ry="8"
          fill="#22c55e"
          opacity="0.1"
          stroke="#22c55e"
          strokeWidth="2"
        />

        {/* Stylized Fork */}
        <g fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Handle */}
          <line x1="20" y1="28" x2="20" y2="10" />

          {/* Left Prong */}
          <line x1="12" y1="10" x2="12" y2="20" />
          <circle cx="12" cy="24" r="2" fill="#22c55e" />

          {/* Middle Prong */}
          <line x1="20" y1="8" x2="20" y2="22" />
          <circle cx="20" cy="26" r="2" fill="#22c55e" />

          {/* Right Prong */}
          <line x1="28" y1="10" x2="28" y2="20" />
          <circle cx="28" cy="24" r="2" fill="#22c55e" />
        </g>
      </svg>

      {/* Brand Text */}
      <div className="flex flex-col">
        <span className="text-lg font-bold leading-tight text-foreground">CampusEats</span>
        <span className="text-xs text-green-600 font-semibold leading-tight">Eats. Energize. Excel.</span>
      </div>
    </div>
  )
}
