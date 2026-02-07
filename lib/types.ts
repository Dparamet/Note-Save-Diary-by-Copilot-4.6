export interface NoteItem {
  id: number;
  Task: string;
  Is_Completed: boolean;
  Note_Date: string | null;   // YYYY-MM-DD  วันที่สร้างโน้ต
  Created_At: string | null;  // YYYY-MM-DD HH:mm  เวลาที่สร้าง
  Deadline: string | null;    // YYYY-MM-DD  กำหนดส่ง/deadline
}

export const STORAGE_LIMIT_MB = 50; // Supabase free tier limit
