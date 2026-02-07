"use client";

interface SummaryCardsProps {
  total: number;
  done: number;
  pending: number;
}

export default function SummaryCards({ total, done, pending }: SummaryCardsProps) {
  return (
    <div className="flex gap-3 mb-5">
      <div className="summary-card summary-pink">
        <div className="summary-count">{total}</div>
        <div className="summary-label">โน้ตทั้งหมด</div>
      </div>
      <div className="summary-card summary-green">
        <div className="summary-count">{done}</div>
        <div className="summary-label">เสร็จแล้ว</div>
      </div>
      <div className="summary-card summary-amber">
        <div className="summary-count">{pending}</div>
        <div className="summary-label">ยังไม่เสร็จ</div>
      </div>
    </div>
  );
}
