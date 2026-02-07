# ✦ Note Save Diary ✦

Web application สำหรับจดโน้ตและจัดการ Deadline สไตล์ Anime Night Sky พร้อมปฏิทินไทย (พ.ศ.) สร้างด้วย **Next.js 16** + **Supabase**
Link → *https://github.com/Dparamet/Note-Save-Diary-by-Copilot-4.6*

> 🤖 โปรเจกต์นี้สร้างด้วยความช่วยเหลือจาก **GitHub Copilot (Claude Opus 4.6)**

---

## ✨ ฟีเจอร์หลัก (Features)

- 📝 **จดโน้ต**: เพิ่ม แก้ไข ลบ และเช็คสถานะเสร็จ/ยังไม่เสร็จ
- 📅 **ปฏิทินไทย (พ.ศ.)**: คลิกเลือกวันเพื่อดู/เพิ่มโน้ต พร้อมจุดสีบอกสถานะ
- ⏰ **ระบบ Deadline**: ตั้ง Deadline ให้โน้ต พร้อมสีบอกความเร่งด่วน (เขียว/เหลือง/แดง)
- 🕐 **นาฬิกาไทย**: แสดงเวลาจริง Timezone Asia/Bangkok
- 💾 **แสดงพื้นที่เก็บข้อมูล**: Progress bar แสดงการใช้งาน จำกัด 50 MB
- 🎨 **ธีม Anime Night Sky**: พื้นหลังท้องฟ้ากลางคืน ดาวกระพริบ Glassmorphism UI
- 📱 **Responsive Design**: รองรับการใช้งานทุกหน้าจอ

---

## 🎯 เทคโนโลยีที่ใช้ (Tech Stack)

- **Next.js 16** — React Framework พร้อม Turbopack
- **React 19** — UI Library
- **Supabase** — PostgreSQL Database + Auth
- **Tailwind CSS v4** — สไตล์และความสวยงาม
- **TypeScript 5** — Type-safe Development
- **GitHub Copilot (Claude Opus 4.6)** — AI ช่วยเขียนโค้ด

---

## 📅 ระบบปฏิทินและ Deadline

| จุดสี | ความหมาย |
|---|---|
| 🟣 จุดชมพู | วันที่มีโน้ต |
| 🟡 จุดเหลือง | วันที่มี Deadline กำลังจะถึง |
| 🔴 จุดแดง | วันที่ Deadline เกินกำหนดแล้ว |

**สถานะ Deadline บนโน้ต:**
- 🟢 `ยังสบาย` — เหลือมากกว่า 2 วัน
- 🟡 `ใกล้ถึงแล้ว` — เหลือไม่ถึง 2 วัน
- 🔴 `เลยกำหนด` — เกิน Deadline แล้ว

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```
to_do/
├── app/
│   ├── components/
│   │   ├── Calendar.tsx       # ปฏิทินไทย + จุด Deadline
│   │   ├── NoteCard.tsx       # การ์ดโน้ต แก้ไข/ลบ/Deadline
│   │   ├── NoteInput.tsx      # ช่องเพิ่มโน้ต + เลือก Deadline
│   │   ├── StarBackground.tsx # ดาวกระพริบ
│   │   ├── StorageBar.tsx     # แถบพื้นที่เก็บข้อมูล
│   │   ├── SummaryCards.tsx   # การ์ดสรุป ทั้งหมด/เสร็จ/รอ
│   │   └── ThaiClock.tsx      # นาฬิกาเวลาไทย
│   ├── styles/
│   │   └── anime.css          # CSS ธีม Anime ทั้งหมด
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # หน้าหลัก — จัดการ State & CRUD
├── lib/
│   ├── supabase.ts            # Supabase Client
│   └── types.ts               # TypeScript Interfaces
├── .env.local                 # Credentials (ไม่ commit)
├── package.json
└── tsconfig.json
```

---

## 🚀 วิธีรันโปรเจกต์ (How to Run)

### 1. Clone โปรเจกต์มาเครื่อง

```bash
git clone https://github.com/Dparamet/Note-Save-Diary-by-Copilot-4.6.git
cd Note-Save-Diary-by-Copilot-4.6
```

### 2. ติดตั้ง Dependencies

```bash
npm install
```

### 3. ตั้งค่า Supabase

1. สร้างโปรเจกต์ใหม่ที่ [supabase.com](https://supabase.com/)
2. ไปที่ **Table Editor** สร้างตาราง `ToDoList` ตามนี้:

| Column | Type | Default | Nullable |
|---|---|---|---|
| `id` | int8 | auto-increment | No (PK) |
| `Task` | text | — | No |
| `Is_Completed` | boolean | `false` | No |
| `Note_Date` | text | — | Yes |
| `Created_At` | text | — | Yes |
| `Deadline` | text | — | Yes |

3. ไปที่ **Authentication → Policies** เพิ่ม RLS Policies:

| Policy | Operation | Role | Expression |
|---|---|---|---|
| Enable select | SELECT | `anon` | `true` |
| Enable insert | INSERT | `anon` | `true` |
| Enable update | UPDATE | `anon` | `true` |
| Enable delete | DELETE | `anon` | `true` |

### 4. สร้างไฟล์ `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

หาได้จาก Supabase: **Settings → API → Project URL** และ **anon public key**

### 5. รันเซิร์ฟเวอร์

```bash
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) 🎉

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**✦ จดทุกอย่าง ก่อนจะลืม ✦**

*Note Save Diary — Built with 💜 and GitHub Copilot (Claude Opus 4.6)*

</div>
