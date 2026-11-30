// ==UserScript==
// @name            PlumFont - Replace Roboto, Segoe UI, Arial, and other fonts
// @name:en         PlumFont - Replace Roboto, Segoe UI, Arial, and other fonts
// @name:zh-Hans    梅花 - 替换掉 Roboto、Segoe UI 等字体
// @name:zh-Hant    梅花 - 替換掉 Roboto、Segoe UI 等字體
// @name:ja         梅花 - Roboto、Segoe UI などのフォントを置き換える
// @name:ko         PlumFont - Roboto, Segoe UI, Arial 및 기타 글꼴 교체
// @name:ru         PlumFont - заменить Roboto, Segoe UI, Arial и другие шрифты
// @name:de         PlumFont - Ersetzen Sie Roboto, Segoe UI, Arial und andere Schriftarten
// @name:fr         PlumFont - Remplacez Roboto, Segoe UI, Arial et autres polices
// @name:es         PlumFont - Reemplace Roboto, Segoe UI, Arial y otras fuentes
// @name:it         PlumFont - Sostituisci Roboto, Segoe UI, Arial e altri font
// @name:pt         PlumFont - Substitua Roboto, Segoe UI, Arial e outras fontes
// @name:vi         PlumFont - Thay thế Roboto, Segoe UI, Arial và các phông chữ khác
// @name:tr         PlumFont - Roboto, Segoe UI, Arial ve diğer yazı tiplerini değiştirin
// @name:ar         PlumFont - استبدل Roboto و Segoe UI و Arial والخطوط الأخرى
// @name:uk         PlumFont - замінити Roboto, Segoe UI, Arial та інші шрифти
// @name:hi         PlumFont - Roboto, Segoe UI, Arial और अन्य फ़ॉन्ट बदलें
// @name:bn         PlumFont - Roboto, Segoe UI, Arial এবং অন্যান্য ফন্ট পরিবর্তন করুন
// @name:ms         PlumFont - Ganti Roboto, Segoe UI, Arial dan fon lain
// @name:id         PlumFont - Ganti Roboto, Segoe UI, Arial, dan font lainnya
// @name:th         PlumFont - เปลี่ยน Roboto, Segoe UI, Arial และฟอนต์อื่น ๆ
// @name:fil        PlumFont - Palitan ang Roboto, Segoe UI, Arial, at iba pang mga font

// @version         1.3.0
// @description     将网页的字体替换为你更喜欢的字体。停止使用 Segoe UI、Arial 与微软雅黑。将英文数字使用苹方的字体替换为 SF Pro 与 Inter。
// @author          Fibert Loyee
// @run-at          document-start
// @match           https://*.zhihu.com/*
// @match           https://github.com/*
// @match           https://*.github.com/*
// @match           https://www.notion.so/*
// @match           https://*.bilibili.com/*
// @match           https://*.googlesource.com/*
// @match           https://www.google.com/*
// @match           https://google.com/*
// @match           https://www.google.com.hk/*
// @match           https://google.com.hk/*
// @match           https://www.google.com.cn/*
// @match           https://google.com.cn/*
// @match           https://www.google.com.jp/*
// @match           https://google.com.jp/*
// @match           https://www.google.com.tw/*
// @match           https://google.com.tw/*
// @match           https://www.google.com.sg/*
// @match           https://google.com.sg/*
// @match           https://www.google.com.kr/*
// @match           https://google.com.kr/*
// @match           https://www.google.com.au/*
// @match           https://google.com.au/*
// @match           https://*.python.org/*
// @match           https://*.youtube.com/*
// @match           https://docs.flutter.dev/*
// @match           https://*.chaoxing.com/*
// @match           https://dev.to/*
// @match           https://medium.com/*
// @match           https://www.reddit.com/*
// @match           https://juejin.cn/*
// @match           https://tauri.app/*
// @match           https://*.tauri.app/*
// @match           https://www.quora.com/*
// @match           https://vuejs.org/*
// @match           https://*.vuejs.org/*
// @match           https://mybatis.org/*
// @match           https://grpc.io/*
// @match           https://developer.chrome.com/*
// @match           https://web.dev/*
// @match           https://developer.android.com/*
// @match           https://huggingface.co/*
// @match           https://www.ithome.com/*
// @match           https://google.github.io/*
// @match           https://doc.rust-lang.org/*
// @match           https://www.infoq.cn/*
// @match           https://www.pixiv.net/*
// @match           https://gin-gonic.com/*
// @match           https://v2ex.com/*
// @match           https://*.d2l.ai/*
// @match           https://course.rs/*
// @match           https://*.typescriptlang.org/*
// @match           https://*.authing.cn/*
// @match           https://gopl-zh.github.io/*
// @match           https://go.dev/*
// @match           https://typeorm.io/*
// @match           https://gorm.io/*
// @match           http://fxshu.top/*
// @match           https://fxshu.top/*
// @match           https://fxshu.org/*
// @match           http://fxshw.cc/*
// @match           http://fuxsw.cc/*
// @match           https://*.cloudflare.com/*
// @match           https://*.loro.dev/*
// @match           https://www.upwork.com/*
// @match           https://stackoverflow.com/*
// @match           https://*.gofiber.io/*
// @match           https://newsminimalist.com/*
// @match           https://*.newsminimalist.com/*
// @match           https://docs.rs/*
// @match           https://orm.drizzle.team/*
// @match           https://www.cockroachlabs.com/*
// @match           https://tanstack.com/*

