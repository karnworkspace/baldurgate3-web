# 📘 Master Document — BG3 Guide

> **กติกา: ทุกครั้งที่มีการเปลี่ยนแปลงสำคัญในโปรเจกต์ (โครงสร้าง, เทคนิค, การออกแบบ, เนื้อหาหมวดใหม่) ต้องมาอัปเดตไฟล์นี้เสมอ** พร้อมลงบันทึกใน Changelog ท้ายไฟล์

---

## 1. ที่มาที่ไป

- เจ้าของโปรเจกต์เล่น Baldur's Gate 3 และต้องการ **บทสรุปภาษาไทยส่วนตัว** ที่เปิดอ่านจากมือถือระหว่างเล่นเกมได้ทันที
- Guide ภาษาอังกฤษที่มีอยู่อ่านช้า สปอยล์ปนมั่ว และ UI ไม่เหมาะกับการเปิดเร็วๆ ระหว่างเล่น
- จึงสร้างเป็น **เว็บ local** รันบนคอม แล้วให้มือถือใน Wi-Fi เดียวกันเปิดอ่านเป็นหลัก
- ภายหลังสามารถ **deploy เป็น static site ฟรี** ได้ (เช่น GitHub Pages) ถ้าอยากเปิดจากข้างนอกบ้านหรือแชร์ลิงก์ให้คนอื่น

## 2. แนวคิดหลัก

1. **อ่านเร็วต้องมาก่อน** — คนอ่านกำลังเล่นเกมค้างอยู่ ทุกหน้าต้องมี "สรุปเร็ว" บนสุด อ่าน 3 บรรทัดรู้เรื่อง
2. **สปอยล์ต้องเลือกเปิดเอง** — ผลลัพธ์ของทางเลือกทั้งหมดถูกพับไว้ใน collapsible block (`::: details`) เท่านั้น เนื้อหาส่วนอื่นต้องอ่านได้โดยไม่โดนสปอยล์
3. **ภาษาไทยแบบคนเล่นจริง** — ไม่แปลชื่อเฉพาะ (คน/สถานที่/ไอเทม/สเปล คงเป็นอังกฤษเพื่อเทียบกับในเกมได้) อธิบายแบบเพื่อนเล่าให้ฟัง
4. **Checklist ทุกเควส** — ใช้ markdown task list ให้ไล่เช็คได้ว่าทำอะไรไปแล้ว
5. **เรียบง่ายที่สุด** — ไม่มี backend / database / login มีแค่ Markdown + static site generator ขยายเนื้อหา = เพิ่มไฟล์ .md

## 3. การออกแบบ (Design)

### โครงสร้างเนื้อหา

```
docs/
├── index.md          → Dashboard: "ตอนนี้ควรอ่านอะไร" นำทางตามสถานะผู้เล่น
├── beginner/         → มือใหม่: เลือกคลาส, กฎเหล็ก, ระบบพื้นฐาน
├── quests/act-1..3/  → หน้าเควส แยกตาม Act (ครบทั้ง 3 Act)
├── items/            → รวมไอเทม/อาวุธ/เกราะ/ของเควส
├── .github/workflows/deploy.yml → CI/CD deploy → GitHub Pages
├── companions/       → ตาราง Companion + ทีมแนะนำ
├── builds/           → Build มือใหม่ (Fighter / Cleric / Ranger)
├── glossary/         → ศัพท์ D&D อธิบายเป็นตาราง
└── templates/        → Template มาตรฐานของหน้าเควส
```

### โครงหน้าเควสมาตรฐาน (ดู `docs/templates/quest-template.md`)

สรุปเร็ว → **ที่นี่คืออะไร** → ข้อมูลเควส (มี "ควรมาตอนไหน" + "คุ้มไหม ⭐") → ต้องไปที่ไหน → วิธีทำทีละขั้น → **⚠️ ข้อควรระวัง (missable/dependency)** → รางวัล → **ถ้าข้ามจะเสียอะไร** → ผลกระทบจากตัวเลือก → Checklist → หมายเหตุไม่สปอยล์ → Spoiler (พับซ่อน)

### Spoiler Taxonomy (3 ชั้น)

