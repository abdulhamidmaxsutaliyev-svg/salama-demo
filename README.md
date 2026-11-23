# Salama: restoran sayti (namunaviy demo)

Oddiy HTML, CSS va JavaScript'da yozilgan sayt. Stol band qilish so'rovlari Telegram bot orqali restoranga yuboriladi.

⚠️ **Bu demo.** Uslub salama.uz saytidan ilhomlangan: uch xil oshxona, qum va terrakota ranglari, Marokash arkalari. Lekin matn, logotip va dizayn o'zimizniki. Telefon, manzil, narxlar va rasmlar **taxminiy**. Restoran egasining roziligisiz va haqiqiy ma'lumotlarisiz bu saytni internetga uning nomidan chiqarmang.

**Rasmlar** hozircha bepul Unsplash saytidan havola orqali olinmoqda. Restoranning o'z suratlari bo'lsa, ularni `images/` papkasiga qo'yib, HTML'dagi `src="https://images.unsplash.com/..."` manzillarini `images/fayl-nomi.jpg` ga almashtiring.

## 📂 Fayllar

| Fayl | Vazifasi |
|---|---|
| `index.html` | Bosh sahifa |
| `menu.html` | Menyu va bo'limlar bo'yicha filtr |
| `about.html` | Restoran tarixi, oshpaz, qadriyatlar |
| `contact.html` | Manzil, telefon, xarita |
| `reservation.html` | Stol band qilish formasi |
| `css/style.css` | Butun sayt dizayni |
| `js/main.js` | Menyu, filtr, formani tekshirish, Telegram Mini App |
| `api/send.js` | Server funksiyasi: bronni Telegramga yuboradi |
| `images/` | Restoranning o'z rasmlari uchun joy |
| `darslar/` | O'quv mashqlari |

## 👀 Kompyuterda ko'rish

Istalgan `.html` faylni ikki marta bosing va u brauzerda ochiladi.

Forma ham tekshiriladi, lekin bronni **Telegramga yuborish** faqat sayt Vercel'ga joylangandan keyin ishlaydi.

## 🌐 Internetga chiqarish (Vercel, bepul)

1. **github.com** saytida akkaunt oching va yangi repository yarating, masalan `salama-demo`.
2. Shu papkadagi barcha fayllarni o'sha repository'ga yuklang.
3. **vercel.com** saytiga GitHub orqali kiring, **Add New → Project** ni bosing va `salama-demo` ni tanlang.
4. **Deploy** tugmasini bosing. Bir daqiqadan keyin sayt `https://salama-demo-xxxx.vercel.app` kabi manzilda ochiladi.

## 🤖 Telegram botni ulash

### 1. Bot yaratish
1. Telegramda **@BotFather** ni oching va `/newbot` buyrug'ini yuboring.
2. Botga nom va username bering (oxiri `bot` bilan tugashi kerak, masalan `salama_bron_bot`).
3. BotFather **token** beradi (`123456:ABC-...` ko'rinishida).
   ⚠️ **Bu token parol kabi maxfiy!** Uni hech kimga bermang va kod ichiga yozmang.

### 2. Chat ID ni aniqlash
Xabarlar administratorga yoki xodimlar guruhiga borishi mumkin.
1. O'zingiz yaratgan botga `/start` deb yozing. Guruh bo'lsa, botni guruhga qo'shib, guruhda biror xabar yozing.
2. Brauzerda quyidagi manzilni oching (`TOKEN` o'rniga o'z tokeningizni qo'ying):
   `https://api.telegram.org/botTOKEN/getUpdates`
3. Javobdan `"chat":{"id":123456789` qismini toping. Shu raqam sizning **Chat ID** ingiz. Guruhning ID si minus bilan boshlanadi.

### 3. Vercel'ga maxfiy ma'lumotlarni qo'shish
Vercel'da loyihangizni oching va **Settings → Environment Variables** bo'limiga kiring:

| Nomi | Qiymati |
|---|---|
| `TELEGRAM_BOT_TOKEN` | BotFather bergan token |
| `TELEGRAM_CHAT_ID` | 2-qadamda topgan raqam |

Keyin **Deployments** bo'limida **Redeploy** ni bosing.

### 4. Saytni bot ichida ochish (Mini App)
1. @BotFather'da `/mybots` buyrug'ini yuboring, botingizni tanlang, keyin **Bot Settings → Menu Button** ni bosing.
2. Sayt manzilini yuboring (`https://...vercel.app`) va tugmaga nom bering, masalan `🍽 Menyu`.
3. Endi botda pastda tugma paydo bo'ladi va sayt Telegram ichida ochiladi.

### 5. Sinov
Saytda stol band qiling. Bir necha soniyada Telegramga shunday xabar kelishi kerak:

```
🔔 Yangi bron

👤 Aziz
📞 +998 90 123 45 67
📅 25.11.2026, 19:00
👥 4 kishi
```

## ✏️ Nimani o'zgartirish kerak

Hozir saytda **namuna ma'lumotlar** turibdi. Ularni haqiqiysiga almashtiring:
- Telefon `+998 90 123 45 67`: hamma sahifalarda (VS Code'da **Ctrl + Shift + H** bilan hammasini birdan almashtirish mumkin)
- Manzil va xarita: `contact.html`
- Taomlar va narxlar: `menu.html` va `index.html`
- Telegram bot havolasi: `contact.html` dagi `href="#"`
