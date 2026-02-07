"use client";

import { supabase } from "@/lib/supabase";
import { useState, useEffect, useCallback, useMemo } from "react";
import { NoteItem, STORAGE_LIMIT_MB } from "@/lib/types";

import StarBackground from "./components/StarBackground";
import ThaiClock from "./components/ThaiClock";
import Calendar from "./components/Calendar";
import SummaryCards from "./components/SummaryCards";
import NoteInput from "./components/NoteInput";
import NoteCard from "./components/NoteCard";
import StorageBar from "./components/StorageBar";

function getTodayThai() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Bangkok" });
}

function getNowThai() {
  const now = new Date();
  const date = now.toLocaleDateString("en-CA", { timeZone: "Asia/Bangkok" });
  const time = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", hour12: false });
  return `${date} ${time}`;
}

export default function Home() {
  const [note, setNote] = useState("");
  const [deadline, setDeadline] = useState("");
  const [allNotes, setAllNotes] = useState<NoteItem[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState(getTodayThai());

  // Fetch all notes
  const fetchNotes = useCallback(async () => {
    const { data, error } = await supabase
      .from("ToDoList")
      .select("*")
      .order("id", { ascending: false });
    if (error) console.error("Error fetching:", error);
    else if (data) setAllNotes(data);
  }, []);

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      const { data, error } = await supabase
        .from("ToDoList")
        .select("*")
        .order("id", { ascending: false });
      if (!ignore) {
        if (error) console.error("Error fetching:", error);
        else if (data) setAllNotes(data);
      }
    };
    load();
    return () => { ignore = true; };
  }, []);

  // Derived state
  const datesWithNotes = useMemo(() => {
    const set = new Set<string>();
    for (const n of allNotes) {
      if (n.Note_Date) set.add(n.Note_Date);
    }
    return set;
  }, [allNotes]);

  const datesWithDeadlines = useMemo(() => {
    const set = new Set<string>();
    for (const n of allNotes) {
      if (n.Deadline && !n.Is_Completed) set.add(n.Deadline);
    }
    return set;
  }, [allNotes]);

  const filteredNotes = useMemo(() => {
    const anyHaveDate = allNotes.some((n) => n.Note_Date != null);
    if (!anyHaveDate) return allNotes;
    return allNotes.filter((n) => n.Note_Date === selectedDate);
  }, [allNotes, selectedDate]);

  const usedBytes = useMemo(() => {
    return new Blob([JSON.stringify(allNotes)]).size;
  }, [allNotes]);

  const storageFull = usedBytes >= STORAGE_LIMIT_MB * 1024 * 1024;

  // CRUD
  const addNote = async () => {
    if (!note.trim() || storageFull) return;
    const row: Record<string, unknown> = {
      Task: note,
      Is_Completed: false,
      Note_Date: selectedDate,
      Created_At: getNowThai(),
    };
    if (deadline) row.Deadline = deadline;

    let res = await supabase.from("ToDoList").insert([row]);
    if (res.error) {
      // Fallback: columns may not exist yet
      res = await supabase
        .from("ToDoList")
        .insert([{ Task: note, Is_Completed: false }]);
    }
    if (!res.error) {
      setNote("");
      setDeadline("");
      fetchNotes();
    } else {
      console.error("Error adding note:", res.error);
    }
  };

  const toggleNote = async (id: number, current: boolean) => {
    const { error } = await supabase
      .from("ToDoList")
      .update({ Is_Completed: !current })
      .eq("id", id);
    if (!error) fetchNotes();
  };

  const editNote = async (id: number, newText: string) => {
    const { error } = await supabase
      .from("ToDoList")
      .update({ Task: newText })
      .eq("id", id);
    if (!error) fetchNotes();
    else console.error("Error editing note:", error);
  };

  const setNoteDeadline = async (id: number, dl: string | null) => {
    const { error } = await supabase
      .from("ToDoList")
      .update({ Deadline: dl })
      .eq("id", id);
    if (!error) fetchNotes();
    else console.error("Error setting deadline:", error);
  };

  const deleteNote = async (id: number) => {
    const { error } = await supabase
      .from("ToDoList")
      .delete()
      .eq("id", id);
    if (!error) {
      setDeleteConfirm(null);
      fetchNotes();
    }
  };

  const totalNotes = filteredNotes.length;
  const doneNotes = filteredNotes.filter((n) => n.Is_Completed).length;

  return (
    <div className="anime-bg">
      <StarBackground />

      <div className="anime-container">
        {/* Header */}
        <div className="text-center mb-6 pt-4">
          <h1 className="anime-title">✦ My Notes ✦</h1>
          <p className="text-purple-300/80 text-sm mt-1 italic">จดไว้ก่อน เดี๋ยวลืม ~</p>
        </div>

        <ThaiClock />
        <StorageBar usedBytes={usedBytes} />
        <Calendar
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          datesWithNotes={datesWithNotes}
          datesWithDeadlines={datesWithDeadlines}
          allNotes={allNotes}
        />
        <SummaryCards total={totalNotes} done={doneNotes} pending={totalNotes - doneNotes} />
        <NoteInput
          value={note}
          onChange={setNote}
          onAdd={addNote}
          selectedDate={selectedDate}
          deadline={deadline}
          onDeadlineChange={setDeadline}
          disabled={storageFull}
        />

        {/* Notes List */}
        <div className="space-y-3">
          {filteredNotes.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <div className="empty-title">วันนี้ยังไม่มีโน้ตเลย</div>
              <div className="empty-subtitle">เลือกวันจากปฏิทิน หรือเขียนโน้ตใหม่สิ!</div>
            </div>
          )}

          {filteredNotes.map((item) => (
            <NoteCard
              key={item.id}
              item={item}
              deleteConfirm={deleteConfirm}
              onToggle={toggleNote}
              onDelete={deleteNote}
              onConfirmDelete={setDeleteConfirm}
              onEdit={editNote}
              onSetDeadline={setNoteDeadline}
            />
          ))}
        </div>

        <div className="anime-footer">✦ จดทุกอย่าง ก่อนจะลืม ✦</div>
      </div>
    </div>
  );
}