| ชั้น | ที่อยู่ | ใส่อะไรได้ |
| --- | --- | --- |
| **Safe** | สรุปเร็ว, ที่นี่คืออะไร, วิธีทำ, รางวัล, Checklist | ทุกอย่างที่รู้แล้วไม่เสียอรรถรส |
| **Warning** | `⚠️ ข้อควรระวัง`, `ถ้าข้ามจะเสียอะไร` | missable / dependency / point-of-no-return (บอกว่ามีปัญหา ไม่ต้องอธิบายเหตุผลเต็ม) |
| **Spoiler** | `::: details` | full consequence, plot twist, cross-arc impact |

หลักคิด: อ่านทุกส่วนยกเว้น `::: details` แล้วยัง "surprise" ในเกมได้ = ผ่าน

### ภาษาภาพ (Visual convention)

- 📍 พื้นที่ · 🎁 รางวัล · ⚠️ ข้อควรระวัง · ✅ Checklist · 🔒 สปอยล์ · ⭐ = คะแนนความคุ้ม
- กล่อง `::: tip` = สรุปเร็ว, `::: warning` = missable/dependency block, `::: details` = spoiler

### Mobile-first

- Sidebar แบ่งกลุ่มพับได้ (Act 2/3, Companion, Build พับไว้ default เพื่อไม่รกจอมือถือ)
- ฟอนต์ 16px, line-height 1.8, checkbox ขยายให้กดง่าย (ดู `docs/.vitepress/theme/custom.css`)
- ตารางเลื่อนแนวนอนได้บนจอเล็ก

## 4. เทคนิคในการสร้าง (Technical)

| หัวข้อ | รายละเอียด |
| --- | --- |
| Static site generator | **VitePress 1.6.x** (theme default + custom CSS) |
| เนื้อหา | Markdown ล้วน อยู่ใน `docs/` |
| Runtime | **Docker** (`node:22-alpine`) — ไม่ลง Node/npm ในเครื่อง host |
| node_modules | อยู่ใน named volume `node_modules` ของ Docker ไม่โผล่บนเครื่อง |
| Dev server | `npm run dev` = `vitepress dev docs --host 0.0.0.0` port **5173** |
| เข้าจากมือถือ | `http://<IP คอม>:5173` (Wi-Fi เดียวกัน) — หา IP: `ipconfig getifaddr en0` |
| Config หลัก | `docs/.vitepress/config.mts` — sidebar/nav/search ทั้งหมดอยู่ที่นี่ |
| Search | Local search ในตัว VitePress (แปล UI เป็นไทยแล้ว) |
| URL | `cleanUrls: true` — ลิงก์ไม่มี `.html` |
| Free hosting (optional) | **GitHub Pages** ผ่าน GitHub Actions (`.github/workflows/deploy.yml`) |

### คำสั่งที่ใช้บ่อย

```bash
docker compose up        # รัน dev server (hot reload)
docker compose down      # หยุด
docker compose down -v   # หยุด + ล้าง node_modules volume (ลงใหม่รอบหน้า)
```

### วิธีเพิ่มหน้าใหม่

1. สร้าง `.md` ใน `docs/` ตามหมวด (ใช้ template ถ้าเป็นเควส)
2. เพิ่มลิงก์ใน sidebar ที่ `docs/.vitepress/config.mts`
3. เซฟ → hot reload เอง

### Deploy ขึ้น GitHub Pages (optional)

- โปรเจกต์นี้เตรียมสำหรับ **project site** ของ repo `baldurgate3-web`
- URL เป้าหมาย: `https://karnworkspace.github.io/baldurgate3-web/`
- `docs/.vitepress/config.mts` จะใช้ `base: '/baldurgate3-web/'` เฉพาะตอน build บน GitHub Actions และคง `base: '/'` สำหรับ local dev
- Workflow deploy อยู่ที่ `.github/workflows/deploy.yml`
- หลัง push ไป `main` ให้ไปที่ `Settings > Pages` และเลือก `GitHub Actions`

## 5. แผนขยายต่อ (Backlog)

### เสร็จแล้ว ✅

