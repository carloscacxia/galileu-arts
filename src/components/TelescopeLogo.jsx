export default function TelescopeLogo({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Galileu Arts - Telescópio"
    >
      {/* Body / Tube principal do telescópio */}
      <rect
        x="8" y="26"
        width="36" height="12"
        rx="6"
        fill="url(#goldGrad)"
        transform="rotate(-20 8 26)"
      />
      {/* Ocular */}
      <rect
        x="6" y="28"
        width="10" height="8"
        rx="4"
        fill="#C9A020"
        transform="rotate(-20 6 28)"
      />
      {/* Objetivo (lente frontal) */}
      <ellipse
        cx="46" cy="20"
        rx="5" ry="7"
        fill="url(#lensGrad)"
        transform="rotate(-20 46 20)"
      />
      {/* Suporte / tripé */}
      <line x1="30" y1="40" x2="22" y2="58" stroke="#C9A020" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="30" y1="40" x2="30" y2="58" stroke="#C9A020" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="30" y1="40" x2="38" y2="58" stroke="#C9A020" strokeWidth="2.5" strokeLinecap="round" />
      {/* Estrelinhas decorativas */}
      <circle cx="54" cy="8" r="1.5" fill="#FFD700" opacity="0.9" />
      <circle cx="58" cy="18" r="1" fill="#FFD700" opacity="0.7" />
      <circle cx="50" cy="4" r="1" fill="#FFD700" opacity="0.6" />
      <circle cx="60" cy="10" r="0.8" fill="#FFD700" opacity="0.8" />
      <circle cx="56" cy="28" r="0.8" fill="#FFD700" opacity="0.5" />
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE666" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#C9A020" />
        </linearGradient>
        <linearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8E4FF" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#6BB8E0" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  )
}
