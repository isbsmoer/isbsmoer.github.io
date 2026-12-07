const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
        navLinks.classList.toggle("open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.setAttribute("aria-label", "メニューを開く");
            navLinks.classList.remove("open");
        });
    });
}

const workDetails = {
    puzzle: {
        title: "ポヨパズル",
        kicker: "GAME / PUZZLE",
        intro: "ぷよっとしたキャラクターをつなげて、連鎖を楽しむ落ちものパズル。色がそろうたびに、画面いっぱいのにじいろを目指します。",
        tags: ["パズル", "ブラウザゲーム", "連鎖"],
        symbol: "P",
        color: "#FFD55A",
        status: "ゲームの公開準備中です。遊べるバージョンができたら、このページから案内します。"
    },
    coordinate: {
        title: "きせかえスタジオ",
        kicker: "PLAY / COORDINATE",
        intro: "服や小物を自由に組み合わせて、自分だけのキャラクターを作る着せ替えスタジオ。お気に入りのコーデを見つけて楽しめます。",
        tags: ["着せ替え", "コーデ", "キャラクター"],
        symbol: "♥",
        color: "#FF9CA8",
        status: "スタジオの公開準備中です。アイテムや遊び方の情報は、公開に合わせて追加します。"
    },
    icon: {
        title: "ポップアイコンメーカー",
        kicker: "CREATE / ICON MAKER",
        intro: "髪形や目、アクセサリーを選びながら、SNSで使える自分だけのポップなアイコンを作るメーカーです。",
        tags: ["メーカー", "アイコン", "カスタマイズ"],
        symbol: "✿",
        color: "#8DD4DE",
        status: "メーカーの公開準備中です。完成後はこのページから作成画面へ進めるようになります。"
    },
    gallery: {
        title: "イラストギャラリー",
        kicker: "ART / GALLERY",
        intro: "キャラクターイラストやグッズデザインなど、になの制作をまとめて見られるギャラリーです。",
        tags: ["イラスト", "ポートフォリオ", "制作実績"],
        symbol: "★",
        color: "#A8CF78",
        status: "作品の掲載準備中です。公開後はイラストや制作情報をこちらでご覧いただけます。"
    }
};

const detailRoot = document.querySelector("[data-work-detail]");

if (detailRoot) {
    const workId = new URLSearchParams(window.location.search).get("work");
    const work = workDetails[workId] || workDetails.puzzle;
    const tagList = document.querySelector("[data-detail-tags]");

    document.title = `${work.title} | になクリエイティブポータル`;
    document.querySelector("[data-detail-kicker]").textContent = work.kicker;
    document.querySelector("[data-detail-title]").textContent = work.title;
    document.querySelector("[data-detail-intro]").textContent = work.intro;
    document.querySelector("[data-detail-symbol]").textContent = work.symbol;
    document.querySelector("[data-detail-status]").textContent = work.status;
    document.querySelector("[data-detail-world]").style.setProperty("--portal-color", work.color);

    work.tags.forEach((tag) => {
        const tagElement = document.createElement("span");
        tagElement.textContent = tag;
        tagList.append(tagElement);
    });
}

document.querySelectorAll("[data-door-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const transition = document.querySelector(".door-transition");
        const door = link.closest(".work-card")?.querySelector(".door-link");

        if (!transition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        event.preventDefault();
        door?.classList.add("is-opening");
        document.body.classList.add("is-transitioning");
        window.setTimeout(() => {
            window.location.href = link.href;
        }, 720);
    });
});