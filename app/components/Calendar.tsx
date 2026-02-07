"use client";

import { useState } from "react";
import { NoteItem } from "@/lib/types";

const DAY_LABELS = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

const THAI_MONTHS = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน",
  "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม",
  "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม",
];

const THAI_MONTHS_SHORT = [
  "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
  "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
];

function getTodayThai() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Bangkok" });
}

function getThaiYear(year: number) {
  return year + 543;
}

function formatThaiDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return `${d} ${THAI_MONTHS_SHORT[m - 1]} ${y + 543}`;
}

interface CalendarProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  datesWithNotes: Set<string>;
  datesWithDeadlines: Set<string>;
  /** All notes for deadline detail preview */
  allNotes: NoteItem[];
}

export default function Calendar({
  selectedDate, onSelectDate, datesWithNotes, datesWithDeadlines, allNotes,
}: CalendarProps) {
  const todayStr = getTodayThai();
  const [todayY, todayM] = todayStr.split("-").map(Number);

  const [viewYear, setViewYear] = useState(todayY);
  const [viewMonth, setViewMonth] = useState(todayM);

  const daysInMonth = new Date(viewYear, viewMonth, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth - 1, 1).getDay();

  const prevMonth = () => {
    if (viewMonth === 1) { setViewMonth(12); setViewYear(viewYear - 1); }
    else setViewMonth(viewMonth - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 12) { setViewMonth(1); setViewYear(viewYear + 1); }
    else setViewMonth(viewMonth + 1);
  };

  const goToday = () => {
    setViewYear(todayY);
    setViewMonth(todayM);
    onSelectDate(todayStr);
  };

  const days: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const formatDate = (day: number) => {
    const m = String(viewMonth).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${viewYear}-${m}-${d}`;
  };

  // Deadlines for the selected date
  const selectedDeadlines = allNotes.filter(
    (n) => n.Deadline === selectedDate && !n.Is_Completed
  );
  // Notes created on the selected date
  const selectedCreated = allNotes.filter(
    (n) => n.Note_Date === selectedDate
  );

  // Count deadlines this month for summary
  const deadlinesThisMonth = allNotes.filter((n) => {
    if (!n.Deadline || n.Is_Completed) return false;
    return n.Deadline.startsWith(`${viewYear}-${String(viewMonth).padStart(2, "0")}`);
  });

  return (
    <div className="calendar-card">
      <div className="calendar-header">
        <button onClick={prevMonth} className="calendar-nav-btn">◀</button>
        <div className="flex items-center gap-2">
          <span className="calendar-title">
            {THAI_MONTHS[viewMonth - 1]} {getThaiYear(viewYear)}
          </span>
          <button onClick={goToday} className="calendar-nav-btn" title="วันนี้">
            วันนี้
          </button>
        </div>
        <button onClick={nextMonth} className="calendar-nav-btn">▶</button>
      </div>

      {/* Deadline count for this month */}
      {deadlinesThisMonth.length > 0 && (
        <div className="calendar-month-info">
          ⏰ เดือนนี้มี <strong>{deadlinesThisMonth.length}</strong> deadline ที่ยังไม่เสร็จ
        </div>
      )}

      <div className="calendar-grid">
        {DAY_LABELS.map((label) => (
          <div key={label} className="calendar-day-label">{label}</div>
        ))}

        {days.map((day, i) => {
          if (day === null) {
            return <div key={`empty-${i}`} className="calendar-day calendar-day-empty" />;
          }

          const dateStr = formatDate(day);
          const isToday = dateStr === todayStr;
          const isSelected = dateStr === selectedDate;
          const hasNotes = datesWithNotes.has(dateStr);
          const hasDeadline = datesWithDeadlines.has(dateStr);

          // Check if deadline is overdue
          const isOverdue = hasDeadline && dateStr < todayStr;

          let className = "calendar-day";
          if (isToday && isSelected) className += " calendar-day-today calendar-day-selected";
          else if (isToday) className += " calendar-day-today";
          else if (isSelected) className += " calendar-day-selected";
          if (hasDeadline) className += isOverdue ? " calendar-day-overdue" : " calendar-day-deadline";

          return (
            <button
              key={dateStr}
              className={className}
              onClick={() => onSelectDate(dateStr)}
              title={
                hasDeadline && hasNotes
                  ? "มีโน้ต + deadline"
                  : hasDeadline
                  ? "มี deadline"
                  : hasNotes
                  ? "มีโน้ต"
                  : undefined
              }
            >
              <span>{day}</span>
              <div className="calendar-dots">
                {hasNotes && <span className="calendar-dot" />}
                {hasDeadline && <span className={`calendar-dot ${isOverdue ? "calendar-dot-overdue" : "calendar-dot-deadline"}`} />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="calendar-legend">
        <div className="calendar-legend-item">
          <span className="calendar-dot" /> โน้ต
        </div>
        <div className="calendar-legend-item">
          <span className="calendar-dot calendar-dot-deadline" /> Deadline
        </div>
        <div className="calendar-legend-item">
          <span className="calendar-dot calendar-dot-overdue" /> เลยกำหนด
        </div>
      </div>

      {/* Selected date detail panel */}
      {(selectedDeadlines.length > 0 || selectedCreated.length > 0) && (
        <div className="calendar-detail">
          <div className="calendar-detail-title">
            📋 {formatThaiDate(selectedDate)}
          </div>

          {selectedDeadlines.length > 0 && (
            <div className="calendar-detail-section">
              <div className="calendar-detail-heading">⏰ Deadline วันนี้:</div>
              {selectedDeadlines.map((n) => (
                <div key={n.id} className="calendar-detail-item calendar-detail-deadline">
                  <span className="calendar-detail-dot deadline" />
                  {n.Task}
                </div>
              ))}
            </div>
          )}

          {selectedCreated.length > 0 && (
            <div className="calendar-detail-section">
              <div className="calendar-detail-heading">📝 โน้ตของวันนี้: {selectedCreated.length} รายการ</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
