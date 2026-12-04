/**
 * Cấu hình dùng chung cho Hệ thống Q&A - Tổng quan phần mềm quản lý bán hàng KiotViet
 */
window.KV_QA_CONFIG = {
    PROGRAM_TITLE: 'Tổng quan phần mềm quản lý bán hàng KiotViet',
    PROGRAM_SUBTITLE: 'Cổng Q&A Giải đáp Thắc mắc • Dành cho Sales Finance',
    SPREADSHEET_ID: '1RK4w7p-kbuNbtCLcXfCO0rwEmIOGSVIzIU6ENTgbOWM',
    SHEET_NAME: 'QA',
    // Dán Web App URL (/exec) sau khi Deploy Apps Script tại đây:
    GAS_WEBHOOK_URL: 'https://script.google.com/macros/s/AKfycbx3xDn7q6mkQ32_c9rsYN8gtPaIgZRir5LP_Du5inFTwD4eGUIOuLT5RaM8WQF39HeBeA/exec',

    TOPICS: [
        {
            value: 'Retail',
            label: 'Retail',
            desc: 'Bán lẻ, Tạp hóa, Thời trang, Siêu thị mini...',
            icon: 'fa-solid fa-shop',
            badgeClass: 'bg-sky-50 text-[#0284c7] border-sky-200',
            activeCardClass: 'border-[#0284c7] bg-sky-50/90 text-[#0369a1] ring-2 ring-sky-200',
            dotClass: 'bg-[#0284c7]'
        },
        {
            value: 'FNB',
            label: 'FNB',
            desc: 'Nhà hàng, Quán ăn, Cafe, Trà sữa...',
            icon: 'fa-solid fa-utensils',
            badgeClass: 'bg-amber-50 text-[#d97706] border-amber-200',
            activeCardClass: 'border-[#d97706] bg-amber-50/90 text-[#b45309] ring-2 ring-amber-200',
            dotClass: 'bg-[#d97706]'
        },
        {
            value: 'Salon',
            label: 'Salon',
            desc: 'Spa, Thẩm mỹ viện, Tóc, Nail...',
            icon: 'fa-solid fa-spa',
            badgeClass: 'bg-pink-50 text-[#db2777] border-pink-200',
            activeCardClass: 'border-[#db2777] bg-pink-50/90 text-[#be185d] ring-2 ring-pink-200',
            dotClass: 'bg-[#db2777]'
        },
        {
            value: 'Hotel',
            label: 'Hotel',
            desc: 'Khách sạn, Homestay, Nhà nghỉ, Villa...',
            icon: 'fa-solid fa-hotel',
            badgeClass: 'bg-emerald-50 text-[#059669] border-emerald-200',
            activeCardClass: 'border-[#059669] bg-emerald-50/90 text-[#047857] ring-2 ring-emerald-200',
            dotClass: 'bg-[#059669]'
        },
        {
            value: 'Khác',
            label: 'Khác',
            desc: 'Quy trình chung, Gói cước, Phần cứng, Tài khoản...',
            icon: 'fa-solid fa-layer-group',
            badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
            activeCardClass: 'border-indigo-600 bg-indigo-50/90 text-indigo-800 ring-2 ring-indigo-200',
            dotClass: 'bg-indigo-600'
        }
    ],

    CATEGORY_SUGGESTIONS: [
        'Tính năng',
        'Quy trình',
        'Phần cứng',
        'Giá & Gói dịch vụ',
        'Tài khoản & Phân quyền',
        'Tư vấn Sales Finance',
        'Khác'
    ],

    STATUS_META: {
        'Chờ giải đáp': {
            label: 'Chờ giải đáp',
            badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
            icon: 'fa-regular fa-clock'
        },
        'Lưu nháp': {
            label: 'Lưu nháp',
            badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
            icon: 'fa-solid fa-pen-to-square'
        },
        'Hoàn thành': {
            label: 'Hoàn thành',
            badgeClass: 'bg-emerald-50 text-[#008f36] border-emerald-300',
            icon: 'fa-solid fa-circle-check'
        }
    },

    FOOTER_LINKS: [
        {
            label: 'Trang chủ - HDSD',
            url: 'https://www.kiotviet.vn/ho-tro/',
            icon: 'fa-solid fa-book-open',
            colorClass: 'hover:border-sky-400 hover:bg-sky-500/20',
            iconColor: 'text-sky-300'
        },
        {
            label: 'YouTube - HDSD',
            url: 'https://www.youtube.com/@HDSDPhanmemKiotViet',
            icon: 'fa-brands fa-youtube',
            colorClass: 'hover:border-rose-400 hover:bg-rose-500/20',
            iconColor: 'text-rose-300'
        },
        {
            label: 'YouTube - Đào tạo',
            url: 'https://www.youtube.com/@daotaokiotviet',
            icon: 'fa-brands fa-youtube',
            colorClass: 'hover:border-red-400 hover:bg-red-500/20',
            iconColor: 'text-red-300'
        },
        {
            label: 'LMS - Khóa học',
            url: 'https://daotao.kiotviet.com/',
            icon: 'fa-solid fa-graduation-cap',
            colorClass: 'hover:border-indigo-400 hover:bg-indigo-500/20',
            iconColor: 'text-indigo-300'
        },
        {
            label: 'Elearning - Tính năng mới',
            url: 'https://kiotvietlnd.github.io/elearning/',
            icon: 'fa-solid fa-bolt',
            colorClass: 'hover:border-amber-400 hover:bg-amber-500/20',
            iconColor: 'text-amber-300'
        },
        {
            label: 'Group - Xóm Đào',
            url: 'https://chat.google.com/room/AAAAEOKr7G8?cls=7',
            icon: 'fa-solid fa-people-group',
            colorClass: 'hover:border-emerald-400 hover:bg-emerald-500/20',
            iconColor: 'text-emerald-300'
        }
    ]
};

