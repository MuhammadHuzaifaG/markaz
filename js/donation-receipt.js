/* ==========================================================================
   Markaz Abdullah Al Islami - Donation Copy, Pre-Selection PDF & Proof Helper
   ========================================================================== */
(function () {
    'use strict';

    const getWaNumber = () =>
        (window.MARKAZ_APP && window.MARKAZ_APP.whatsappNumber) || '000';

    // 1. One-Click Copy for Bank / IBAN / JazzCash / EasyPaisa Fields
    document.querySelectorAll('.copy-field-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy') || '';
            if (!value) return;

            const originalText = btn.textContent;
            try {
                await navigator.clipboard.writeText(value);
                btn.textContent = 'کاپی ہو گیا ✓';
            } catch (_) {
                const temp = document.createElement('textarea');
                temp.value = value;
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                document.body.removeChild(temp);
                btn.textContent = 'کاپی ہو گیا ✓';
            }

            setTimeout(() => {
                btn.textContent = originalText;
            }, 1800);
        });
    });

    // 2. Read Selected Donation Details
    const form = document.getElementById('donation-receipt-form');
    if (!form) return;

    const donorNameEl = document.getElementById('donor-name');
    const donationTypeEl = document.getElementById('donation-type');
    const donationChannelEl = document.getElementById('donation-channel');
    const donationAmountEl = document.getElementById('donation-amount');
    const donationTrxEl = document.getElementById('donation-trx');
    const generatePdfBtn = document.getElementById('generate-pdf-btn');

    function getDonationData() {
        const refCode = `MAAI-${Date.now().toString().slice(-6)}`;
        return {
            refCode,
            dateStr: new Date().toLocaleDateString('ur-PK', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),
            donorName: (donorNameEl?.value || '').trim() || 'فیاض عطیہ دہندہ',
            donationType: donationTypeEl?.value || 'صدقہ / نفل عطیہ (Sadaqah)',
            channel: donationChannelEl?.value || 'بینک اکاؤنٹ (Meezan Bank)',
            amount: (donationAmountEl?.value || '').trim() || '0',
            trxId: (donationTrxEl?.value || '').trim() || 'اسکرین شاٹ منسلک کیا جائے گا'
        };
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // 3. Pre-Selection PDF Receipt Generator (Print-to-PDF with RTL Urdu support)
    generatePdfBtn?.addEventListener('click', () => {
        if (!donorNameEl?.value.trim() || !donationAmountEl?.value.trim()) {
            alert('براہِ کرم پری سلیکشن PDF بنانے سے پہلے عطیہ دہندہ کا نام اور رقم درج کریں۔');
            return;
        }

        const d = getDonationData();
        const printWin = window.open('', '_blank', 'width=760,height=900');
        if (!printWin) {
            alert('براہِ کرم براؤزر میں پاپ اپ کی اجازت دیں تاکہ PDF رسید کھل سکے۔');
            return;
        }

        printWin.document.write(`<!DOCTYPE html>
<html lang="ur" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>پری سلیکشن رسید - ${escapeHtml(d.refCode)}</title>
    <style>
        body {
            font-family: 'Gulzar', 'Noto Nastaliq Urdu', Arial, sans-serif;
            background: #f4f7fb;
            padding: 24px;
            color: #132238;
        }
        .slip {
            max-width: 660px;
            margin: 0 auto;
            background: #ffffff;
            border: 2px solid #0f3d75;
            border-radius: 14px;
            padding: 28px;
        }
        .head {
            text-align: center;
            border-bottom: 2px solid #d4af37;
            padding-bottom: 14px;
            margin-bottom: 20px;
        }
        .head h1 {
            margin: 0;
            color: #092447;
            font-size: 26px;
        }
        .row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px dashed #dce5f0;
            font-size: 17px;
        }
        .note {
            margin-top: 18px;
            background: #f0f5fc;
            border-right: 4px solid #0f3d75;
            padding: 12px 14px;
            font-size: 15px;
            line-height: 1.9;
        }
        @media print {
            body { background: #fff; padding: 0; }
            .slip { border: none; }
        }
    </style>
</head>
<body>
    <div class="slip">
        <div class="head">
            <h1>مرکز عبداللہ الاسلامی قصور</h1>
            <div>پری سلیکشن عطیہ سلپ (برائے ثبوت و تصدیق)</div>
            <small>الحاق: BIE 270/4321 | رجسٹریشن: 16152/687-DGRE/MOFEPT</small>
        </div>
        <div class="row"><span>حوالہ نمبر (Ref)</span><strong dir="ltr">${escapeHtml(d.refCode)}</strong></div>
        <div class="row"><span>تاریخ</span><strong>${escapeHtml(d.dateStr)}</strong></div>
        <div class="row"><span>عطیہ دہندہ</span><strong>${escapeHtml(d.donorName)}</strong></div>
        <div class="row"><span>مد</span><strong>${escapeHtml(d.donationType)}</strong></div>
        <div class="row"><span>ذریعہ ادائیگی</span><strong>${escapeHtml(d.channel)}</strong></div>
        <div class="row"><span>رقم</span><strong dir="ltr">PKR ${escapeHtml(d.amount)}</strong></div>
        <div class="row"><span>ٹرانزیکشن آئی ڈی</span><strong dir="ltr">${escapeHtml(d.trxId)}</strong></div>
        <div class="note">
            <strong>ضروری ہدایت:</strong> یہ ابتدائی پری سلیکشن سلپ ہے۔ حتمی و آفیشل رسید کے لیے براہِ کرم اس سلپ اور ادائیگی کے اسکرین شاٹ کے ساتھ جامعہ کے واٹس ایپ نمبر پر ثبوت ارسال کریں۔
        </div>
    </div>
    <script>window.onload = function () { setTimeout(function () { window.print(); }, 250); };<\/script>
</body>
</html>`);
        printWin.document.close();
    });

    // 4. WhatsApp Proof Share for Official Receipt
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const d = getDonationData();

        const proofMessage = [
            'السلام علیکم! میں نے جامعہ عبداللہ الاسلامی قصور کے لیے عطیہ کا ثبوت ارسال کرنے کے لیے رابطہ کیا ہے:',
            `حوالہ نمبر: ${d.refCode}`,
            `نام: ${d.donorName}`,
            `مد: ${d.donationType}`,
            `ذریعہ: ${d.channel}`,
            `رقم: PKR ${d.amount}`,
            `ٹرانزیکشن آئی ڈی: ${d.trxId}`,
            'براہِ کرم ادائیگی کی رسید/اسکرین شاٹ دیکھ کر آفیشل رسید عنایت فرمائیں۔'
        ].join('\n');

        const url = `https://wa.me/${getWaNumber()}?text=${encodeURIComponent(proofMessage)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
})();
