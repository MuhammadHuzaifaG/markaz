/* ==========================================================================
   Markaz Abdullah Al Islami - Global JavaScript (Updated Complete File)
   Handles: Dual URIs, Gulzar -> JameelNoori Upgrade, Scroll Reading Bar,
   Loader Wipe, Mobile Drawer, 5s Donation Popup, 2s-Gap Enrollment Toasts
   with Shrinking Progress & Wipe-Out, Official WhatsApp SVG, Spotlight Hover,
   KPI Count-Up & Testimonials Carousel
   ========================================================================== */

(function () {
    'use strict';

    // 1. Dual Environment URIs (Localhost & Vercel App)
    const APP_CONFIG = {
        localhostUrl: 'http://localhost:3000',
        vercelUrl: 'https://markaz-abdullah-al-islami.vercel.app',
        whatsappNumber: '+923055692349',
        whatsappDefaultMessage:
            'السلام علیکم! میں نے آپ کی ویب سائٹ سے آپ سے رابطہ کیا ہے ۔ مجھے درس نظامی ، مفتی کورس ،کے متعلق معلومات چاہیے یا مجھے شرعی مسئلے میں فتوی حاصل کرنا ہے۔ فتوے کی کتنی فیس ہے؟'
    };

    const isLocalhost =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

    const BASE_URL = isLocalhost ? APP_CONFIG.localhostUrl : APP_CONFIG.vercelUrl;
    window.MARKAZ_APP = { ...APP_CONFIG, activeBaseUrl: BASE_URL };

    // 2. Scroll Reading Progress Bar
    const scrollBar = document.createElement('div');
    scrollBar.id = 'scroll-progress-bar';
    document.body.prepend(scrollBar);

    const updateScrollBar = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        scrollBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };

    // 3. Prefer Gulzar Initially, Then Upgrade to Local Jameel Noori Nastaleeq
    (async function upgradeToLocalNastaliq() {
        if (!('fonts' in document)) return;
        try {
            await document.fonts.ready;
            const loaded = await document.fonts.load('1rem "JameelNoori"');
            if (loaded && loaded.length > 0) {
                document.documentElement.classList.add('fonts-nastaliq-ready');
            }
        } catch (_) {
            // Keep Gulzar / Noto Nastaliq Urdu fallback cleanly
        }
    })();

    // 4. Loading Progress Bar & Wipe-Out Animation
    const loaderOverlay = document.getElementById('loader-overlay');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    let progress = 0;
    let pageLoaded = false;
    let widgetsStarted = false;

    const updateProgress = (val) => {
        progress = Math.min(100, Math.round(val));
        if (progressFill) progressFill.style.width = `${progress}%`;
        if (progressText) progressText.textContent = `${progress}%`;
    };

    const progressTimer = setInterval(() => {
        if (!pageLoaded) {
            progress += progress < 70 ? Math.random() * 14 : Math.random() * 4;
            updateProgress(Math.min(progress, 92));
        }
    }, 140);

    const finishLoader = () => {
        if (pageLoaded) return;
        pageLoaded = true;
        clearInterval(progressTimer);
        updateProgress(100);

        setTimeout(() => {
            if (loaderOverlay) {
                loaderOverlay.classList.add('wipe-out');
            }
            startPostLoadWidgets();
        }, 350);
    };

    window.addEventListener('load', finishLoader);
    setTimeout(finishLoader, 4500);

    // 5. Header Scroll Effect + Reading Bar
    const siteHeader = document.getElementById('site-header');
    window.addEventListener(
        'scroll',
        () => {
            if (siteHeader) {
                siteHeader.classList.toggle('scrolled', window.scrollY > 24);
            }
            updateScrollBar();
        },
        { passive: true }
    );
    updateScrollBar();

    // 6. Mobile Side Navigation Drawer
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileSideNav = document.getElementById('mobile-side-nav');
    const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
    const mobileNavClose = document.getElementById('mobile-nav-close');

    const openMobileNav = () => {
        mobileSideNav?.classList.add('open');
        mobileBackdrop?.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeMobileNav = () => {
        mobileSideNav?.classList.remove('open');
        mobileBackdrop?.classList.remove('open');
        document.body.style.overflow = '';
    };

    mobileMenuBtn?.addEventListener('click', openMobileNav);
    mobileNavClose?.addEventListener('click', closeMobileNav);
    mobileBackdrop?.addEventListener('click', closeMobileNav);

    // 7. Donation Popup (5 Seconds After Website Loads)
    const donationPopup = document.getElementById('donation-popup');
    const donationCloseBtn = document.getElementById('donation-popup-close');

    const openDonationPopup = () => {
        donationPopup?.classList.add('show');
    };

    const closeDonationPopup = () => {
        donationPopup?.classList.remove('show');
        sessionStorage.setItem('markaz_donation_popup_dismissed', '1');
    };

    donationCloseBtn?.addEventListener('click', closeDonationPopup);
    donationPopup?.addEventListener('click', (e) => {
        if (e.target === donationPopup) closeDonationPopup();
    });

    // 8. Random Student Enrollment Notifications (2s Gap, Shrinking Bar, Auto Wipe-Out)
    const enrolledStudents = [
        { name: 'انعام الہی', course: 'مفتی کورس' },
        { name: 'طلحہ نعیم', course: 'مفتی کورس' },
        { name: 'حماد حسینوی', course: 'مفتی کورس' },
        { name: 'ابو سفیان', course: 'درس نظامی' },
        { name: 'احسان', course: 'درس نظامی' },
        { name: 'محمد جاوید', course: 'درس نظامی' },
        { name: 'حافظ عزیز', course: 'حفظ القرآن' },
        { name: 'حافظ ابوبکر', course: 'حفظ القرآن' },
        { name: 'حافظ ذوالقرنین', course: 'حفظ القرآن' },
        { name: 'صہیب احمد', course: 'دفاع صحیح بخاری' },
        { name: 'طیب شفیق', course: 'دفاع صحیح بخاری' },
        { name: 'فرخ نذیر', course: 'دفاع صحیح بخاری' },
        { name: 'حمزہ آصف', course: 'دفاع صحیح بخاری' }
    ];

    const studentToast = document.getElementById('student-toast');
    const studentToastText = document.getElementById('student-toast-text');
    const studentToastClose = document.getElementById('student-toast-close');

    const TOAST_VISIBLE_MS = 4500;
    const TOAST_GAP_MS = 2000; // Exact 2-second gap between notifications

    let toastFill = null;
    let toastHideTimer = null;
    let toastNextTimer = null;
    let lastStudentIndex = -1;
    let toastDismissedByUser = false;

    if (studentToast) {
        let track = studentToast.querySelector('.toast-progress-track');
        if (!track) {
            track = document.createElement('div');
            track.className = 'toast-progress-track';
            track.innerHTML = '<div class="toast-progress-fill"></div>';
            studentToast.appendChild(track);
        }
        toastFill = track.querySelector('.toast-progress-fill');
    }

    const showRandomEnrollmentToast = () => {
        if (!studentToast || !studentToastText || toastDismissedByUser) return;

        let idx = Math.floor(Math.random() * enrolledStudents.length);
        if (idx === lastStudentIndex) {
            idx = (idx + 1) % enrolledStudents.length;
        }
        lastStudentIndex = idx;

        const student = enrolledStudents[idx];
        studentToastText.innerHTML =
            `<strong>${student.name}</strong> نے <strong>${student.course}</strong> میں داخلہ لے لیا ہے۔`;

        studentToast.classList.remove('wipe-out');
        studentToast.classList.add('show');

        if (toastFill) {
            toastFill.classList.remove('draining');
            toastFill.style.setProperty('--toast-duration', `${TOAST_VISIBLE_MS}ms`);
            void toastFill.offsetWidth; // Force reflow to restart CSS transition
            toastFill.classList.add('draining');
        }

        clearTimeout(toastHideTimer);
        clearTimeout(toastNextTimer);

        toastHideTimer = setTimeout(() => {
            studentToast.classList.remove('show');
            studentToast.classList.add('wipe-out');

            toastNextTimer = setTimeout(() => {
                if (!toastDismissedByUser) {
                    showRandomEnrollmentToast();
                }
            }, TOAST_GAP_MS);
        }, TOAST_VISIBLE_MS);
    };

    studentToastClose?.addEventListener('click', () => {
        toastDismissedByUser = true;
        clearTimeout(toastHideTimer);
        clearTimeout(toastNextTimer);
        studentToast?.classList.remove('show');
        studentToast?.classList.add('wipe-out');
    });

    function startPostLoadWidgets() {
        if (widgetsStarted) return;
        widgetsStarted = true;

        const alreadyDismissed = sessionStorage.getItem('markaz_donation_popup_dismissed');
        if (!alreadyDismissed) {
            setTimeout(openDonationPopup, 5000);
        }

        setTimeout(showRandomEnrollmentToast, 1500);
    }

    // 9. WhatsApp Floating Widget Binding + Official SVG Icon
    const waWidget = document.getElementById('whatsapp-widget');
    if (waWidget) {
        const encodedMsg = encodeURIComponent(APP_CONFIG.whatsappDefaultMessage);
        waWidget.href = `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encodedMsg}`;
        waWidget.target = '_blank';
        waWidget.rel = 'noopener noreferrer';
        waWidget.innerHTML = `
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3.1 28.9l6.58-1.61A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm7.56 18.42c-.32.9-1.85 1.72-2.58 1.83-.68.1-1.54.14-2.48-.16-.57-.18-1.3-.42-2.24-.82-3.94-1.7-6.51-5.67-6.71-5.93-.2-.26-1.6-2.13-1.6-4.06 0-1.93 1.01-2.88 1.37-3.27.36-.39.79-.49 1.05-.49.26 0 .52.01.75.02.24.01.56-.09.88.67.32.78 1.09 2.66 1.19 2.85.1.19.16.42.03.68-.13.26-.19.42-.39.65-.2.23-.41.51-.59.69-.2.2-.4.41-.17.81.23.39 1.02 1.68 2.19 2.72 1.5 1.34 2.77 1.75 3.16 1.95.39.2.62.16.85-.1.23-.26.98-1.14 1.24-1.53.26-.39.52-.32.88-.19.36.13 2.29 1.08 2.68 1.28.39.2.65.29.75.46.1.16.1.95-.22 1.85z"/>
            </svg>`;
    }

    // 10. Testimonials Carousel from Word Document (Infinite Loop)
    const testimonialsData = [
        {
            review: 'ایسے کورس کروانے چاہیے تاکہ میرے جیسے بھی تعلیم سے وابستہ رہیں',
            author: 'عبدالرحمن',
            course: 'دفاع صحیح بخاری'
        },
        {
            review: 'جی ماشاءاللہ بہت خوب ہے یہ کورس اللہ تعالیٰ جل شانہ الکریم اس کورس کو ملحدین و فتنہ انکار حدیث والوں کے لیے ہدایات کا ذریعہ بنائے آمین ♥️',
            author: 'محمد عبداللہ',
            course: 'دفاع صحیح بخاری'
        },
        {
            review: 'جی ماشاءاللہ اس پرفتن دور میں خاص کر دفاع حدیث کے لیے یہ آپ کی ایک زبردست محنت ہے، اللہ آپ صاحبان کو اخلاص کے ساتھ دین کی خدمت کے لیے مزید ترقی عطا فرمائے آمین',
            author: 'حنیف اللہ',
            course: 'دفاع صحیح بخاری'
        },
        {
            review: 'ماشاءاللہ بہت اچھا لگا آپ کا یہ انداز، اللہ تعالیٰ آپ کو مزید کامیابیوں سے ہمکنار فرمائیں آمین ثم آمین ',
            author: 'محمد ادریس',
            course: 'دفاع صحیح بخاری'
        },
        {
            review: 'یقیناً یہ کورس دین کی خدمت کا بہترین ذریعہ ہے، اس لیے ایسے کورس کروانا بہت اچھا طریقہ ہے۔',
            author: 'مفتی عبدالواحد',
            course: 'مفتی کورس'
        },
        {
            review: 'اللہ تعالیٰ مفتی کورس کے منتظمین اور اساتذہ کو جزائے خیر عطا فرمائے، دعا ہے کہ یہ کورس قرآن و سنت کی صحیح رہنمائی کا ذریعہ بنے اور اللہ اسے قبول فرمائے آمین۔',
            author: 'مفتی محمد عثمان',
            course: 'مفتی کورس'
        },
        {
            review: 'آپ کا ادارہ بہت زبردست کام کر رہا ہے، اللہ تعالیٰ آپ کی محنت اور کاوش کو قبول فرمائے اور مزید ترقی عطا فرمائے۔',
            author: 'مفتی عبدالحسیب',
            course: 'مفتی کورس'
        },
        {
            review: 'میں اس کورس کی انتظامیہ اور اساتذہ کا تہہ دل سے شکر گزار ہوں کہ انہوں نے دینی علم کو آسان اور منظم انداز میں سیکھنے کا موقع فراہم کیا، اللہ تعالیٰ آپ سب کی اس کاوش کو قبول فرمائے آمین۔',
            author: 'مفتی علی مجتبیٰ',
            course: 'مفتی کورس'
        },
        {
            review: 'اللہ تعالیٰ اس ادارے کو دین کی خدمت کے لیے قبول فرمائے اور اساتذہ کرام کی محنتوں کو شرف قبولیت عطا فرمائے آمین۔',
            author: 'فداء الرحمن',
            course: 'مفتی کورس'
        },
        {
            review: 'اللہ تعالیٰ ادارے کی دینی و تعلیمی خدمات میں مزید برکت اور ترقی عطا فرمائے، اور طلبہ کو نافع علم اور عمل کی توفیق دے۔',
            author: 'صہیب',
            course: 'درس نظامی'
        }
    ];

    const track = document.getElementById('testimonials-track');
    if (track) {
        const buildCard = (item) => `
            <article class="testimonial-card">
                <p class="testimonial-text">”${item.review}“</p>
                <div class="testimonial-author">
                    <strong>${item.author}</strong>
                    <span>کورس: ${item.course}</span>
                </div>
            </article>
        `;
        const allCardsHtml = testimonialsData.map(buildCard).join('');
        track.innerHTML = allCardsHtml + allCardsHtml;
    }

    // 11. Hover Spotlight + Subtle 3D Tilt on Cards
    document.querySelectorAll('.kpi-card, .course-card, .info-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const rotateX = ((y / rect.height) - 0.5) * -4;
            const rotateY = ((x / rect.width) - 0.5) * 4;
            card.style.transform = `translateY(-6px) perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // 12. KPI Count-Up Animation
    const kpiNumbers = document.querySelectorAll('.kpi-number');
    if (kpiNumbers.length && 'IntersectionObserver' in window) {
        const kpiObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const raw = el.textContent.trim();
                    const target = parseInt(raw, 10);
                    if (Number.isNaN(target)) return;

                    const duration = 1100;
                    const start = performance.now();
                    const tick = (now) => {
                        const p = Math.min(1, (now - start) / duration);
                        const eased = 1 - Math.pow(1 - p, 3);
                        el.textContent = String(Math.round(eased * target));
                        if (p < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                    kpiObserver.unobserve(el);
                });
            },
            { threshold: 0.35 }
        );
        kpiNumbers.forEach((n) => kpiObserver.observe(n));
    }

    // 13. Scroll Reveal Observer
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('visible'));
    }

    // 14. Escape Key Closes Drawer & Modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileNav();
            closeDonationPopup();
        }
    });
})();
