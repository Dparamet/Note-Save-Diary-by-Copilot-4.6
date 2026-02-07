"use client";

import { useState } from "react";
import { NoteItem } from "@/lib/types";

const THAI_MONTHS_SHORT = [
  "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
  "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
];

function formatThaiDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return `${d} ${THAI_MONTHS_SHORT[m - 1]} ${y + 543}`;
}

function formatThaiDateTime(dateStr: string): string {
  // Could be "YYYY-MM-DD HH:mm" or just "YYYY-MM-DD"
  const [datePart, timePart] = dateStr.split(" ");
  const formatted = formatThaiDate(datePart);
  return timePart ? `${formatted} ${timePart}` : formatted;
}

function getDeadlineStatus(deadline: string): "overdue" | "soon" | "ok" {
  const now = new Date();
  const todayStr = now.toLocaleDateString("en-CA", { timeZone: "Asia/Bangkok" });
  const today = new Date(todayStr);
  const dl = new Date(deadline);
  const diffDays = Math.ceil((dl.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return "overdue";
  if (diffDays <= 2) return "soon";
  return "ok";
}

interface NoteCardProps {
  item: NoteItem;
  deleteConfirm: number | null;
  onToggle: (id: number, current: boolean) => void;
  onDelete: (id: number) => void;
  onConfirmDelete: (id: number | null) => void;
  onEdit: (id: number, newText: string) => void;
  onSetDeadline: (id: number, deadline: string | null) => void;
}

export default function NoteCard({
  item,
  deleteConfirm,
  onToggle,
  onDelete,
  onConfirmDelete,
  onEdit,
  onSetDeadline,
}: NoteCardProps) {
  const isDone = item.Is_Completed;
  const isConfirming = deleteConfirm === item.id;
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.Task);
  const [showDeadlinePicker, setShowDeadlinePicker] = useState(false);

  const handleSave = () => {
    if (editText.trim() && editText !== item.Task) {
      onEdit(item.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(item.Task);
    setIsEditing(false);
  };

  const deadlineStatus = item.Deadline && !isDone ? getDeadlineStatus(item.Deadline) : null;

  return (
    <div className={`note-card ${isDone ? "note-card-done" : "note-card-active"} ${deadlineStatus === "overdue" ? "note-card-overdue" : ""}`}>
      <div className="flex items-start gap-3">
        {/* Toggle */}
        <button
          onClick={() => onToggle(item.id, isDone)}
          className={`note-toggle ${isDone ? "note-toggle-done" : "note-toggle-active"}`}
        >
          {isDone && (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="edit-area">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSave();
                  if (e.key === "Escape") handleCancel();
                }}
                className="edit-input"
                autoFocus
              />
              <div className="flex gap-1 mt-2">
                <button onClick={handleSave} className="confirm-btn edit-save">บันทึก</button>
                <button onClick={handleCancel} className="confirm-btn confirm-cancel">ยกเลิก</button>
              </div>
            </div>
          ) : (
            <>
              <p
                className={`note-text ${isDone ? "note-text-done" : "note-text-active"}`}
                onDoubleClick={() => !isDone && setIsEditing(true)}
                title={isDone ? undefined : "ดับเบิลคลิกเพื่อแก้ไข"}
              >
                {item.Task}
              </p>

              {/* Meta info row */}
              <div className="note-meta">
                {/* Created timestamp */}
                {item.Created_At && (
                  <span className="note-timestamp" title="สร้างเมื่อ">
                    🕐 {formatThaiDateTime(item.Created_At)}
                  </span>
                )}

                {/* Deadline badge */}
                {item.Deadline && !isDone && (
                  <span className={`deadline-badge deadline-${deadlineStatus}`} title="กำหนดส่ง">
                    {deadlineStatus === "overdue" ? "🔴" : deadlineStatus === "soon" ? "🟡" : "📌"}
                    {" "}{formatThaiDate(item.Deadline)}
                    {deadlineStatus === "overdue" && " (เลยกำหนด!)"}
                    {deadlineStatus === "soon" && " (ใกล้ถึง!)"}
                  </span>
                )}

                {isDone && (
                  <span className="note-done-label">✓ เสร็จแล้ว</span>
                )}
              </div>
            </>
          )}

          {/* Inline deadline picker */}
          {showDeadlinePicker && (
            <div className="note-deadline-picker">
              <input
                type="date"
                defaultValue={item.Deadline || ""}
                onChange={(e) => {
                  onSetDeadline(item.id, e.target.value || null);
                  setShowDeadlinePicker(false);
                }}
                className="deadline-date-input"
                autoFocus
              />
              <button
                onClick={() => {
                  onSetDeadline(item.id, null);
                  setShowDeadlinePicker(false);
                }}
                className="confirm-btn confirm-cancel"
              >
                ล้าง
              </button>
              <button
                onClick={() => setShowDeadlinePicker(false)}
                className="confirm-btn confirm-cancel"
              >
                ปิด
              </button>
            </div>
          )}
        </div>

        {/* Actions */}
        {!isEditing && (
          <>
            {isConfirming ? (
              <div className="flex gap-1 flex-shrink-0">
                <button onClick={() => onDelete(item.id)} className="confirm-btn confirm-delete">ลบ</button>
                <button onClick={() => onConfirmDelete(null)} className="confirm-btn confirm-cancel">ยกเลิก</button>
              </div>
            ) : (
              <div className="flex gap-1 flex-shrink-0">
                {!isDone && (
                  <>
                    <button
                      onClick={() => setShowDeadlinePicker(!showDeadlinePicker)}
                      className="note-edit-btn"
                      title="ตั้ง deadline"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="note-edit-btn"
                      title="แก้ไข"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                  </>
                )}
                <button
                  onClick={() => onConfirmDelete(item.id)}
                  className="note-delete-btn"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
