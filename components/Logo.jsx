export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 46 42"
        className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M23 2 36 18H10L23 2Z" fill={light ? '#A8CEC4' : '#418D7D'} />
        <path d="M23 13 39 30H7L23 13Z" fill={light ? '#74B0A2' : '#226F62'} />
        <path d="M23 24 43 40H3L23 24Z" fill={light ? '#D3E7E1' : '#145C52'} />
        <rect x="21" y="36" width="4" height="6" rx="2" fill={light ? '#E9A93A' : '#A23122'} />
        <circle cx="35" cy="9" r="6" fill="none" stroke={light ? '#E9A93A' : '#E9A93A'} strokeWidth="1.6" opacity="0.9" />
        <circle cx="35" cy="9" r="2.4" fill="#E9A93A" />
      </svg>
      <span className="flex flex-col">
        <span
          className={`font-display text-[1.45rem] font-bold leading-none tracking-[-0.055em] sm:text-[1.6rem] ${
            light ? 'text-cream' : 'text-brand-800'
          }`}
        >
          cedarclick
        </span>
        <span
          className={`mt-[3px] pl-[1px] text-[7.5px] font-bold uppercase leading-none tracking-[0.3em] sm:text-[8px] ${
            light ? 'text-brand-200' : 'text-brand-600'
          }`}
        >
          digital marketing
        </span>
      </span>
    </span>
  )
}
