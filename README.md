# Node Express App 🚀

โปรเจกต์นี้เป็นเว็บแอปพลิเคชันที่พัฒนาด้วย **Node.js + Express**  
ใช้โครงสร้างแบบ MVC และมีการจัดการ route, view (EJS) และ static file อย่างเป็นระบบ  
เหมาะสำหรับใช้เป็นโปรเจกต์ฝึกงาน / การเรียน / ตัวอย่าง Backend พื้นฐาน

---

## 🛠 เทคโนโลยีที่ใช้
- Node.js
- Express.js
- EJS (Embedded JavaScript)
- HTML / CSS / JavaScript
- Git & GitHub

---

## 📁 โครงสร้างโปรเจกต์
node-express-app/
├─ app.js
├─ package.json
├─ package-lock.json
├─ controller/
├─ models/
├─ routes/
├─ views/
│ └─ partials/
│ ├─ nav.ejs
│ ├─ topbar.ejs
│ ├─ topbar2.ejs
│ └─ filter.ejs
├─ public/
└─ .gitignore


---

## ▶️ วิธีติดตั้งและรันโปรเจกต์

### 1. Clone โปรเจกต์
```bash
git clone https://github.com/Aekpavit/node-express-app.git
cd node-express-app
2. ติดตั้ง dependencies
npm install
3. รันเซิร์ฟเวอร์
npm start
หรือ

node app.js
เปิดเว็บที่ 👉 http://localhost:3000

📌 ฟีเจอร์หลัก
จัดการ Route ด้วย Express

แยก Controller / Model / View

ใช้ EJS partials สำหรับ layout

รองรับ static files (CSS, JS, Images)

👨‍💻 ผู้พัฒนา
GitHub: Aekpavit

📄 License
โปรเจกต์นี้จัดทำเพื่อการศึกษา
