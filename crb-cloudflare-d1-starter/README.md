# CRB Exam (Cloudflare Pages + D1) — พร้อมใช้งาน

นี่คือโปรเจกต์ “เว็บ + API + ฐานข้อมูล” แบบง่ายที่สุด:
- หน้าเว็บอยู่ใน `public/`
- API อยู่ใน `functions/`
- ฐานข้อมูลใช้ Cloudflare D1 (binding ชื่อ `DB`)
- Schema อยู่ใน `schema.sql`

## วิธีทำแบบสั้นที่สุด (5 นาที)

### 1) อัปโปรเจกต์นี้ขึ้น GitHub
สร้าง repo ใหม่ แล้วอัปโหลดไฟล์ทั้งหมดใน zip นี้ขึ้นไป

### 2) สร้าง D1 Database
Cloudflare Dashboard → **Storage & Databases → D1 → Create database**
ตั้งชื่ออะไรก็ได้ (เช่น `crb_exam_db`)

### 3) สร้าง Pages Project จาก GitHub
Cloudflare Dashboard → **Workers & Pages → Create application → Pages → Connect to Git**
Build:
- Framework: None/Static
- Output directory: `public`
- Build command: เว้นว่าง

### 4) Bind D1 เข้ากับ Pages
Pages Project → **Settings → Bindings → Add → D1 database**
- Variable name: `DB`
- เลือกฐานที่สร้างไว้
แล้วกด **Redeploy**

### 5) ใส่ตาราง (Schema)
ไปที่ D1 database → **Console/Query**
คัดลอกไฟล์ `schema.sql` ไปวาง แล้ว Run

## ทดสอบ
- เปิดเว็บ: https://<your-project>.pages.dev
- เปิด API:
  - /users
  - /bookings
  - /auth/login
