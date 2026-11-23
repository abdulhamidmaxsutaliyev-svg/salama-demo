/* =========================================================
   SALAMA — saytning "jonli" qismlari
   1. Telegram Mini App sozlamalari
   2. Header: pastga aylantirganda fon paydo bo'lishi
   3. Telefondagi ☰ menyu
   4. Elementlarning chiroyli paydo bo'lishi
   5. Menyu sahifasidagi filtr
   6. Stol band qilish formasi
   ========================================================= */

// JS ishlayotganini CSS'ga bildiramiz (animatsiyalar uchun)
document.documentElement.classList.remove("no-js");

/* ---------- 1. Telegram Mini App ---------- */
// Sayt Telegram bot ichida ochilgan bo'lsa, window.Telegram.WebApp mavjud bo'ladi
const tg = window.Telegram && window.Telegram.WebApp;
const inTelegram = Boolean(tg && tg.initData);

if (inTelegram) {
    tg.ready();   // Telegramga "sahifa tayyor" deymiz
    tg.expand();  // Oynani to'liq balandlikka ochamiz
    tg.setHeaderColor("#fff8f1");
    tg.setBackgroundColor("#fff8f1");
}

/* ---------- 2. Header ---------- */
const header = document.getElementById("header");

function updateHeader() {
    // 40 pikseldan ko'proq pastga tushsak, headerga fon beramiz
    header.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateHeader);
updateHeader();

/* ---------- 3. Telefondagi menyu ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setMenu(open) {
    nav.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Menyuni yopish" : "Menyuni ochish");
}

burger.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
});

// Menyudagi havola bosilganda menyuni yopamiz
nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

// Esc tugmasi bilan ham yopiladi
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
});

/* ---------- 4. Paydo bo'lish animatsiyasi ---------- */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    // Element ekranga kirganda unga "visible" klassini qo'shamiz
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target); // bir marta yetarli
                }
            });
        },
        { threshold: 0.15 }
    );
    revealItems.forEach((item) => observer.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("visible"));
}

/* ---------- 5. Menyu filtri (faqat menu.html da ishlaydi) ---------- */
const filters = document.getElementById("filters");

if (filters) {
    const buttons = filters.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".menu-item");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const category = button.dataset.filter; // masalan: "salat"

            // Faol tugmani almashtiramiz
            buttons.forEach((b) => b.classList.remove("active"));
            button.classList.add("active");

            // Mos kelmagan taomlarni yashiramiz
            items.forEach((item) => {
                const show = category === "all" || item.dataset.category === category;
                item.classList.toggle("hidden", !show);
            });
        });
    });
}

/* ---------- 6. Stol band qilish formasi (faqat reservation.html da) ---------- */
const form = document.getElementById("reservation-form");

if (form) {
    const status = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");
    const dateInput = form.elements.date;

    // Bugungi sanani "YYYY-MM-DD" ko'rinishida olamiz
    function todayString() {
        const d = new Date();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${d.getFullYear()}-${month}-${day}`;
    }

    // O'tib ketgan kunlarni tanlab bo'lmaydi
    dateInput.min = todayString();

    // Bot ichida ochilgan bo'lsa, ismni Telegramdan olib qo'yamiz
    if (inTelegram && tg.initDataUnsafe && tg.initDataUnsafe.user) {
        form.elements.name.value = tg.initDataUnsafe.user.first_name || "";
    }

    function showError(field, message) {
        const input = form.elements[field];
        const errorEl = form.querySelector(`[data-error-for="${field}"]`);
        input.classList.toggle("invalid", Boolean(message));
        if (errorEl) errorEl.textContent = message || "";
    }

    function showStatus(type, message) {
        status.className = `form-status ${type}`;
        status.textContent = message;
    }

    // Har bir maydonni tekshiramiz. Xato bo'lsa, false qaytaradi.
    function validate() {
        const data = Object.fromEntries(new FormData(form));
        let ok = true;

        // Ism: kamida 2 ta harf
        if (data.name.trim().length < 2) {
            showError("name", "Ismingizni kiriting");
            ok = false;
        } else {
            showError("name", "");
        }

        // Telefon: faqat raqamlarni qoldiramiz va sanaymiz
        const digits = data.phone.replace(/\D/g, "");
        const validPhone =
            (digits.length === 12 && digits.startsWith("998")) || digits.length === 9;
        if (!validPhone) {
            showError("phone", "Masalan: +998 90 123 45 67");
            ok = false;
        } else {
            showError("phone", "");
        }

        // Sana: bugun yoki undan keyin
        if (!data.date || data.date < todayString()) {
            showError("date", "To'g'ri sanani tanlang");
            ok = false;
        } else {
            showError("date", "");
        }

        // Vaqt: bugun uchun o'tib ketgan soat bo'lmasin
        if (!data.time) {
            showError("time", "Vaqtni tanlang");
            ok = false;
        } else if (data.date === todayString() && parseInt(data.time, 10) <= new Date().getHours()) {
            showError("time", "Bu vaqt o'tib ketgan");
            ok = false;
        } else {
            showError("time", "");
        }

        // Mehmonlar soni
        if (!data.guests) {
            showError("guests", "Mehmonlar sonini tanlang");
            ok = false;
        } else {
            showError("guests", "");
        }

        return ok ? data : null;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault(); // sahifa qayta yuklanmasin

        const data = validate();
        if (!data) {
            showStatus("error", "Iltimos, qizil bilan belgilangan maydonlarni to'g'rilang.");
            return;
        }

        // Fayl kompyuterda to'g'ridan-to'g'ri ochilgan bo'lsa (file://), server yo'q
        if (location.protocol === "file:") {
            showStatus(
                "error",
                "Forma to'g'ri to'ldirildi ✓ Bronni Telegramga yuborish sayt internetga (Vercel) joylangandan keyin ishlaydi."
            );
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Yuborilmoqda...";

        try {
            // Ma'lumotni serverimizdagi api/send.js ga yuboramiz
            const response = await fetch("/api/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            const result = await response.json().catch(() => ({}));

            if (!response.ok || !result.ok) {
                throw new Error(result.error || "Server xatosi");
            }

            form.reset();
            dateInput.min = todayString();
            showStatus(
                "success",
                "✅ So'rovingiz qabul qilindi! Tez orada administratorimiz siz bilan bog'lanadi."
            );
            if (inTelegram && tg.HapticFeedback) {
                tg.HapticFeedback.notificationOccurred("success");
            }
        } catch (error) {
            showStatus(
                "error",
                "Afsuski, yuborib bo'lmadi. Iltimos, qayta urinib ko'ring yoki +998 90 123 45 67 raqamiga qo'ng'iroq qiling."
            );
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Bron qilish";
        }
    });
}
