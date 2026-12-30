// ==UserScript==
// @name         GitHub 链接强制新标签
// @namespace    https://github.com/xiaomai-miaomiao/github-open-in-new-tab
// @version      1.0.0
// @description  让 GitHub 站内链接默认在新标签页打开，避免原地刷新导致丢失当前页面
// @author       xiaomai-miaomiao
// @match        https://github.com/*
// @run-at       document-idle
// @grant        none
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/xiaomai-miaomiao/github-open-in-new-tab/main/github-force-new-tab.user.js
// @downloadURL  https://raw.githubusercontent.com/xiaomai-miaomiao/github-open-in-new-tab/main/github-force-new-tab.user.js
// ==/UserScript==

(function () {
    'use strict';

    // 用户已经按了修饰键（想自己决定打开方式）时，不干预
    const MODIFIER_KEYS = ['ctrlKey', 'metaKey', 'shiftKey'];

    document.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0) return;
        if (MODIFIER_KEYS.some(function (k) { return e[k]; })) return;

        const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a) return;

        // 已经指定了打开方式（_blank 等）的链接不处理
        if (a.target && a.target !== '_self') return;
        // 下载类链接保持原样
        if (a.hasAttribute('download')) return;
        // Star / Unstar / Follow / Delete 这类会改状态的链接必须留在当前页执行
        if (a.dataset && (a.dataset.method || a.dataset.turboMethod)) return;

        const href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;

        let url;
        try {
            url = new URL(a.href, location.href);
        } catch (err) {
            return;
        }

        // 站外链接交给浏览器默认行为
        if (url.origin !== location.origin) return;
        // 指向当前页面的锚点式链接不处理
        if (url.href === location.href) return;

        e.preventDefault();
        window.open(url.href, '_blank', 'noopener');
    }, true);
})();
