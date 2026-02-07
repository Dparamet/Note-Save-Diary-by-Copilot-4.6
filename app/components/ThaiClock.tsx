"use client";

import { useState, useEffect } from "react";

function getThailandTime() {
  return new Date().toLocaleString("th-TH", {
    timeZone: "Asia/Bangkok",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function ThaiClock() {
  const [thaiTime, setThaiTime] = useState(getThailandTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setThaiTime(getThailandTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="glass-card p-4 mb-5">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🕐</span>
        <div>
          <div className="text-xs text-purple-300 font-semibold uppercase tracking-wider">
            เวลาประเทศไทย
          </div>
          <div className="text-sm font-bold text-white/90">{thaiTime}</div>
        </div>
      </div>
    </div>
  );
}
