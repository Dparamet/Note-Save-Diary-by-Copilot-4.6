"use client";

import { STORAGE_LIMIT_MB } from "@/lib/types";

interface StorageBarProps {
  /** Estimated storage used in bytes */
  usedBytes: number;
}

export default function StorageBar({ usedBytes }: StorageBarProps) {
  const limitBytes = STORAGE_LIMIT_MB * 1024 * 1024;
  const usedMB = usedBytes / (1024 * 1024);
  const percent = Math.min((usedBytes / limitBytes) * 100, 100);

  const isWarning = percent >= 75;
  const isCritical = percent >= 90;

  const barColor = isCritical
    ? "#ef4444"
    : isWarning
    ? "#f59e0b"
    : "#a855f7";

  const label = usedMB < 1
    ? `${(usedBytes / 1024).toFixed(1)} KB`
    : `${usedMB.toFixed(2)} MB`;

  return (
    <div className="storage-card">
      <div className="storage-header">
        <div className="storage-label">
          <span>💾 พื้นที่เก็บข้อมูล</span>
        </div>
        <div className="storage-usage">
          {label} / {STORAGE_LIMIT_MB} MB
        </div>
      </div>
      <div className="storage-bar-bg">
        <div
          className="storage-bar-fill"
          style={{ width: `${percent}%`, backgroundColor: barColor }}
        />
      </div>
      {isCritical && (
        <div className="storage-warning">⚠️ พื้นที่ใกล้เต็มแล้ว! กรุณาลบโน้ตที่ไม่ใช้</div>
      )}
    </div>
  );
}
