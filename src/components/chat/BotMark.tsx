// AlpSetu's mark: a friendly robot wearing the Indiaspora lotus with its snowy peak (the logo's shapes and colours).
export default function BotMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden focusable="false">
      {/* lotus crown with the snowy peak */}
      <g strokeLinejoin="round">
        <path d="M50 3 61 15l7-3 4 26H28l4-26 7 3Z" fill="#D0A868" stroke="#B4211D" strokeWidth="3" />
        <path d="m50 6.5 6.6 7.4-2.6 2.6-4-3-4 3.6-3-3.2Z" fill="#fff" />
        <path d="M14 15 35 28l7 14H24Zm72 0L65 28l-7 14h18Z" fill="#E03226" stroke="#B4211D" strokeWidth="2.6" />
        <path d="m50 18 13 15-13 13-13-13Z" fill="#E03226" stroke="#FFF8EC" strokeWidth="2.6" />
        <path d="m50 19.5 11.4 13.4L50 44Z" fill="#B4211D" />
      </g>
      {/* ears */}
      <rect x="4" y="54" width="12" height="22" rx="5" fill="#E03226" />
      <rect x="84" y="54" width="12" height="22" rx="5" fill="#E03226" />
      {/* head and face screen */}
      <rect x="11" y="38" width="78" height="56" rx="20" fill="#FFF8EC" stroke="#D0A868" strokeWidth="3" />
      <rect x="20" y="48" width="60" height="36" rx="14" fill="#2B1D12" />
      <circle cx="37" cy="62" r="6" fill="#F7C869" />
      <circle cx="63" cy="62" r="6" fill="#F7C869" />
      <path d="M41 73.5c5 4.6 13 4.6 18 0" stroke="#F7C869" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}
