export default function BrandMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="brandGold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff2c8" />
          <stop offset="50%" stopColor="#d9b24a" />
          <stop offset="100%" stopColor="#8c5f16" />
        </linearGradient>
      </defs>
      <circle cx="130" cy="130" r="116" fill="rgba(255,255,255,0.06)" />
      <circle
        cx="130"
        cy="130"
        r="100"
        fill="none"
        stroke="rgba(255,241,184,0.28)"
        strokeWidth="2"
        strokeDasharray="3 10"
      />
      <path
        d="M130 34c6 0 12 5 12 12v8c13 2 24 8 33 18l15-8 8 15-13 8c3 6 5 12 5 19 0 10-3 19-7 27l13 8-8 15-15-8c-8 9-19 15-31 17v14h24v16H92v-16h24v-14c-12-2-23-8-31-17l-15 8-8-15 13-8c-4-8-7-17-7-27 0-7 2-13 5-19l-13-8 8-15 15 8c9-10 20-16 33-18v-8c0-7 6-12 12-12Zm0 52c-18 0-32 14-32 32s14 32 32 32 32-14 32-32-14-32-32-32Z"
        fill="url(#brandGold)"
      />
      <path
        d="M130 70c25 0 46 17 52 40-5-3-10-5-16-5H94c-6 0-11 2-16 5 6-23 27-40 52-40Z"
        fill="rgba(255,255,255,0.15)"
      />
      <path
        d="M54 197c21-17 47-27 76-27s55 10 76 27"
        fill="none"
        stroke="rgba(255,241,184,0.32)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}
