"use client";

export function EthereumDiamond() {
  return (
    <div className="diamond-shell" aria-hidden="true">
      <svg className="diamond-logo" viewBox="0 0 320 320" role="presentation">
        <defs>
          <linearGradient id="diamond-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9EB4FF" />
            <stop offset="100%" stopColor="#627EEA" />
          </linearGradient>
          <linearGradient id="diamond-bottom" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#8A4FFF" />
          </linearGradient>
        </defs>
        <circle className="diamond-aura" cx="160" cy="160" r="120" />
        <g className="diamond-rotation">
          <polygon points="160,28 92,160 160,124 228,160" fill="url(#diamond-top)" />
          <polygon points="160,292 92,172 160,212 228,172" fill="url(#diamond-bottom)" />
          <polygon points="160,124 92,160 160,196 160,124" fill="#C6D5FF" fillOpacity="0.9" />
          <polygon points="160,124 228,160 160,196 160,124" fill="#7B95F5" fillOpacity="0.88" />
          <polygon points="92,160 160,28 160,124" fill="#E3EBFF" fillOpacity="0.9" />
          <polygon points="228,160 160,28 160,124" fill="#8AA4FF" fillOpacity="0.78" />
          <polygon points="92,172 160,292 160,212" fill="#5D7AF0" fillOpacity="0.85" />
          <polygon points="228,172 160,292 160,212" fill="#00D4FF" fillOpacity="0.72" />
        </g>
      </svg>
    </div>
  );
}
