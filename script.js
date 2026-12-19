/* ============================================================
   ১. ডাইনামিক হিরো কার্ড তালিকা
   যত খুশি নতুন কার্ড যোগ করতে চাইলে নিচে নতুন { ... } ব্লক বসিয়ে দিন।
   এটি নিজে থেকেই সুন্দর ডিজাইন ও স্মুথ অ্যানিমেশনসহ যুক্ত হয়ে যাবে।
   ============================================================ */
const topics = [
    {
        title: "কওমি বিভাগ",
        badge: "কিতাব ও নোট",
        icon: "📚",
        description: "তাইসির থেকে দাওরায়ে হাদিস পর্যন্ত জামাতভিত্তিক কিতাবের আলোচনা, নোট ও পড়াশোনার উপকরণ।",
        link: "qawmi/index.html",
        cta: "প্রবেশ করুন"
    },
    {
        title: "আলিয়া বিভাগ",
        badge: "পাঠ্যবই ও গাইড",
        icon: "📖",
        description: "দাখিল ও আলিমসহ সকল শ্রেণির বিষয়ভিত্তিক নোট, সাজেশন ও গুরুত্বপূর্ণ সমাধান।",
        link: "alia/index.html",
        cta: "প্রবেশ করুন"
    },
    {
        title: "পিডিএফ ও ডকুমেন্টস",
        badge: "ডিজিটাল লাইব্রেরি",
        icon: "📄",
        description: "সকল প্রয়োজনীয় কিতাব, হ্যান্ডনোট ও সহায়ক ডকুমেন্টস এক জায়গা থেকে পড়ুন ও সংগ্রহ করুন।",
        link: "docs/index.html",
        cta: "লাইব্রেরি দেখুন"
    }
];

function renderCards() {
    const cardsGrid = document.getElementById("cardsGrid");
    if (!cardsGrid) return;

    cardsGrid.innerHTML = "";
    topics.forEach((item, index) => {
        const card = document.createElement("a");
        card.href = item.link;
        card.className = "topic-card reveal";
        // কার্ড যতই বাড়ুক, প্রতিটির অ্যানিমেশন ডিলে নিজে থেকেই সাজাবে
        card.style.setProperty("--delay", `${1.7 + index * 0.22}s`);
        card.innerHTML = `
            <div class="card-top">
                <div class="card-icon">${item.icon}</div>
                <span class="card-badge">${item.badge}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="card-footer">
                <span>${item.cta}</span>
                <span>→</span>
            </div>
        `;
        cardsGrid.appendChild(card);
    });
}
renderCards();

/* ============================================================
   ২. প্রিলোডার % কাউন্টার (0% → 100%) ও স্মুথ এন্ট্রি অ্যানিমেশন
   ============================================================ */
window.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const percentEl = document.getElementById("loaderPercent");
    const barEl = document.getElementById("loaderBar");

    let progress = 0;
    const interval = setInterval(() => {
        progress += 4;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            if (percentEl) percentEl.textContent = "100%";
            if (barEl) barEl.style.width = "100%";

            setTimeout(() => {
                if (preloader) preloader.classList.add("hidden");
                requestAnimationFrame(() => {
                    document.body.classList.add("loaded");
                });
            }, 180);
            return;
        }
        if (percentEl) percentEl.textContent = `${progress}%`;
        if (barEl) barEl.style.width = `${progress}%`;
    }, 30);
});

/* ============================================================
   ৩. বাংলাদেশ লাইভ ঘড়ি ও বাংলা তারিখ
   ============================================================ */
function updateClock() {
    const now = new Date();
    const timeOptions = {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    };
    const dateOptions = {
        timeZone: "Asia/Dhaka",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };
    const timeEl = document.getElementById("clockTime");
    const dateEl = document.getElementById("clockDate");
    if (timeEl) timeEl.textContent = now.toLocaleTimeString("en-US", timeOptions);
    if (dateEl) dateEl.textContent = now.toLocaleDateString("bn-BD", dateOptions);
}
updateClock();
setInterval(updateClock, 1000);

/* ============================================================
   ৪. ডার্ক ও লাইট মোড টগল
   ============================================================ */
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("notenest-theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "☾" : "☀";
    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("notenest-theme", next);
        themeToggle.textContent = next === "dark" ? "☾" : "☀";
    });
}

/* ============================================================
   ৫. মোবাইল মেনু ও সার্চ অ্যাকশন
   ============================================================ */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

const searchForm = document.getElementById("searchForm");
if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("searchInput").value.trim().toLowerCase();
        if (!q) return;
        if (q.includes("কওমি") || q.includes("qawmi") || q.includes("মিশকাত") || q.includes("দাওরা")) {
            window.location.href = "qawmi/index.html";
        } else if (q.includes("আলিয়া") || q.includes("alia") || q.includes("দাখিল") || q.includes("আলিম")) {
            window.location.href = "alia/index.html";
        } else {
            window.location.href = "docs/index.html";
        }
    });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   ৬. লেখা কপি ও রাইট-ক্লিক সুরক্ষা
   ============================================================ */
document.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener("copy", (e) => e.preventDefault());
document.addEventListener("cut", (e) => e.preventDefault());
document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && ["c", "u", "s", "x"].includes(e.key.toLowerCase())) {
        e.preventDefault();
    }
});