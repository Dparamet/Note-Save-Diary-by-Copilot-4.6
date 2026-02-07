"use client";

const THAI_MONTHS_SHORT = [
  "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
  "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
];

function formatThaiDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return `${d} ${THAI_MONTHS_SHORT[m - 1]} ${y + 543}`;
}

interface NoteInputProps {
  value: string;
  onChange: (val: string) => void;
  onAdd: () => void;
  selectedDate: string;
  deadline: string;
  onDeadlineChange: (val: string) => void;
  disabled?: boolean;
}

export default function NoteInput({
  value, onChange, onAdd, selectedDate, deadline, onDeadlineChange, disabled,
}: NoteInputProps) {
  return (
    <div className="note-input-wrapper">
      <div className="note-input-date-label">
        📅 เพิ่มโน้ตสำหรับวันที่ <strong>{formatThaiDate(selectedDate)}</strong>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !disabled && onAdd()}
          className="note-input"
          placeholder="เขียนโน้ตที่นี่... ✏️"
          disabled={disabled}
        />
        <button onClick={onAdd} className="note-add-btn" disabled={disabled}>
          เพิ่ม
        </button>
      </div>
      {/* Deadline picker */}
      <div className="deadline-picker">
        <label className="deadline-picker-label">
          ⏰ กำหนดส่ง (Deadline):
        </label>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={deadline}
            onChange={(e) => onDeadlineChange(e.target.value)}
            className="deadline-date-input"
            min={selectedDate}
          />
          {deadline && (
            <>
              <span className="deadline-preview">
                📌 {formatThaiDate(deadline)}
              </span>
              <button
                onClick={() => onDeadlineChange("")}
                className="deadline-clear-btn"
                title="ล้าง deadline"
              >
                ✕
              </button>
            </>
          )}
        </div>
      </div>
      {disabled && (
        <div className="text-red-400 text-xs mt-1">⚠️ พื้นที่เก็บข้อมูลเต็มแล้ว!</div>
      )}
    </div>
  );
}
