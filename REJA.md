# SALAMA (demo): loyiha rejasi

Papka nomi `ROYAL-TABLE` bo'lib qoldi. Sayt esa endi **Salama** restorani uchun namunaviy demo sifatida qilingan: yorqin va zamonaviy uslub, Unsplash rasmlari.

Tugagan ishlarga ✅ belgisi qo'yilgan. Keyingi qadamlar ☐ bilan belgilangan.

---

## ✅ 0. Tayyorgarlik
- [x] VS Code o'rnatildi
- [x] ROYAL-TABLE papkasi ochildi
- [x] Birinchi HTML sahifa yozildi (o'zingiz yozgan fayl: `darslar/1-dars.html`)

## ✅ 1. HTML: sahifalar tuzilishi
- [x] `index.html`: bosh sahifa
- [x] `menu.html`: menyu
- [x] `about.html`: biz haqimizda
- [x] `contact.html`: aloqa va xarita
- [x] `reservation.html`: stol band qilish formasi

## ✅ 2. CSS: premium dizayn
- [x] `css/style.css`: krem, terrakota va qum ranglari, Marokash arkalari, yumaloq kartochkalar
- [x] Flexbox va Grid yordamida joylashuv
- [x] Telefon va planshetga moslashuv (media queries)

## ✅ 3. JavaScript: jonli qismlar
- [x] Telefondagi ☰ menyu
- [x] Menyu filtri (salatlar, issiq taomlar va boshqalar)
- [x] Formani tekshirish (ism, telefon, sana, vaqt)
- [x] Elementlarning chiroyli paydo bo'lishi

## ✅ 4. Telegram bot (kodi tayyor)
- [x] `api/send.js`: bronni botga yuboradigan server funksiyasi
- [x] Sayt Telegram ichida Mini App bo'lib ochilishiga tayyor

---

## ☐ 5. Haqiqiy ma'lumotlarni qo'yish
- [ ] Unsplash rasmlarini restoranning o'z suratlariga almashtirish (`images/RASMLAR.txt`)
- [ ] Telefon raqami, manzil va ish vaqtini haqiqiysiga almashtirish
- [ ] Menyudagi taomlar va narxlarni to'g'rilash
- [ ] Xaritadagi manzilni to'g'rilash (`contact.html`)

## ☐ 6. Internetga chiqarish (bepul)
- [ ] GitHub'da akkaunt ochib, kodni yuklash
- [ ] Vercel'da akkaunt ochib, saytni GitHub'dan ulash
- [ ] Natijada sayt `royal-table.vercel.app` kabi manzilda ochiladi

## ☐ 7. Botni ulash
- [ ] @BotFather orqali bot yaratish va token olish
- [ ] Chat ID ni aniqlash
- [ ] Vercel'ga `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` ni qo'shish
- [ ] @BotFather'da "Menu Button" ga sayt manzilini qo'yish
- [ ] Sinov: bron qilib, xabar Telegramga kelishini tekshirish

Batafsil ko'rsatma: `README.md`

---

## ⏳ Keyinroq
- Zal xaritasi (mehmon stolni o'zi tanlaydi)
- Sodiqlik kartasi
- Mobil ilova

---

## 📚 Kodni o'rganish tartibi

Fayllarni quyidagi tartibda oching va izohlarini (`<!-- -->` va `/* */`) o'qing:

1. `darslar/1-dars.html`: o'zingiz yozgan skelet
2. `index.html`: sahifa qanday qismlardan tuzilgan
3. `css/style.css`: har bir bo'lim raqamlangan, 1-bo'limdan boshlang
4. `menu.html` va `js/main.js` dagi 5-bo'lim: filtr qanday ishlaydi
5. `reservation.html` va `js/main.js` dagi 6-bo'lim: forma qanday tekshiriladi
6. `api/send.js`: server qanday qilib Telegramga xabar yuboradi

💡 **Eng yaxshi o'rganish usuli:** biror narsani o'zgartiring, saqlang va brauzerda **F5** bosib natijani ko'ring. Masalan, `css/style.css` dagi `--primary` rangini `#2a7de1` ga almashtirib ko'ring.
