// AlpSetu's mark: an Alpine peak whose foothill is a bridge, with a small lamp-gold sun.
export default function BotMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden focusable="false">
      <circle cx="23" cy="8" r="3" fill="#F2C46D" />
      <path d="M4 20 13.2 7.4a1 1 0 0 1 1.6 0L24 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m10.6 11 2.2 1.8 1.2-1.4 1.3 1.4 2.1-1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 21.5h26" stroke="#F2C46D" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M6 26.5c0-2.6 2-4.4 4.6-4.4s4.6 1.8 4.6 4.4c0-2.6 2-4.4 4.6-4.4s4.6 1.8 4.6 4.4" stroke="#F2C46D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
