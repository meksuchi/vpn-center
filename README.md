VPN Center — GitHub Pages One-Page (Mobile Priority + Dark/Light)

หน้าเว็บ:
- Home: /vpn-center/
- Admin: /vpn-center/#admin

จุดเด่นเวอร์ชันนี้:
- Mobile-first layout
- Priority section สำหรับมือถือ
- Countdown เวลาใช้งานคงเหลือ
- Dark mode / Light mode
- หน้าเว็บและหน้า Admin อยู่ใน index.html เดียวกัน
- ไม่มีโฟลเดอร์ admin และไม่มี path ../ ให้พังบน GitHub Pages

ไฟล์ที่ต้องอัป:
- index.html
- styles.css
- admin.css
- app.js
- admin.js
- db.js
- favicon.svg
- 404.html
- .nojekyll


Dark mode contrast fix:
- ปรับข้อความ ปุ่ม label input placeholder modal countdown package step และ SweetAlert
- ปรับหน้า Admin สำหรับ dark mode โดยเฉพาะ
- ปุ่มหลักใช้ตัวอักษรขาวและ gradient contrast สูง
- ปุ่มรองและ border ชัดขึ้นบนพื้นหลังมืด