window.KV_QA_UTILS = {
    getGvizCsvUrl() {
        const cfg = window.KV_QA_CONFIG;
        return `https://docs.google.com/spreadsheets/d/${cfg.SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(cfg.SHEET_NAME)}`;
    },

    escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    },

    formatMultilineHtml(str) {
        const safe = this.escapeHtml(str).trim();
        if (!safe) return '';
        return safe.replace(/\r?\n/g, '<br>');
    },

    getTopicMeta(topic) {
        const list = window.KV_QA_CONFIG.TOPICS;
        return list.find(t => t.value.toLowerCase() === String(topic || '').trim().toLowerCase()) || list[list.length - 1];
    },

    normalizeStatus(status) {
        const s = String(status || '').trim();
        if (s === 'Hoàn thành' || s === 'Lưu nháp' || s === 'Chờ giải đáp') return s;
        if (s.toLowerCase().includes('hoàn thành')) return 'Hoàn thành';
        if (s.toLowerCase().includes('nháp')) return 'Lưu nháp';
        return 'Chờ giải đáp';
    },

    getStatusMeta(status) {
        const norm = this.normalizeStatus(status);
        return window.KV_QA_CONFIG.STATUS_META[norm] || window.KV_QA_CONFIG.STATUS_META['Chờ giải đáp'];
    },

    parseDateMs(str, knownMs) {
        if (knownMs && Number(knownMs) > 0) return Number(knownMs);
        const s = String(str || '').trim();
        if (!s) return 0;
        const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
        if (m) {
            return new Date(
                Number(m[3]),
                Number(m[2]) - 1,
                Number(m[1]),
                Number(m[4] || 0),
                Number(m[5] || 0),
                Number(m[6] || 0)
            ).getTime();
        }
        const t = Date.parse(s);
        return isNaN(t) ? 0 : t;
    },

    async fetchQuestions() {
        const cfg = window.KV_QA_CONFIG;
        // 1. Ưu tiên gọi Google Apps Script Webhook (realtime JSON, không cache)
        if (cfg.GAS_WEBHOOK_URL) {
            try {
                const res = await fetch(`${cfg.GAS_WEBHOOK_URL}?_ts=${Date.now()}`, { cache: 'no-store' });
                if (res.ok) {
                    const json = await res.json();
                    if (json && json.status === 'success' && Array.isArray(json.questions)) {
                        return {
                            source: 'gas',
                            items: json.questions.map(item => ({
                                ...item,
                                status: this.normalizeStatus(item.status),
                                created_ms: this.parseDateMs(item.created_at, item.created_ms),
                                updated_ms: this.parseDateMs(item.updated_at, item.updated_ms)
                            }))
                        };
                    }
                }
            } catch (err) {
                console.warn('Không đọc được từ GAS Webhook, chuyển sang GViz CSV fallback:', err);
            }
        }

        // 2. Dự phòng qua Google Sheet GViz CSV (nếu có PapaParse)
        if (typeof Papa !== 'undefined') {
            return new Promise((resolve, reject) => {
                Papa.parse(`${this.getGvizCsvUrl()}&_ts=${Date.now()}`, {
                    download: true,
                    header: true,
                    skipEmptyLines: true,
                    complete: (results) => {
                        const rows = (results.data || []).map((row, idx) => {
                            const createdAt = String(row['Thời gian gửi'] || '').trim();
                            const updatedAt = String(row['Cập nhật lúc'] || '').trim();
                            return {
                                id: String(row['ID'] || `ROW-${idx + 2}`).trim(),
                                created_at: createdAt,
                                created_ms: this.parseDateMs(createdAt, 0),
                                full_name: String(row['Họ tên'] || '').trim(),
                                topic: String(row['Chủ đề'] || 'Khác').trim(),
                                question: String(row['Câu hỏi'] || '').trim(),
                                category: String(row['Phân loại'] || '').trim(),
                                status: this.normalizeStatus(row['Trạng thái'] || 'Chờ giải đáp'),
                                answer: String(row['Câu trả lời'] || '').trim(),
                                updated_at: updatedAt,
                                updated_ms: this.parseDateMs(updatedAt, 0)
                            };
                        }).filter(x => x.question || x.full_name);

                        resolve({ source: 'gviz', items: rows });
                    },
                    error: (err) => reject(err)
                });
            });
        }

        throw new Error('Chưa cấu hình GAS_WEBHOOK_URL và thiếu thư viện PapaParse.');
    },

    showToast(message, type = 'success') {
        const toast = document.getElementById('kv-toast');
        const text = document.getElementById('kv-toast-msg');
        const icon = document.getElementById('kv-toast-icon');
        if (!toast || !text) return;

        text.textContent = message;
        if (icon) {
            if (type === 'success') {
                icon.className = 'fa-solid fa-circle-check text-emerald-400 text-sm';
            } else if (type === 'warning') {
                icon.className = 'fa-solid fa-triangle-exclamation text-amber-400 text-sm';
            } else if (type === 'error') {
                icon.className = 'fa-solid fa-circle-xmark text-rose-400 text-sm';
            } else {
                icon.className = 'fa-solid fa-circle-info text-sky-400 text-sm';
            }
        }

        toast.classList.remove('opacity-0', '-translate-y-4', 'pointer-events-none');
        toast.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(window.__kvToastTimer);
        window.__kvToastTimer = setTimeout(() => {
            toast.classList.remove('opacity-100', 'translate-y-0');
            toast.classList.add('opacity-0', '-translate-y-4', 'pointer-events-none');
        }, 3000);
    },

    renderFooter(containerId = 'app-footer') {
        const el = document.getElementById(containerId);
        if (!el) return;
        const linksHtml = window.KV_QA_CONFIG.FOOTER_LINKS.map(link => `
            <a href="${this.escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-slate-100 text-xs font-semibold transition-all ${link.colorClass}">
                <i class="${link.icon} ${link.iconColor} text-sm"></i>
                <span>${this.escapeHtml(link.label)}</span>
                <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-60"></i>
            </a>
        `).join('');

        el.className = 'bg-[#163a5f] text-white border-t border-[#234d79] mt-auto';
        el.innerHTML = `
            <div class="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
                <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-5 border-b border-white/15">
                    <div class="shrink-0">
                        <span class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-300 mb-1">
                            <i class="fa-solid fa-compass"></i>
                            Tài liệu tham khảo KiotViet
                        </span>
                        <p class="text-xs text-slate-300">Kho hướng dẫn sử dụng, video đào tạo và kênh trao đổi nghiệp vụ nội bộ.</p>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        ${linksHtml}
                    </div>
                </div>
                <div class="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                        <img src="https://logo.kiotviet.vn/KiotViet-Logo-Horizontal.svg" alt="KiotViet Logo" class="h-4 sm:h-5 brightness-0 invert">
                        <span class="text-slate-400 font-light select-none">|</span>
                        <span class="text-slate-200 font-bold">Team Đào tạo KiotViet (L&amp;D)</span>
                        <span class="text-slate-400 font-light select-none">•</span>
                        <a href="mailto:daotao@kiotviet.com" class="text-sky-300 hover:text-white transition-colors font-medium inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-envelope text-xs"></i>
                            <span>daotao@kiotviet.com</span>
                        </a>
                    </div>
                    <div class="text-slate-300/80 text-center sm:text-right text-[11px]">
                        © 2026 KiotViet Software. Hệ thống Q&amp;A Tổng quan Phần mềm Quản lý Bán hàng.
                    </div>
                </div>
            </div>
        `;
    }
};
