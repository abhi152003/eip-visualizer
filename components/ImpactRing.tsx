"use client";

interface ImpactRingProps {
  score: number;
}

export function ImpactRing({ score }: ImpactRingProps) {
  const normalizedScore = Math.max(1, Math.min(10, score));
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const progress = circumference - (normalizedScore / 10) * circumference;

  return (
    <div className="impact-ring">
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <defs>
          <linearGradient id={`impact-gradient-${normalizedScore}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#8A4FFF" />
          </linearGradient>
        </defs>
        <circle className="impact-ring-track" cx="48" cy="48" r={radius} />
        <circle
          className="impact-ring-progress"
          cx="48"
          cy="48"
          r={radius}
          stroke={`url(#impact-gradient-${normalizedScore})`}
          strokeDasharray={circumference}
          strokeDashoffset={progress}
        />
      </svg>
      <div className="impact-ring-copy">
        <span className="impact-ring-label">Impact</span>
        <strong>{normalizedScore}/10</strong>
      </div>
    </div>
  );
}
