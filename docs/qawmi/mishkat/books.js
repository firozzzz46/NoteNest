/* ============================================================
   মিশকাত জামাতের কিতাবের তালিকা
   নিচে শুধু driveUrl-এর ভেতরে আসল Google Drive লিংক বসাও।
   ছবিগুলো এই mishkat/ ফোল্ডারেই ইংরেজি শর্ট নামে (.jpg) রাখবে।
   ============================================================ */
const MISHKAT_BOOKS = [
    {
        badge: "TAFSIR · 1ST PAPER",
        title: "তাফসিরে জালালাইন (১ম পত্র)",
        desc: "কুরআনের তাফসির, শানে নুজুল, তারকিব ও দরসি নোটসমূহ।",
        cover: "jalalain-1.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1BEhWPp7QUMNsGImxl53daYa-mKebrIou?usp=drive_link" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "TAFSIR · 2ND PAPER",
        title: "তাফসিরে জালালাইন (২য় পত্র)",
        desc: "দ্বিতীয় খণ্ডের তাফসির, ইরাব ও পরীক্ষার গুরুত্বপূর্ণ অংশ।",
        cover: "jalalain-2.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1BEhWPp7QUMNsGImxl53daYa-mKebrIou?usp=drive_link" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "HADITH · 1ST PAPER",
        title: "মিশকাতুল মাসাবিহ (১ম পত্র)",
        desc: "হাদিসের শরাহ, তাখরিজ, সনদ আলোচনা ও দরসি নোট।",
        cover: "mishkat-1.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1OPiUvWNFOUnQFwgSLbBbQvYgcHyaniAf?usp=sharing" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "HADITH · 2ND PAPER",
        title: "মিশকাতুল মাসাবিহ (২য় পত্র)",
        desc: "দ্বিতীয় পত্রের হাদিস, মাসআলা ও ফিকহি তুলনা।",
        cover: "mishkat-2.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1OPiUvWNFOUnQFwgSLbBbQvYgcHyaniAf?usp=sharing" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "FIQH · 3RD PAPER",
        title: "হেদায়া (৩য় পত্র)",
        desc: "হানাফি ফিকহের কিতাব, দলিল, তারজিহ ও মাসআলার সারমর্ম।",
        cover: "hidayah-3.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1CL_2hd6L0L0CByjuzuMkZbjvUtK_76DY?usp=sharing" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "FIQH · 4TH PAPER",
        title: "হেদায়া (৪র্থ পত্র)",
        desc: "চতুর্থ পত্রের ফিকহি অধ্যায়, শরাহ ও পরীক্ষার প্রস্তুতি।",
        cover: "hidayah-4.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1CL_2hd6L0L0CByjuzuMkZbjvUtK_76DY?usp=sharing" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "AQIDAH",
        title: "শরহুল আকায়েদ",
        desc: "ইসলামি আকাইদ, কালাম শাস্ত্র ও গুরুত্বপূর্ণ তর্ক-বিতর্ক।",
        cover: "aqaid.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1SPaIKw9Y2wRvpdwprZLP9IBX7QCD-zlY?usp=sharing" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "USUL AT-TAFSIR",
        title: "আল-ফাউজুল কবির",
        desc: "উসুলুত তাফসির, কুরআন বোঝার মূলনীতি ও সারাংশ।",
        cover: "fouzul.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1_OdSSa0xqq3KinsU4RAi3oAxdZk7ESlX?usp=sharing" // ⬅️ এখানে Google Drive লিংক বসান
    },
    {
        badge: "USUL AL-HADITH",
        title: "নুখবাতুল ফিকার",
        desc: "উসুলুল হাদিস, পরিভাষা ও সনদ যাচাইয়ের নোট।",
        cover: "nukhbah.jpg",
        driveUrl: "https://drive.google.com/drive/folders/1Flr2EA03pbX6JQNyhJPOEt8S1OgVrYbC?usp=sharing" // ⬅️ এখানে Google Drive লিংক বসান
    }
];

function renderMishkatBooks(containerId = "mishkatGrid", query = "") {
    const grid = document.getElementById(containerId);
    if (!grid) return;

    const q = query.trim().toLowerCase();
    const items = MISHKAT_BOOKS.filter((book) => {
        if (!q) return true;
        return (
            book.title.toLowerCase().includes(q) ||
            book.badge.toLowerCase().includes(q) ||
            book.desc.toLowerCase().includes(q)
        );
    });

    if (!items.length) {
        grid.innerHTML = `<p class="empty-msg">এই নামে কোনো কিতাব পাওয়া যায়নি।</p>`;
        return;
    }

    grid.innerHTML = items
        .map((book, idx) => {
            const url = (book.driveUrl || "").trim();
            const href = url || "#download-guide";
            const targetAttr = url ? `target="_blank" rel="noopener noreferrer"` : "";

            return `
                <article class="book-card slow-rise" style="--rise-delay: ${0.12 + idx * 0.14}s;">
                    <div class="cover-frame">
                        <span class="cover-chip">${book.badge}</span>
                        <img
                            src="${book.cover}"
                            alt="${book.title}"
                            loading="eager"
                            onerror="this.parentElement.classList.add('no-cover'); this.remove();"
                        >
                    </div>
                    <div class="book-body">
                        <h2>${book.title}</h2>
                        <p class="book-desc">${book.desc}</p>
                        <a class="download-box${url ? "" : " is-empty"}" href="${href}" ${targetAttr}>Download</a>
                    </div>
                </article>
            `;
        })
        .join("");
}