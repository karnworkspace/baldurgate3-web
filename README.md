# 🎲 BG3 Guide — คู่มือ Baldur's Gate 3 ภาษาไทย

เว็บ local สำหรับเปิดอ่านบทสรุป / Quest Guide / Checklist / Build จากมือถือระหว่างเล่นเกม
สร้างด้วย VitePress + Markdown — ไม่มี backend, ไม่มี database, ไม่ต้อง login

## วิธีรัน (Docker — ไม่ต้องลง Node ในเครื่อง)

```bash
docker compose up
```

รอจนขึ้นข้อความ `Local: http://localhost:5173` แล้ว:

- **เปิดจากคอม:** http://localhost:5173
- **เปิดจากมือถือ (Wi-Fi เดียวกัน):** `http://<IP ของคอม>:5173`

หา IP ของคอม (macOS):

```bash
ipconfig getifaddr en0
```

เช่นได้ `192.168.1.50` → เปิดมือถือที่ `http://192.168.1.50:5173`

หยุดเซิร์ฟเวอร์: กด `Ctrl+C` หรือ `docker compose down`

## วิธีรัน (ถ้ามี Node ในเครื่อง)

```bash
npm install
npm run dev     # เปิด host 0.0.0.0 อยู่แล้ว มือถือเข้าได้เลย
```

## Deploy ขึ้น GitHub Pages

โปรเจกต์นี้เตรียมไว้สำหรับ **project site** ของบัญชี `karnworkspace` แล้ว

- ถ้า repo ชื่อ `baldurgate3-web`
- URL จะเป็น `https://karnworkspace.github.io/baldurgate3-web/`

สิ่งที่ต้องทำ:

1. สร้าง repo public ชื่อ `baldurgate3-web` บน GitHub
2. push โค้ดขึ้น branch `main`
3. ไปที่ `Settings > Pages`
4. ตรง `Build and deployment > Source` เลือก `GitHub Actions`
5. รอ workflow `.github/workflows/deploy.yml` ทำงานจนเสร็จ

หมายเหตุ:

- ถ้าเปลี่ยนชื่อ repo ต้องแก้ค่า `githubProjectRepo` ใน `docs/.vitepress/config.mts`
- local dev ยังรันที่ `/` ตามปกติ แต่ตอน build บน GitHub Actions จะใช้ `base` เป็น `/${repo-name}/`

## โครงสร้างโปรเจกต์

```
docs/
├── .vitepress/config.mts   # ตั้งค่าเว็บ + sidebar (เพิ่มหน้าใหม่ต้องมาเพิ่มลิงก์ที่นี่)
├── index.md                # หน้าแรก (Dashboard)
├── beginner/               # คู่มือมือใหม่
├── quests/
│   ├── act-1/              # เควส Act 1 (hub + 11 หน้า)
│   ├── act-2/              # เควส Act 2
│   └── act-3/              # เควส Act 3
├── companions/             # ข้อมูล Companion
├── builds/                 # Build guide
├── glossary/               # คำศัพท์
└── templates/              # Template สำหรับเขียนหน้าเควสใหม่
```

## วิธีเพิ่มหน้าเควสใหม่

1. คัดลอกโครงจาก `docs/templates/quest-template.md`
2. สร้างไฟล์ `.md` ใหม่ใน `docs/quests/act-X/`
3. เพิ่มลิงก์ใน sidebar ที่ `docs/.vitepress/config.mts`
4. เซฟแล้วเว็บรีเฟรชเอง (hot reload)

รายละเอียดแนวคิดและการออกแบบทั้งหมด อ่านที่ [master.md](./master.md)
