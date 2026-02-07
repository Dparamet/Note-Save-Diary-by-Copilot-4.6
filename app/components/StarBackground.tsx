"use client";

const STARS = [
  { size: 2, top: 5, left: 12, delay: 0.5, duration: 3, opacity: 0.6 },
  { size: 1, top: 15, left: 85, delay: 1.2, duration: 2.5, opacity: 0.4 },
  { size: 3, top: 8, left: 45, delay: 0.1, duration: 3.5, opacity: 0.8 },
  { size: 1, top: 22, left: 70, delay: 2.1, duration: 2.2, opacity: 0.5 },
  { size: 2, top: 35, left: 30, delay: 0.8, duration: 2.8, opacity: 0.7 },
  { size: 1, top: 42, left: 90, delay: 1.5, duration: 3.2, opacity: 0.3 },
  { size: 3, top: 50, left: 18, delay: 0.3, duration: 2.6, opacity: 0.9 },
  { size: 2, top: 55, left: 60, delay: 2.5, duration: 3.8, opacity: 0.5 },
  { size: 1, top: 65, left: 40, delay: 1.8, duration: 2.1, opacity: 0.6 },
  { size: 2, top: 70, left: 75, delay: 0.6, duration: 3.4, opacity: 0.4 },
  { size: 3, top: 78, left: 8, delay: 1.1, duration: 2.9, opacity: 0.7 },
  { size: 1, top: 82, left: 55, delay: 2.8, duration: 3.1, opacity: 0.5 },
  { size: 2, top: 88, left: 25, delay: 0.9, duration: 2.4, opacity: 0.8 },
  { size: 1, top: 92, left: 95, delay: 1.7, duration: 3.6, opacity: 0.3 },
  { size: 3, top: 12, left: 65, delay: 2.3, duration: 2.7, opacity: 0.6 },
  { size: 2, top: 30, left: 50, delay: 0.4, duration: 3.3, opacity: 0.9 },
  { size: 1, top: 48, left: 3, delay: 1.9, duration: 2.3, opacity: 0.4 },
  { size: 2, top: 60, left: 82, delay: 0.7, duration: 3.7, opacity: 0.7 },
  { size: 3, top: 75, left: 38, delay: 2.6, duration: 2.5, opacity: 0.5 },
  { size: 1, top: 95, left: 15, delay: 1.3, duration: 3.0, opacity: 0.6 },
];

export default function StarBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {STARS.map((star, i) => (
        <div
          key={i}
          className="star"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            top: `${star.top}%`,
            left: `${star.left}%`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
}
