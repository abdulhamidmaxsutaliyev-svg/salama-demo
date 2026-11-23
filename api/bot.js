/* =========================================================
   api/bot.js — botning o'zi: mijozni ro'yxatdan o'tkazadi
   ---------------------------------------------------------
   Tartib:  /start → 📱 raqam → 🌐 til → ✍️ ism → ✅ tayyor
   Oxirida administratorga "🆕 Yangi mijoz" xabari boradi.

   Bizda ma'lumotlar bazasi yo'q, shuning uchun server oldingi
   javoblarni eslab qololmaydi. Yechim: kerakli ma'lumotni keyingi
   savolning o'ziga yozib qo'yamiz:
     - raqam til tugmasining ichida yuradi (callback_data);
     - til va raqam "ismingizni yozing" savolining matnida turadi.
   Mijoz shu savolga javob berganda, ikkalasini o'sha matndan o'qiymiz.

   Vercel'da 3 ta "Environment Variable" kerak:
     TELEGRAM_BOT_TOKEN       — @BotFather bergan token
     TELEGRAM_CHAT_ID         — "Yangi mijoz" xabarlari boradigan chat
     TELEGRAM_WEBHOOK_SECRET  — o'zingiz o'ylab topgan maxfiy so'z
                                (faqat harf va raqam, masalan Salama2026xyz)

   Bir martalik sozlash: brauzerda shu manzilni oching
     https://salama-demo.vercel.app/api/bot?setup=MAXFIY_SOZ
   ========================================================= */

const SITE_URL = "https://salama-demo.vercel.app";

// Har bir til uchun matnlar
const TEXT = {
    uz: {
        label: "🇺🇿 O'zbekcha",
        askName: "✍️ Ismingizni yozing",
        placeholder: "Masalan: Aziz",
        shortName: "Iltimos, ismingizni to'liqroq yozing.",
        done: (name) => `✅ Rahmat, ${name}! Siz ro'yxatdan o'tdingiz.\n\nStol band qilish uchun pastdagi tugmani bosing.`,
        open: "🍽 Stol band qilish",
    },
    ru: {
        label: "🇷🇺 Русский",
        askName: "✍️ Напишите ваше имя",
        placeholder: "Например: Азиз",
        shortName: "Пожалуйста, напишите имя полностью.",
        done: (name) => `✅ Спасибо, ${name}! Вы зарегистрированы.\n\nЧтобы забронировать стол, нажмите кнопку ниже.`,
        open: "🍽 Забронировать стол",
    },
    en: {
        label: "🇬🇧 English",
        askName: "✍️ Please type your name",
        placeholder: "For example: Aziz",
        shortName: "Please type your full name.",
        done: (name) => `✅ Thank you, ${name}! You are registered.\n\nTap the button below to book a table.`,
        open: "🍽 Book a table",
    },
};

// Til hali tanlanmagan bosqichlar uchun: uch tilda birga
const START_TEXT =
    "Assalomu alaykum! Salama restoraniga xush kelibsiz 🌿\n" +
    "📱 Ro'yxatdan o'tish uchun pastdagi tugma orqali raqamingizni yuboring.\n\n" +
    "Здравствуйте! Отправьте свой номер кнопкой ниже.\n" +
    "Hello! Share your phone number using the button below.";
const SHARE_BUTTON = "📱 Raqamni yuborish / Отправить номер";
const OWN_NUMBER_ONLY =
    "Iltimos, o'zingizning raqamingizni tugma orqali yuboring.\n" +
    "Пожалуйста, отправьте свой номер кнопкой.";
const CHOOSE_LANGUAGE = "🌐 Tilni tanlang / Выберите язык / Choose language";
const HELP_TEXT =
    "🍽 Stol band qilish uchun pastdagi MENYU tugmasini bosing.\n" +
    "Qayta ro'yxatdan o'tish: /start";

// Telegram HTML formatini buzadigan belgilarni xavfsiz qilamiz
function escapeHtml(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Telegram Bot API'ga so'rov yuboradigan yordamchi
async function telegram(method, payload) {
    const response = await fetch(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        }
    );
    return response.json();
}

// Raqam so'raydigan xabar (pastda "📱 Raqamni yuborish" tugmasi bilan)
function askPhone(chatId, text) {
    return telegram("sendMessage", {
        chat_id: chatId,
        text,
        reply_markup: {
            keyboard: [[{ text: SHARE_BUTTON, request_contact: true }]],
            resize_keyboard: true,
            one_time_keyboard: true,
        },
    });
}

// Ism so'raydigan xabar. Til va raqam shu matnning ichida turadi.
function askName(chatId, lang, phone, prefix) {
    return telegram("sendMessage", {
        chat_id: chatId,
        text: `${prefix ? prefix + "\n\n" : ""}${TEXT[lang].askName}\n📞 +${phone}`,
        reply_markup: { force_reply: true, input_field_placeholder: TEXT[lang].placeholder },
    });
}