- [x] Act 1 หน้าเควสหลัก + hub + 7 หน้าเพิ่ม (Blighted, Dank Crypt, Risen Road, Waukeen's, Ethel, Githyanki, Underdark)
- [x] Act 2 & Act 3 หน้าเควสหลัก
- [x] หมวดไอเทม (Act 1 + Act 2/3)
- [x] Companion overview + Build มือใหม่ + Glossary
- [x] Quest template + Spoiler Taxonomy 3 ชั้น

### กำลังทำ / รอบถัดไป

- [ ] **Factual Correction Pass Act 2/3** (เพิ่งทำ Act 1 เสร็จ ต้องไล่ Act 2/3 ต่อ ให้เชื่อถือได้เท่ากัน)
- [ ] หน้า Companion รายตัว (เควสส่วนตัว + Romance)
- [ ] Build สายเวท + Build Companion เฉพาะตัว
- [ ] Checklist รวมของแต่ละ Act (missable items/quests)
- [ ] ถ้าจะย้ายจาก project site ไป user site (`karnworkspace.github.io`) ให้รีเซ็ต `base` และแยก repo ให้ตรงรูปแบบ GitHub Pages

### ประเด็นที่ยังไม่ชัวร์ (ต้อง verify ในเกม)

- **Waukeen's Rest** — จำนวน Cambion / จำนวน turn ไฟลาม / รายการ loot ที่ drop จริง
- **Auntie Ethel** — รายการ magic items ในถ้ำ cauldron (staff/wand/ring — patch-sensitive)
- **Githyanki Patrol** — จุดพบเจอ Voss ตัวจริง / loot patrol drop จริง
- **Karlach engine upgrade** — จำนวน Infernal Iron ที่ต้องใช้แต่ละครั้ง / trigger overheat แบบ deterministic
- **Withers** — trigger ที่ทำให้เขาโผล่แคมป์เอง (ถ้าไม่เปิด Crypt) — Long Rest ครั้งไหน / event ไหน

---

## 📒 Changelog

| วันที่ | รายการ |
| --- | --- |
| 2026-07-04 | สร้างโปรเจกต์เริ่มต้น: VitePress + Docker, Dashboard, มือใหม่, เควส Act 1 จำนวน 4 หน้า (Emerald Grove, Owlbear Cave, Goblin Camp, Rescue Halsin), Companion, Build, Glossary, Quest template, README |
| 2026-07-04 | Fix: เอา `lastUpdated` ออกจาก config — feature นี้ต้องใช้ git ซึ่งไม่มีใน container (node:22-alpine) ทำให้ขึ้น error `spawn git ENOENT` ทับหน้าเว็บ. ถ้าอยากใช้ในอนาคตต้องเปลี่ยน image เป็นแบบมี git + ทำโฟลเดอร์เป็น git repo |
| 2026-07-04 | เพิ่มหมวด **ของสำคัญ / ไอเทม** — `docs/items/` มี 4 หน้า: ภาพรวม, อาวุธ Act 1, เกราะ/แหวน Act 1, ของเควส Act 1 (พร้อมส่วน 'เอาไปทำอะไรต่อ' ของแต่ละชิ้น). เชื่อมลิงก์กลับหน้าเควสที่เกี่ยวข้อง (Emerald Grove → Bow of Awareness/Sussur, Owlbear Cave → ไข่, Goblin Camp → Gloves of Power ฯลฯ). Sidebar เพิ่มหมวด 🎁 ของสำคัญ / ไอเทม |
| 2026-07-04 | เติมเนื้อหา **Act 2 & Act 3** ให้เท่ากับ Act 1 — Act 2 เพิ่ม 4 หน้า (Last Light Inn, Moonrise Towers, Gauntlet of Shar, ตระกูล Thorm). Act 3 เพิ่ม 4 หน้า (Rivington, Iron Throne, House of Hope, ฉากจบ/Endings). ไอเทม Act 2 & 3 รวมใน `docs/items/act-2-3-items.md`. Sidebar อัปเดตรายการเควสทั้งหมด. หน้า index ของ Act 2/3 เดิมเอา `::: warning ยังไม่มีเนื้อหา` ออก |
| 2026-07-04 | **ยกระดับ Act 1 เป็น Act Companion Guide** — เขียนหน้า `act-1/index.md` ใหม่เป็น hub (safe first-run route, ตารางพื้นที่/เควสสำคัญ, main/side/companion/missable sections, dependency map, checklist ก่อนออก Act). เพิ่ม 7 หน้าใหม่: Dank Crypt (Withers), Blighted Village, Risen Road (Karlach), Waukeen's Rest, Auntie Ethel, Githyanki Patrol, Underdark. อัปเดต sidebar Act 1 (11 รายการ). **มาตรฐานหน้าเควสอัปเดต** — เพิ่มหมวด "ที่นี่คืออะไร", "ควรมาตอนไหน", "คุ้มไหม ⭐", "⚠️ ข้อควรระวัง (missable/dependency)", "ถ้าข้ามจะเสียอะไร" — อัปเดต `docs/templates/quest-template.md` และ Spoiler Taxonomy 3 ชั้น |
| 2026-07-04 | **Factual Correction Pass — Act 1** — แก้ข้อมูลผิด/wording overreach ในหลายหน้า: (1) Waukeen's Rest: เอา Duke Ravengard / Dammon / turn limit 5 เทิร์นออก, เปลี่ยนเป็น Florrick + Cambion 2 ตัว, Duke พบทีหลัง Act 3 (2) Risen Road (Karlach): Dammon อยู่ที่ Grove ตั้งแต่แรก ไม่ได้ย้ายมาจาก Waukeen's, ลบ "ทุก Long Rest overheat" (จริงคือ touch = ไฟลุก) (3) Dank Crypt: Withers ตามมาแคมป์เองได้แม้ไม่เปิด crypt (ไม่พลาดถาวร แค่เจอช้าลง) (4) Auntie Ethel: แยก Eye bargain (Teahouse ตอนแรก) กับ Hair reward (ในถ้ำตอน HP ต่ำ) ให้ชัด (5) Githyanki Patrol: ลด lore reveal, Voss ตัวจริง verify ว่าเจอที่จังหวะอื่น, Silver Sword ที่ Act 3 ไม่ใช่ patrol drop (6) index.md dependency map + checklist sync ให้ตรง. Backlog master.md sync + section "ประเด็นที่ยังไม่ชัวร์" |
| 2026-07-04 | **Cleanup Pass — Act 1** — sync `act-1/index.md` ให้ตรงกับ correction ทุกจุด (เอาข้อความเก่า "Duke rescue" / "Dammon ย้ายไป Grove" / "สำคัญที่สุดในเกม" / "Nautiloid chest ที่ Ragzlin ถืออยู่" ออก → เปลี่ยนเป็นข้อความที่แม่นและอ่อนลง). ลบ internal QA phrases (`verify per-run`, `verify per-fight`, `verify แต่ละชิ้นในเกม`, `verify per playthrough`) ออกจากทุกหน้า public — rewrite เป็น wording กลางแทน. Public docs pass grep clean แล้ว. Dev notes ที่ยังไม่ชัวร์ยังอยู่ใน `master.md` เท่านั้น (ไม่ served) |
| 2026-07-04 | **เตรียม GitHub Pages deploy** — เพิ่ม `docs:build` / `docs:preview` scripts, ตั้ง `base` แบบ dynamic สำหรับ project site (`/baldurgate3-web/`) เฉพาะตอน build บน GitHub Actions, สร้าง `.github/workflows/deploy.yml`, และอัปเดต README/master.md ให้มีขั้นตอน deploy ของบัญชี `karnworkspace` |
| 2026-07-04 | **Verification pass — deploy setup** — verify: (1) local Docker build → `href="/assets/..."` (base `/`) (2) simulated GH Actions build (`GITHUB_ACTIONS=true`) → `href="/baldurgate3-web/assets/..."` (base ถูกสลับตาม env) (3) `package-lock.json` มีอยู่ (จำเป็นสำหรับ `npm ci` ใน workflow) (4) `docs:build` script + output path `docs/.vitepress/dist` ตรงกับ workflow (5) Docker-first local flow ยังทำงานปกติ (dev server ที่ 5173 online). sync README/master.md เรื่อง Act 2/3 "โครง" ให้ตรงสถานะปัจจุบัน |