// @namespace       PlumFont
// @license         MIT
// @grant           GM_addStyle
// @downloadURL     https://raw.githubusercontent.com/bamboo512/PlumFont/main/style.js

// ==/UserScript==

(() => {
    "use strict";

    // --- 字体栈定义 ---
    const INTER_STACK = `"Inter Variable", "Inter Variable Text", "Inter"`;
    const SYSTEM_SANS = `ui-sans-serif, -apple-system, BlinkMacSystemFont`;
    const CJK_FALLBACK = `"PingFang SC", "Source Han Sans SC", "思源黑体", "Noto Sans CJK SC", "Noto Color Emoji", sans-serif`;

    const FONT = {
        mono: `ui-monospace, "SF Mono", "Google Sans Mono", "JetBrains Mono", "Roboto Mono", "Noto Color Emoji", monospace`,
        googleMono: `"Google Sans Mono", "SF Mono", "JetBrains Mono", "Roboto Mono", ui-monospace, "Noto Color Emoji", monospace`,
        sans: `${SYSTEM_SANS}, ${INTER_STACK}, "Segoe UI Variable Display", "Google Sans Text", ${CJK_FALLBACK}`,
        googleSans: `"Google Sans 17pt Text", ${INTER_STACK}, ${SYSTEM_SANS}, "Segoe UI Variable Display", ${CJK_FALLBACK}`,
        googleDisplay: `"Google Sans", "Google Sans Display", ${INTER_STACK}, ${SYSTEM_SANS}, "Segoe UI Variable Display", ${CJK_FALLBACK}`,
        serif: `ui-serif, "New York", "Noto Serif", "思源宋体 VF", "思源宋体", "思源宋体 CN VF", "思源宋体 CN", "Noto Color Emoji", serif`,
    };

    // --- CSS 构建辅助函数 ---
    const rule = (selectors, declarations) => {
        const sel = Array.isArray(selectors) ? selectors.join(",\n") : selectors;
        return `${sel} {\n    ${declarations}\n}`;
    };

    const fontRule = (font, selectors, important = true) =>
        rule(selectors, `font-family: ${font}${important ? " !important" : ""};`);

    const varsRule = (selector, vars, important = true) => {
        const suffix = important ? " !important" : "";
        const body = Object.entries(vars)
            .map(([key, value]) => `${key}: ${value}${suffix};`)
            .join("\n    ");
        return rule(selector, body);
    };

    // --- 站点样式工厂（仅在命中域名时按需构造，避免在无关页面分配大量字符串） ---
    const styleBuilders = {
        general: () => [
            fontRule(FONT.sans, ["html", "body", "input", "textarea", "select", "button", "h1", "h2", "h3", "h4", "h5", "h6", "b", "strong"]),
            fontRule(FONT.mono, ["code", "pre"]),
        ].join("\n"),

        // 知乎主站、专栏（zhuanlan.zhihu.com）与盐言页面
        // 知乎全站正文/标题/输入框主要通过 --zFontSansSerif 与 --zFontMonospace 继承，
        // 无需硬覆盖 h1~h6/b/strong；仅需额外覆盖少数硬编码 PingFang SC 的组件（如右侧“大家都在搜”）
        zhihu: () => [
            varsRule(["html", ":root"], {
                "--zFontSansSerif": FONT.sans,
                "--zFontMonospace": FONT.mono,
                "--rv-base-font-family": FONT.sans,
                "--mu-base-font-family": FONT.sans,
            }),
            fontRule(FONT.sans, [
                "html", "body",
                // 右侧“大家都在搜”热搜卡片在知乎 CSS 中写死了 font-family: PingFang SC
                ".HotSearchCard-change", ".HotSearchCard-itemText", ".HotSearchCard-tag",
                // 商业广告、文章底部卡片与付费/盐选弹窗中硬编码了 PingFang SC
                ".KfeCollection-PaySuccessModal-time", ".KfeCollection-PaidConsultCard",
                ".KfeCollection-MessageEventModal", ".KfeCollection-CreateSaltCard-header",
                ".New-KfeCollection-CreateSaltCard-header", ".VideoUploadForm-videoTypeModalTitle",
                ".pc-ylh-ad-bigimg-desc", ".pc-ylh-ad-bigimg-title",
                ".pc-ylh-ad-textlink-desc", ".pc-ylh-ad-textlink-title",
                ".pc-ylh-ad-cta", ".pc-ylh-ad-footer-name", ".pc-ylh-ad-footer-tag",
                "[class*='pc-article-answer-']",
            ]),
            fontRule(FONT.mono, [
                "code", "pre", "kbd", "samp",
                ".ai-works-markdown code", ".ai-works-markdown pre code",
            ]),
        ].join("\n"),

        github: () => [
            fontRule(FONT.googleSans, [
                "body",
                ".markdown-body",
                ".f0-mktg", ".f1-mktg", ".f2-mktg", ".f3-mktg", ".f4-mktg", ".f5-mktg", ".f6-mktg",
            ]),
            varsRule(":root", {
                "--fontStack-sansSerif": FONT.googleSans,
                "--fontStack-sansSerifDisplay": FONT.googleSans,
                "--fontStack-system": FONT.googleSans,
                "--fontStack-monospace": FONT.googleMono,
            }),
        ].join("\n"),

        notion: () => [
            fontRule(FONT.sans, [".notion-app-inner", ".notion-selectable", ".notion-page-block", "div[placeholder*='Heading']"]),
            fontRule(FONT.mono, ["span[spellcheck='false']", "div[spellcheck='false']"]),
        ].join("\n"),

        // B 站首页、视频详情页与新版 Web Components 评论区（<bili-comments>）
        // B 站在 html, body 上强设了 PingFang SC / HarmonyOS_Regular !important，评论 Shadow DOM 正文则通过 --bili-font-family 继承；
        // 移除已失效的旧版类名（.n-num / data-v-* / .video-info-v1 / .bili-comment.browser-pc）与会误伤图标的 div 全局覆盖
        bilibili: () => [
            varsRule(["html", ":root"], {
                "--bili-font-family": FONT.googleSans,
            }),
            fontRule(FONT.googleSans, [
                "html", "body",
                ".bili-video-card .bili-video-card__info--tit > a",
                ".video-info-title .video-title",
                ".video-page-card-small .card-box .info .title",
                // 字幕与播放器局部硬编码字体的文本
                ".bpx-player-subtitle-panel-text",
                ".bili-subtitle-x-subtitle-panel-text",
                ".bili-subtitle-x-subtitle-rawmeat-text",
                ".bpx-player-follow-name",
                ".bpx-player-follow-text",
                ".bpx-player-dm-delivery-wrap",
                ".bili-danmaku-x-goodsLike-text",
                // 登录弹窗与 Toast 提示
                ".bili-mini-content-wp .login-scan-title",
                ".bili-mini-content-wp .login-scan-desc p",
                ".toast_wp .toast__content",
            ]),
            fontRule(FONT.googleMono, [
                "code", "kbd", "pre", "samp",
                ".ql-editor .ql-font-monospace",
            ]),
        ].join("\n"),

        googleSource: () => [
            fontRule(FONT.mono, ".u-monospace"),
            fontRule(FONT.googleSans, ".Site"),
        ].join("\n"),

        // Google 搜索主站（homepage 与 SERP 通用）
        // 策略：用稳定容器 ID / ARIA 角色代替易随构建轮换的混淆类名
        google: () => {
            const regions = [
                "#gb",                     // 顶部 OneGoogle 栏（Gmail、图片、应用菜单、登录/头像）
                "div[role=\"navigation\"]",// 首页顶部导航容器
                "#hdtb", "#top_nav", "#appbar", // 搜索页标签栏与工具栏
                "#rso", "#rhs", "#botstuff", "#footcnt", // 有机搜索结果、右侧知识面板、相关搜索与页脚
                "[role=\"contentinfo\"]", "#SIvCob", // 首页底栏与语言切换行
                "#m-x-content",            // AI 概览（位于 #rso 之外的独立同级容器）
                "body > div[ng-non-bindable]", // 悬浮头像/应用图标时直接挂在 body 末尾的提示卡
            ].join(", ");

            const targets = "h1, h2, h3, h4, h5, h6, a, p, span, div, cite, ul, ol, li, td, th, strong, mark, button, [role=\"heading\"]";

            // AI 概览底部的追问输入框及其光标测算镜像层：依赖原生字体度量计算光标位置，改字体会导致光标与字符错位
            const aiInputExcludes = [
                "[data-xid=\"aim-mars-input-plate\"]", "[data-xid=\"aim-mars-input-plate\"] *",
                "[animating-caret]", "[animating-caret] *",
            ];

            // 保护代码块（等宽字体）、Google 图标字体及 AI 追问输入框
            const commonExcludes = [
                "pre", "pre *", "code", "code *", "kbd", "samp",
                ".google-symbols", ".material-icons", ".material-icons-outlined", ".DPvwYc", ".z1asCe", ".z1asCe *",
                ...aiInputExcludes,
            ].join(", ");

            // 常规区域内额外排除所有输入/可编辑控件
            const regionExcludes = [
                "input", "textarea", "[contenteditable]", "[contenteditable] *",
                commonExcludes,
            ].join(", ");

            return [
                fontRule(FONT.googleSans, [
                    "html", "body", "select", "button",
                    "input[type=\"submit\"]", "input[type=\"button\"]", // 首页“Google 搜索 / 手气不错”按钮
                    "#result-stats", "#SIvCob", "body > div[ng-non-bindable]",
                    // 仅放开顶部主搜索框（form[role="search"]）及其联想下拉，不波及 AI 追问框
                    `form[role="search"]:not(${aiInputExcludes.join(", ")}) :is(input, textarea, [role="option"], span, div):not(${commonExcludes})`,
                    `:is(${regions}) :is(${targets}):not(${regionExcludes})`,
                ]),
                fontRule(FONT.mono, ["pre", "pre *", "code", "code *", "kbd", "samp"]),
            ].join("\n");
        },

        youtube: () => [
            fontRule(FONT.googleSans, [
                "html", "body", "input", "tp-yt-paper-item", "tp-yt-paper-tab",
                "tp-yt-paper-button", "tp-yt-paper-dialog",
                ".ytd-rich-grid-media", ".ytd-video-meta-block",
                ".ytd-active-account-header-renderer", ".ytd-compact-link-renderer",
                ".ytd-video-renderer", ".ytd-compact-video-renderer",
                ".html5-video-player", ".ytd-video-secondary-info-renderer",
                ".ytp-caption-segment",
                "button[aria-label]:focus:after", "button[aria-label]:hover:after",
                "#primary-links.ytd-c4-tabbed-header-renderer yt-formatted-string.ytd-c4-tabbed-header-renderer",
                ".ytd-topbar-logo-renderer",
                "#video-title.ytd-rich-grid-slim-media",
                ".title.ytd-guide-entry-renderer", "#copyright",
                ".ytd-destination-button-renderer", ".ytd-shelf-renderer", ".ytd-grid-video-renderer",
                ".title.ytd-reel-player-header-renderer", "#channel-name.ytd-reel-player-header-renderer",
                ".ytd-engagement-panel-title-header-renderer", ".ytd-comment-simplebox-renderer",
                "ytd-pinned-comment-badge-renderer",
                ".published-time-text.ytd-comment-renderer", "#content-text.ytd-comment-renderer",
                "#vote-count-middle.ytd-comment-action-buttons-renderer",
                "ytd-comment-action-buttons-renderer:not([use-comment-icon]) #reply-button.ytd-comment-action-buttons-renderer ytd-button-renderer.ytd-comment-action-buttons-renderer:not([is-icon-button]).ytd-comment-action-buttons-renderer",
                "ytd-comment-action-buttons-renderer:not([use-comment-icon]) #reply-button-end.ytd-comment-action-buttons-renderer ytd-button-renderer.ytd-comment-action-buttons-renderer:not([is-icon-button]).ytd-comment-action-buttons-renderer",
                "#expander.ytd-comment-replies-renderer",
                ".ytd-grid-channel-renderer", ".ytd-channel-about-metadata-renderer",
                ".message.ytd-notification-renderer", ".metadata.ytd-notification-renderer",
                ".ytd-page-introduction-renderer", ".ytd-item-section-header-renderer",
                ".ytd-settings-options-renderer", ".ytd-settings-switch-renderer",
                ".ytd-channel-options-renderer", ".ytd-connected-app-renderer",
                ".ytd-dropdown-item-renderer", ".ytd-settings-radio-option-renderer",
                ".ytd-menu-service-item-renderer", ".ytd-alert-with-button-renderer",
                ".ytd-message-renderer", ".yt-icon-button",
                ".ytd-sub-feed-selector-renderer", ".ytd-comment-history-entry-renderer",
                "#subscriber-count.ytd-c4-tabbed-header-renderer", ".ytd-grid-movie-renderer",
                ".ytd-playlist-sidebar-primary-info-renderer", ".ytd-video-owner-renderer",
                ".ytd-playlist-video-renderer", ".ytd-grid-playlist-renderer",
                ".ytd-voice-search-dialog-renderer",
            ]),
            fontRule(FONT.googleMono, ".yt-copy-link-renderer"),
        ].join("\n"),

        "dev.to": () => varsRule(":root", {
            "--ff-sans-serif": FONT.sans,
            "--ff-monospace": FONT.mono,
            "--ff-serif": FONT.serif,
        }),

        medium: () => fontRule(FONT.sans, [".a", ".bv", ".bc"]),

        reddit: () => fontRule(FONT.sans, [
            "body",
            "._292iotee39Lmt0MkQZ2hPV", "._2ucWAzao-GLL6qRJ4USwVJ",
            "._1zPvgKHteTOub9dKkvrOl4", "._3Eyh3vRo5o4IfzVZXhaWAG",
            "._2baJGEALPiEMZpWB2iWQs7 .public-DraftEditor-content",
            "._1ra1vBLrjtHjhYDZ_gOy8F", "._2tU8R9NTqhvBrhoNAXWWcP",
            "._10BQ7pjWbeYP63SAPNS8Ts", "._6_44iTtZoeY6_XChKt5b0",
            "._3zbhtNO0bdck0oYbYRhjMC", "._1sDtEhccxFpHDn2RUhxmSq",
            "._34dh2eyzMvJfjCBLeoWiDD",
        ]),

        juejin: () => [
            fontRule(FONT.sans, ["body", "html", ".markdown-body"]),
            fontRule(FONT.mono, [".markdown-body pre", ".markdown-body code", "code", "pre"]),
        ].join("\n"),

        "grpc.io": () => fontRule(`"Font Awesome 5 Free", ${FONT.sans}`, ".td-search-input"),

        "developer.chrome.com": () => [
            fontRule(FONT.googleSans, [
                ".banner", ".material-button", ".skip-link", ".toc__wrapper a",
                ".type", ".type ol:not([class])>li::before",
                ".type--caption", ".type--label", ".type--small", ":root",
            ]),
            fontRule(FONT.googleMono, [".type code", ".type pre"]),
        ].join("\n"),

        "web.dev": () => [
            fontRule(FONT.googleSans, "body"),
            fontRule(FONT.googleMono, "code"),
        ].join("\n"),

        "developer.android.com": () => varsRule(":root", {
            "--devsite-primary-font-family": FONT.googleSans,
            "--devsite-code-font-family": FONT.googleMono,
        }),

        "infoq.cn": () => [
            fontRule(FONT.googleSans, ["html", "body", "button", "input", "select", "textarea", ".article-preview[data-type=doc]"]),
            fontRule(FONT.mono, ["code", "pre", "pre tt", ".article-preview [data-type=codeline]", "[data-type=doc] code", ".article-preview code"]),
        ].join("\n"),

        mdBook: () => [
            fontRule("FontAwesome", ".fa"),
            fontRule(FONT.googleSans, ["html", "body", "input", "textarea", "select", "h1", "h2", "h3", "h4", "h5", "h6", "b", "strong"]),
            fontRule(FONT.mono, ["code", "pre", ".ace_editor"]),
            rule(".menu-title", "font-weight: 400;"),
        ].join("\n"),

        "gin-gonic.com": () => [
            fontRule(FONT.sans, ["html", "body"]),
            fontRule(FONT.mono, ["pre", "code", "kbd", "samp"]),
        ].join("\n"),

        "vuejs.org": () => fontRule(FONT.mono, ["pre", "code", "kbd", "samp", ".line-number"]),

        "typescriptlang.org": () => varsRule("html", { "--body-font": FONT.sans }),

        "authing.cn": () => fontRule(FONT.sans, [
            "body",
            ".styles_equityContainer__12r1u .styles_contextContainer__24onK .styles_contextText__3_t3U",
        ]),

        "go.dev": () => [
            fontRule(FONT.sans, ["body", "html"]),
            fontRule(FONT.mono, ["pre", "code"]),
        ].join("\n"),

        "typeorm.io": () => [
            fontRule(FONT.sans, ["h1", "h2", "h3"]),
            fontRule(FONT.mono, ['code[class*="language-"]', 'pre[class*="language-"]']),
        ].join("\n"),

        "gorm.io": () => [
            fontRule(FONT.sans, [".article-title", "body", ".sidebar-title", ".sidebar-link", ".toc-link"]),
            fontRule(FONT.googleSans, ".main-nav-link"),
            fontRule(FONT.mono, ["pre", "code"]),
        ].join("\n"),

        "cloudflare.com": () => [
            fontRule(FONT.sans, ["body", "button", ".c_ei", ".c_eo", ".windows"]),
            fontRule(FONT.mono, ["code", "pre", ".c_oi", ".margin-view-overlays", ".view-lines.monaco-mouse-cursor-text"]),
            varsRule(".editor-instance", {
                "--testMessageDecorationFontFamily": FONT.mono,
                "--code-editorInlayHintsFontFamily": FONT.mono,
            }),
        ].join("\n"),

        "upwork.com": () => varsRule(":root", {
            "--font-family-base": FONT.sans,
            "--font-family-monospace": FONT.mono,
        }),

        stackoverflow: () => varsRule(["html", "body"], {
            "--ff-sans": FONT.sans,
            "--ff-mono": FONT.mono,
            "--ff-serif": FONT.serif,
        }),

        "gofiber.io": () => [
            varsRule(":root", {
                "--ifm-font-family-base": FONT.sans,
                "--ifm-font-family-monospace": FONT.mono,
            }),
            rule("body", `font: 16px/1.6 ${FONT.sans} !important;`),
            fontRule(FONT.sans, "input"),
        ].join("\n"),

        "tauri.app": () => varsRule(":root", {
            "--__sl-font-system": FONT.sans,
            "--__sl-font-system-mono": FONT.mono,
        }),

        "docs.rs": () => fontRule(FONT.mono, ["code", "pre", ".code-header"]),

        "orm.drizzle.team": () => fontRule(FONT.mono, "code"),

        cockroachdb: () => [
            varsRule(":root", {
                "--font-family-monospace": FONT.mono,
                "--font-family-sans-serif": FONT.sans,
            }),
            fontRule(FONT.sans, [
                "p", "body", "strong", "ul", "ol",
                "thead", "tbody", "tfoot", "tr", "td", "th",
                ".bs-callout__label", "#toc>ul li a", "#toc-right>ul li a",
                ".footer-nav li a", ".filters .filter-button",
            ]),
            fontRule(FONT.mono, ["pre", "code", "kbd", "samp"]),
        ].join("\n"),

        "tanstack.com": () => fontRule(FONT.mono, "pre code"),
    };

    // --- 站点匹配规则 ---
    // Google 仅匹配主搜索域名（含常见地区域名），避免误伤 gemini / aistudio / docs / mail 等子域名
    const GOOGLE_SEARCH_HOST_RE = /^(www\.)?google\.com(\.(hk|cn|jp|tw|sg|kr|au))?$/;

    const rulesList = [
        { domains: "zhihu.com", style: ["zhihu"] },
        { domains: "github.com", style: ["github"] },
        { domains: "notion.so", style: ["notion"] },
        { domains: "bilibili.com", style: ["bilibili"] },
        { domains: "googlesource.com", style: ["googleSource"] },
        { domains: GOOGLE_SEARCH_HOST_RE, style: ["google"] },
        { domains: "youtube.com", style: ["youtube"] },
        { domains: "dev.to", style: ["dev.to"] },
        { domains: "medium.com", style: ["medium"] },
        { domains: "reddit.com", style: ["reddit"] },
        { domains: "juejin.cn", style: ["juejin"] },
        { domains: "vuejs.org", style: ["vuejs.org"] },
        { domains: "grpc.io", style: ["general", "grpc.io"] },
        { domains: "developer.chrome.com", style: ["developer.chrome.com"] },
        { domains: "web.dev", style: ["web.dev"] },
        { domains: "developer.android.com", style: ["developer.android.com"] },
        { domains: "www.infoq.cn", style: ["infoq.cn"] },
        { domains: "gin-gonic.com", style: ["gin-gonic.com"] },
        { domains: "www.typescriptlang.org", style: ["typescriptlang.org"] },
        { domains: "authing.cn", style: ["authing.cn"] },
        { domains: "go.dev", style: ["go.dev"] },
        { domains: "typeorm.io", style: ["typeorm.io"] },
        { domains: "gorm.io", style: ["gorm.io"] },
        { domains: "cloudflare.com", style: ["cloudflare.com"] },
        { domains: "upwork.com", style: ["upwork.com"] },
        { domains: "stackoverflow.com", style: ["stackoverflow"] },
        { domains: "gofiber.io", style: ["gofiber.io"] },
        { domains: "tauri.app", style: ["general", "tauri.app"] },
        { domains: "docs.rs", style: ["docs.rs"] },
        { domains: "orm.drizzle.team", style: ["orm.drizzle.team"] },
        { domains: "www.cockroachlabs.com", style: ["cockroachdb"] },
        { domains: "tanstack.com", style: ["tanstack.com"] },
        {
            domains: ["google.github.io", "doc.rust-lang.org", "course.rs", "gopl-zh.github.io"],
            style: ["mdBook"],
        },
        {
            domains: "www.pixiv.net",
            style: ["general"],
            lang: ["zh-CN"],
        },
        {
            domains: [
                "flutter.dev", "chaoxing.com", "quora.com",
                "mybatis.org", "python.org", "huggingface.co", "ithome.com",
                "v2ex.com", "d2l.ai", "fxshu.top", "fxshu.org", "fxshw.cc",
                "fuxsw.cc", "loro.dev", "newsminimalist.com",
            ],
            style: ["general"],
        },
    ];

    function matchDomain(host, pattern) {
        // 使用 Object.prototype.toString 判断 RegExp，兼容油猴隔离沙盒等跨 Realm 场景
        if (Object.prototype.toString.call(pattern) === "[object RegExp]") return pattern.test(host);
        if (Array.isArray(pattern)) return pattern.some((item) => matchDomain(host, item));
        return host === pattern || host.endsWith(`.${pattern}`);
    }

    function getPageLang() {
        return document.documentElement?.lang || navigator.language || "zh-CN";
    }

    const host = window.location.hostname;
    const pageLang = getPageLang();

    const matchedStyleKeys = new Set();
    for (const ruleItem of rulesList) {
        if (!matchDomain(host, ruleItem.domains)) continue;
        if (ruleItem.lang && !ruleItem.lang.includes(pageLang)) continue;
        for (const key of ruleItem.style) {
            matchedStyleKeys.add(key);
        }
    }

    if (matchedStyleKeys.size === 0) return;

    const cssText = Array.from(matchedStyleKeys, (key) => styleBuilders[key]?.() || "")
        .filter(Boolean)
        .join("\n");

    if (!cssText) return;

    // --- 样式注入与 SPA 守护 ---
    const STYLE_ID = "plum-font-css";
    let headObserved = false;

    function observeHead() {
        if (!document.head || headObserved) return;
        headObserved = true;
        const headObserver = new MutationObserver(() => {
            if (!document.getElementById(STYLE_ID)) {
                ensureDomStyle();
            }
        });
        headObserver.observe(document.head, { childList: true, subtree: false });
    }

    function ensureDomStyle() {
        const container = document.head || document.documentElement;
        if (!container) return false;

        let cssTag = document.getElementById(STYLE_ID);
        if (!cssTag) {
            cssTag = document.createElement("style");
            cssTag.id = STYLE_ID;
            cssTag.textContent = cssText;
            container.appendChild(cssTag);
        } else if (document.head && cssTag.parentElement !== document.head) {
            // 若最早挂载在 <html> 上，待 <head> 解析就绪后迁入 <head>
            document.head.appendChild(cssTag);
        }

        observeHead();
        return true;
    }

    // 优先使用 GM_addStyle（可绕过 Google 等站点的严格 CSP style-src 限制）
    let useDomFallback = true;
    if (typeof GM_addStyle === "function") {
        const gmTag = GM_addStyle(cssText);
        if (gmTag && typeof gmTag === "object" && "id" in gmTag) {
            gmTag.id = STYLE_ID;
            observeHead();
        } else {
            // 现代 MV3 管理器可能通过 adoptedStyleSheets / scripting.insertCSS 注入而不返回 DOM 节点，无需再监听 <head>
            useDomFallback = false;
        }
    }

    if (useDomFallback && (!ensureDomStyle() || !document.head)) {
        // document-start 阶段 <head> 尚未创建时，等待节点就绪后立即注入并挂载 headObserver
        const initObserver = new MutationObserver(() => {
            ensureDomStyle();
            if (headObserved) {
                initObserver.disconnect();
            }
        });
        initObserver.observe(document, { childList: true, subtree: true });
    }
})();
