/**
 * 大分県中小企業診断士協会 - メインJavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
    // モバイルメニューの制御
    initMobileMenu();

    // スムーススクロール
    initSmoothScroll();

    // ヘッダーのスクロール制御
    initHeaderScroll();

    // アニメーション
    initScrollAnimation();
});

/**
 * モバイルメニュー
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', function () {
            mobileNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });

        // メニュー項目クリックで閉じる
        const navLinks = mobileNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                mobileNav.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

/**
 * スムーススクロール
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * ヘッダーのスクロール制御
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
        } else {
            header.style.boxShadow = '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)';
        }

        lastScroll = currentScroll;
    });
}

/**
 * スクロールアニメーション
 */
function initScrollAnimation() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-fadeInUp').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

/**
 * タブ切り替え機能
 */
function initTabs(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const tabs = container.querySelectorAll('[data-tab]');
    const panels = container.querySelectorAll('[data-panel]');

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const targetPanel = this.dataset.tab;

            // タブのアクティブ状態を更新
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // パネルの表示を切り替え
            panels.forEach(panel => {
                panel.classList.toggle('active', panel.dataset.panel === targetPanel);
            });
        });
    });
}

/**
 * アコーディオン機能
 */
function initAccordion(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const items = container.querySelectorAll('.accordion-item');

    items.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');

        header.addEventListener('click', function () {
            const isOpen = item.classList.contains('active');

            // 他のアイテムを閉じる
            items.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-content').style.maxHeight = null;
            });

            // クリックしたアイテムの状態を切り替え
            if (!isOpen) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

/**
 * フォームバリデーション
 */
function validateForm(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;

    inputs.forEach(input => {
        const errorEl = input.parentElement.querySelector('.error-message');

        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorEl) errorEl.textContent = 'この項目は必須です';
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
            isValid = false;
            input.classList.add('error');
            if (errorEl) errorEl.textContent = '有効なメールアドレスを入力してください';
        } else {
            input.classList.remove('error');
            if (errorEl) errorEl.textContent = '';
        }
    });

    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// スクロールアニメーション用CSS追加
const style = document.createElement('style');
style.textContent = `
  .animate-visible {
    opacity: 1 !important;
  }
`;
document.head.appendChild(style);