async function handleUpdate(update) {
    /* ---------- 2-qadam: til tugmasi bosildi ---------- */
    const callback = update.callback_query;
    if (callback) {
        await telegram("answerCallbackQuery", { callback_query_id: callback.id });

        // callback_data ko'rinishi: "lang:uz:998901234567"
        const match = /^lang:(uz|ru|en):(\d{9,15})$/.exec(callback.data || "");
        if (!match || !callback.message) return;
        const [, lang, phone] = match;
        const chatId = callback.message.chat.id;

        // Til tugmalarini olib tashlaymiz, qayta bosilmasin
        await telegram("editMessageReplyMarkup", {
            chat_id: chatId,
            message_id: callback.message.message_id,
            reply_markup: { inline_keyboard: [] },
        });
        await askName(chatId, lang, phone);
        return;
    }

    const message = update.message;
    if (!message || !message.chat || message.chat.type !== "private") return;
    const chatId = message.chat.id;

    /* ---------- 1-qadam: raqam yuborildi ---------- */
    if (message.contact) {
        // Faqat o'z raqamini qabul qilamiz, birovning kontaktini emas
        if (message.contact.user_id !== message.from.id) {
            await askPhone(chatId, OWN_NUMBER_ONLY);
            return;
        }
        const phone = String(message.contact.phone_number).replace(/\D/g, "");

        // Pastdagi raqam tugmasini yopamiz
        await telegram("sendMessage", {
            chat_id: chatId,
            text: "✔️ +" + phone,
            reply_markup: { remove_keyboard: true },
        });
        // Til tugmalari. Raqamni tugmaning ichiga yozib qo'yamiz.
        await telegram("sendMessage", {
            chat_id: chatId,
            text: CHOOSE_LANGUAGE,
            reply_markup: {
                inline_keyboard: [
                    Object.keys(TEXT).map((lang) => ({
                        text: TEXT[lang].label,
                        callback_data: `lang:${lang}:${phone}`,
                    })),
                ],
            },
        });
        return;
    }

    const text = (message.text || "").trim();

    /* ---------- 3-qadam: ism yozildi (savolga javob sifatida) ---------- */
    const question = message.reply_to_message;
    if (text && question && question.from && question.from.is_bot) {
        const questionText = question.text || "";
        const lang = Object.keys(TEXT).find((l) => questionText.includes(TEXT[l].askName));
        const phoneMatch = /📞 \+(\d{9,15})/.exec(questionText);

        if (lang && phoneMatch) {
            const phone = phoneMatch[1];
            const name = text.slice(0, 60);

            if (name.length < 2 || name.startsWith("/")) {
                await askName(chatId, lang, phone, TEXT[lang].shortName);
                return;
            }

            // Mijozga: rahmat va saytni ochadigan tugma
            await telegram("sendMessage", {
                chat_id: chatId,
                text: TEXT[lang].done(name),
                reply_markup: {
                    inline_keyboard: [[{ text: TEXT[lang].open, web_app: { url: SITE_URL } }]],
                },
            });

            // Administratorga: yangi mijoz haqida xabar
            const lines = [
                "🆕 <b>Yangi mijoz</b>",
                "",
                `👤 ${escapeHtml(name)}`,
                `📞 +${phone}`,
                `🌐 ${TEXT[lang].label}`,
            ];
            if (message.from.username) {
                lines.push(`💬 @${escapeHtml(message.from.username)}`);
            }
            await telegram("sendMessage", {
                chat_id: process.env.TELEGRAM_CHAT_ID,
                text: lines.join("\n"),
                parse_mode: "HTML",
            });
            return;
        }
    }

    /* ---------- /start: ro'yxatdan o'tishni boshlaymiz ---------- */
    if (text.startsWith("/start")) {
        await askPhone(chatId, START_TEXT);
        return;
    }

    /* ---------- Boshqa har qanday xabar ---------- */
    await telegram("sendMessage", { chat_id: chatId, text: HELP_TEXT });
}

module.exports = async function handler(req, res) {
    const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID || !secret) {
        return res.status(500).json({ ok: false, error: "Server sozlanmagan" });
    }

    // Bir martalik sozlash: Telegramga "xabarlarni shu manzilga yubor" deymiz
    if (req.method === "GET") {
        if (!req.query || req.query.setup !== secret) {
            return res.status(403).json({ ok: false, error: "Ruxsat yo'q" });
        }
        const result = await telegram("setWebhook", {
            url: `${SITE_URL}/api/bot`,
            secret_token: secret,
            allowed_updates: ["message", "callback_query"],
        });
        return res.status(200).json(result);
    }

    if (req.method !== "POST") {
        res.setHeader("Allow", "GET, POST");
        return res.status(405).json({ ok: false, error: "Faqat POST" });
    }

    // So'rov haqiqatan Telegramdan kelganini tekshiramiz
    if (req.headers["x-telegram-bot-api-secret-token"] !== secret) {
        return res.status(403).json({ ok: false, error: "Ruxsat yo'q" });
    }

    try {
        await handleUpdate(req.body || {});
    } catch (error) {
        console.error("Bot xatosi:", error);
    }

    // Telegramga doim 200 qaytaramiz, aks holda u xabarni qayta-qayta yuboraveradi
    return res.status(200).json({ ok: true });
};
D
