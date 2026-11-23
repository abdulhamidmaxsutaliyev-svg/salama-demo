/* =========================================================
   api/send.js — bron ma'lumotini Telegram botga yuboradi
   ---------------------------------------------------------
   Bu fayl brauzerda emas, SERVERDA (Vercel) ishlaydi.
   Shuning uchun botning maxfiy tokeni shu yerda xavfsiz turadi:
   mehmonlar uni hech qachon ko'rmaydi.

   Vercel'da 2 ta "Environment Variable" qo'shish kerak:
     TELEGRAM_BOT_TOKEN  — @BotFather bergan token
     TELEGRAM_CHAT_ID    — xabar boradigan chat (admin yoki guruh) ID si
   Batafsil: README.md
   ========================================================= */

// Matnni tozalaymiz: bo'sh joylarni olib tashlaymiz va uzunligini cheklaymiz
function clean(value, maxLength) {
    return String(value == null ? "" : value).trim().slice(0, maxLength);
}

// Telegram HTML formatini buzadigan belgilarni xavfsiz qilamiz
function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

module.exports = async function handler(req, res) {
    // Faqat POST so'rovlarini qabul qilamiz
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ ok: false, error: "Faqat POST" });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
        return res.status(500).json({ ok: false, error: "Server sozlanmagan" });
    }

    const body = req.body || {};

    // Spam-bot yashirin maydonni to'ldirgan bo'lsa, jimgina "ok" deymiz
    if (clean(body.website, 100)) {
        return res.status(200).json({ ok: true });
    }

    const name = clean(body.name, 60);
    const phone = clean(body.phone, 20);
    const date = clean(body.date, 10);
    const time = clean(body.time, 5);
    const guests = clean(body.guests, 3);
    const comment = clean(body.comment, 500);

    // Serverda ham tekshiramiz: brauzerdagi tekshiruvni chetlab o'tish mumkin
    const phoneDigits = phone.replace(/\D/g, "");
    const valid =
        name.length >= 2 &&
        (phoneDigits.length === 9 || (phoneDigits.length === 12 && phoneDigits.startsWith("998"))) &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        /^\d{2}:\d{2}$/.test(time) &&
        /^(\d{1,2}|10\+)$/.test(guests);

    if (!valid) {
        return res.status(400).json({ ok: false, error: "Ma'lumotlar noto'g'ri" });
    }

    // Sanani o'qishga qulay qilamiz: 2026-11-25 -> 25.11.2026
    const [year, month, day] = date.split("-");

    const lines = [
        "🔔 <b>Yangi bron</b>",
        "",
        `👤 ${escapeHtml(name)}`,
        `📞 ${escapeHtml(phone)}`,
        `📅 ${day}.${month}.${year}, ${time}`,
        `👥 ${escapeHtml(guests)} kishi`,
    ];
    if (comment) {
        lines.push(`📝 ${escapeHtml(comment)}`);
    }

    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                text: lines.join("\n"),
                parse_mode: "HTML",
            }),
        });

        if (!response.ok) {
            return res.status(502).json({ ok: false, error: "Telegram xabarni qabul qilmadi" });
        }

        return res.status(200).json({ ok: true });
    } catch (error) {
        return res.status(502).json({ ok: false, error: "Telegramga ulanib bo'lmadi" });
    }
};
