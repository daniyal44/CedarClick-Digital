const palettes = {
  brand: { from: '#0E3B35', via: '#145C52', to: '#226F62', accent: '#E9A93A', soft: '#D3E7E1' },
  amber: { from: '#B8741B', via: '#D99324', to: '#EFB855', accent: '#145C52', soft: '#FDF5E5' },
  coral: { from: '#A23122', via: '#C23F2B', to: '#DB6A50', accent: '#F5D08C', soft: '#FCF0ED' },
  sky: { from: '#1E4782', via: '#2359A1', to: '#4A8BD6', accent: '#F5D08C', soft: '#D7E7F9' },
  violet: { from: '#4C1D95', via: '#6D28D9', to: '#8B5CF6', accent: '#F5D08C', soft: '#EDE9FE' },
  emerald: { from: '#064E3B', via: '#047857', to: '#10B981', accent: '#F5D08C', soft: '#D1FAE5' },
}

function Art({ variant, p }) {
  if (variant === 'analytics') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="an-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="330" cy="60" r="120" fill="url(#an-glow)" />
        <g stroke="#FFFFFF" strokeOpacity="0.12">
          <path d="M40 70H360M40 110H360M40 150H360M40 190H360M40 230H360" />
          <path d="M80 50V250M140 50V250M200 50V250M260 50V250M320 50V250" />
        </g>
        <g fill="#FFFFFF" fillOpacity="0.18">
          <rect x="64" y="190" width="28" height="60" rx="5" />
          <rect x="108" y="168" width="28" height="82" rx="5" />
          <rect x="152" y="142" width="28" height="108" rx="5" />
          <rect x="196" y="112" width="28" height="138" rx="5" />
          <rect x="240" y="92" width="28" height="158" rx="5" />
        </g>
        <polyline
          points="60,178 118,150 176,158 234,112 292,88 344,66"
          fill="none"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g fill={p.accent}>
          <circle cx="118" cy="150" r="4" />
          <circle cx="234" cy="112" r="4" />
          <circle cx="344" cy="66" r="4" />
        </g>
        <g>
          <rect x="244" y="198" width="112" height="62" rx="12" fill="#FFFFFF" fillOpacity="0.94" />
          <text x="260" y="224" fontFamily="Sora, sans-serif" fontSize="18" fontWeight="700" fill={p.from}>
            PLAN
          </text>
          <text x="260" y="242" fontFamily="Manrope, sans-serif" fontSize="9" fill="#5D6B67">
            visibility programme
          </text>
          <rect x="326" y="210" width="16" height="34" rx="3" fill={p.accent} />
        </g>
      </svg>
    )
  }

  if (variant === 'fintech') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <circle cx="320" cy="250" r="130" fill="#FFFFFF" fillOpacity="0.08" />
        <g transform="rotate(-12 190 150)">
          <rect x="72" y="88" width="220" height="132" rx="18" fill="#FFFFFF" fillOpacity="0.96" />
          <rect x="94" y="112" width="34" height="24" rx="6" fill={p.accent} />
          <text x="94" y="190" fontFamily="Sora, sans-serif" fontSize="22" fontWeight="700" fill={p.from}>
            PLAN
          </text>
          <text x="94" y="206" fontFamily="Manrope, sans-serif" fontSize="8" fill="#5D6B67">
            MEASUREMENT MODEL
          </text>
          <circle cx="258" cy="118" r="10" fill={p.via} fillOpacity="0.8" />
          <circle cx="238" cy="118" r="10" fill={p.accent} fillOpacity="0.9" />
        </g>
        <g transform="rotate(8 260 210)">
          <rect x="176" y="164" width="176" height="104" rx="16" fill={p.from} fillOpacity="0.9" stroke="#FFFFFF" strokeOpacity="0.25" />
          <path d="M196 240c22-6 26-46 52-46s32 28 54 18 26-32 30-40" fill="none" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="332" cy="172" r="5" fill={p.accent} />
        </g>
        <g fill="#FFFFFF" fillOpacity="0.85">
          <circle cx="52" cy="250" r="4" />
          <circle cx="66" cy="250" r="4" />
          <circle cx="80" cy="250" r="4" />
        </g>
      </svg>
    )
  }

  if (variant === 'commerce') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <circle cx="70" cy="60" r="110" fill="#FFFFFF" fillOpacity="0.08" />
        <g>
          <rect x="48" y="88" width="140" height="152" rx="16" fill="#FFFFFF" fillOpacity="0.95" />
          <rect x="64" y="104" width="108" height="82" rx="10" fill={p.soft} />
          <path d="M84 170l20-24 16 18 12-12 22 18z" fill={p.via} fillOpacity="0.55" />
          <circle cx="140" cy="126" r="10" fill={p.accent} />
          <rect x="64" y="198" width="70" height="8" rx="4" fill={p.from} fillOpacity="0.7" />
          <rect x="64" y="214" width="42" height="8" rx="4" fill={p.from} fillOpacity="0.3" />
        </g>
        <g>
          <rect x="206" y="60" width="146" height="104" rx="16" fill="#FFFFFF" fillOpacity="0.15" stroke="#FFFFFF" strokeOpacity="0.25" />
          <rect x="220" y="76" width="118" height="52" rx="9" fill="#FFFFFF" fillOpacity="0.2" />
          <rect x="220" y="140" width="60" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.6" />
        </g>
        <g>
          <rect x="206" y="184" width="146" height="78" rx="16" fill="#FFFFFF" fillOpacity="0.95" />
          <text x="222" y="216" fontFamily="Sora, sans-serif" fontSize="17" fontWeight="700" fill={p.from}>
            FLOW
          </text>
          <text x="222" y="234" fontFamily="Manrope, sans-serif" fontSize="9" fill="#5D6B67">
            lifecycle view
          </text>
          <circle cx="330" cy="220" r="12" fill={p.accent} fillOpacity="0.9" />
          <path d="M325 220l4 4 7-8" stroke={p.from} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    )
  }

  if (variant === 'brand') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <g style={{ mixBlendMode: 'screen' }}>
          <path d="M92 176 156 66l64 110Z" fill="#D9573F" fillOpacity="0.9" />
          <path d="M92 244 156 134l64 110Z" fill="#E9A93A" fillOpacity="0.9" />
          <path d="M170 112 292 244H170Z" fill="#2F6FBF" fillOpacity="0.85" />
        </g>
        <g fill="#FFFFFF" fillOpacity="0.85">
          <rect x="248" y="62" width="104" height="10" rx="5" />
          <rect x="248" y="82" width="72" height="10" rx="5" />
        </g>
        <g stroke="#FFFFFF" strokeOpacity="0.25">
          <path d="M40 264H360" />
        </g>
        <text x="248" y="130" fontFamily="Manrope, sans-serif" fontSize="9" letterSpacing="3" fill={p.soft} fillOpacity="0.9">
          YOUR BRAND
        </text>
        <g fill="#FFFFFF" fillOpacity="0.22">
          <circle cx="262" cy="168" r="13" />
          <circle cx="296" cy="168" r="13" />
          <circle cx="330" cy="168" r="13" />
          <rect x="248" y="198" width="104" height="7" rx="3.5" />
          <rect x="248" y="214" width="86" height="7" rx="3.5" />
          <rect x="248" y="230" width="96" height="7" rx="3.5" />
        </g>
      </svg>
    )
  }

  if (variant === 'health') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <circle cx="320" cy="70" r="110" fill="#FFFFFF" fillOpacity="0.1" />
        <rect x="58" y="64" width="190" height="184" rx="20" fill="#FFFFFF" fillOpacity="0.96" />
        <rect x="76" y="84" width="70" height="10" rx="5" fill={p.from} fillOpacity="0.8" />
        <rect x="76" y="102" width="44" height="7" rx="3.5" fill={p.from} fillOpacity="0.25" />
        <g fill={p.soft}>
          <rect x="76" y="124" width="24" height="24" rx="6" />
          <rect x="106" y="124" width="24" height="24" rx="6" />
          <rect x="136" y="124" width="24" height="24" rx="6" />
          <rect x="166" y="124" width="24" height="24" rx="6" />
          <rect x="76" y="154" width="24" height="24" rx="6" />
          <rect x="106" y="154" width="24" height="24" rx="6" fill={p.accent} />
          <rect x="136" y="154" width="24" height="24" rx="6" />
          <rect x="166" y="154" width="24" height="24" rx="6" />
        </g>
        <rect x="76" y="198" width="152" height="32" rx="16" fill={p.from} />
        <text x="98" y="219" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="600" fill="#FFFFFF">
          Confirm appointment
        </text>
        <g>
          <rect x="212" y="142" width="144" height="96" rx="16" fill="#FFFFFF" fillOpacity="0.16" stroke="#FFFFFF" strokeOpacity="0.3" />
          <path d="M228 200h18l10-24 12 44 10-20h52" fill="none" stroke={p.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="228" y="168" fontFamily="Manrope, sans-serif" fontSize="9" letterSpacing="2" fill="#FFFFFF" fillOpacity="0.8">
            PATIENT CARE
          </text>
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <g stroke="#FFFFFF" strokeOpacity="0.12" fill="none">
        <circle cx="200" cy="150" r="120" />
        <circle cx="200" cy="150" r="86" />
        <circle cx="200" cy="150" r="52" />
        <path d="M0 150h400M200 0v300" />
      </g>
      <circle cx="200" cy="150" r="92" fill="#FFFFFF" fillOpacity="0.08" />
      <path
        d="M200 92l50 20v40c0 34-22 56-50 66-28-10-50-32-50-66v-40z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path d="M178 150l16 16 30-32" fill="none" stroke={p.via} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g fill={p.accent}>
        <circle cx="200" cy="52" r="5" />
        <circle cx="308" cy="150" r="5" />
        <circle cx="92" cy="150" r="5" />
      </g>
      <g fill="#FFFFFF" fillOpacity="0.4">
        <rect x="286" y="216" width="70" height="6" rx="3" />
        <rect x="286" y="230" width="48" height="6" rx="3" />
        <rect x="286" y="244" width="58" height="6" rx="3" />
      </g>
    </svg>
  )
}

export default function ProjectVisual({ project, className = '' }) {
  const p = palettes[project.tone] || palettes.brand
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${p.from} 0%, ${p.via} 55%, ${p.to} 100%)` }}
      role="img"
      aria-label={`Illustration for the ${project.title} engagement model`}
    >
      <span className="pointer-events-none absolute inset-0 dot-grid opacity-25" aria-hidden="true" />
      <div className="relative h-full w-full p-3">
        <Art variant={project.art} p={p} />
      </div>
    </div>
  )
}
