# Pooilgroup Design Hub

รวมทุก design project ของ Pooilgroup ไว้ที่ URL เดียว สำหรับส่งให้ทีมออกแบบและทีมพัฒนา

## โครงสร้าง

```
pooil-hub/
├── index.html              ← หน้า hub หลัก (ลิสต์ทุกโปรเจกต์)
├── docuflow/               ← ระบบจัดการเอกสาร
├── recruit/                ← ระบบรับสมัครพนักงาน + CashHub
├── pooil-app/              ← แอป Pooil (Offline-ready)
└── repairs/                ← AuditMe Repairs
```

## วิธีอัปขึ้น Vercel (ไม่ต้องลง git)

1. **บีบ folder นี้เป็น zip** หรือเก็บไว้ทั้ง folder
2. เข้า [vercel.com/new](https://vercel.com/new) → Login ด้วย Google
3. **ลาก folder `pooil-hub` วาง** ที่หน้า New Project
4. ตั้งชื่อโปรเจกต์ Vercel เช่น `pooil-preview`
5. กด **Deploy** — รอประมาณ 30 วินาที
6. ได้ URL พร้อมใช้:
   - **`pooil-preview.vercel.app`** → หน้า hub
   - `pooil-preview.vercel.app/docuflow` → DocuFlow
   - `pooil-preview.vercel.app/recruit` → Recruit
   - `pooil-preview.vercel.app/pooil-app` → Pooil App
   - `pooil-preview.vercel.app/repairs` → AuditMe Repairs

## วิธีอัปเดต / เพิ่มโปรเจกต์

- **อัปเดตโปรเจกต์เดิม**: แก้ไฟล์ใน folder ย่อย → ลาก folder ใหม่ขึ้น Vercel อีกครั้ง (ทับของเดิม)
- **เพิ่มโปรเจกต์ใหม่**: สร้าง folder ใหม่ใน `pooil-hub/` → เพิ่ม card ใน `index.html` → อัปขึ้นใหม่

## เปิดดูเฉพาะเครื่อง (ไม่อัปขึ้นเว็บ)

ดับเบิลคลิก `index.html` ได้เลย — ทุก link ใช้ relative path ทำงานได้แบบ offline

## ส่งให้ใครใช้

- **ทีมออกแบบ** — เปิดดูตัวอย่างที่เสร็จแล้ว ใช้เป็น reference ปรับ Figma/design ต่อ
- **ทีมพัฒนา (Dev)** — ดูเป้าหมาย UI/UX แล้วเอา source code จาก Claude ไปทำ production version
- **คณะผู้บริหาร** — รีวิวงานออกแบบทั้งหมดในที่เดียว
