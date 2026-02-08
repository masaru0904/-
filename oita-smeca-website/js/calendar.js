/**
 * 大分県中小企業診断士協会 - カレンダー機能
 */

class EventCalendar {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.currentDate = new Date();
        this.events = this.getEvents();

        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    getEvents() {
        // サンプルイベントデータ
        return [
            {
                id: 1,
                title: '経営革新セミナー',
                date: '2026-02-15',
                category: 'seminar',
                location: 'ソフトパークセンタービル 会議室'
            },
            {
                id: 2,
                title: '経営相談会',
                date: '2026-02-20',
                category: 'consultation',
                location: '大分商工会議所'
            },
            {
                id: 3,
                title: '定例研修会',
                date: '2026-02-28',
                category: 'member',
                location: 'オンライン開催'
            },
            {
                id: 4,
                title: '補助金申請セミナー',
                date: '2026-03-10',
                category: 'seminar',
                location: 'ソフトパークセンタービル 会議室'
            },
            {
                id: 5,
                title: '創業支援相談会',
                date: '2026-03-15',
                category: 'consultation',
                location: '大分商工会議所'
            }
        ];
    }

    render() {
        const grid = this.container;
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();

        // 月の最初の日と最後の日を取得
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        // 前月の日を取得
        const startDayOfWeek = firstDay.getDay();
        const prevMonthLastDay = new Date(year, month, 0).getDate();

        // グリッドをクリア（ヘッダー以外）
        const headers = grid.querySelectorAll('.calendar-day-header');
        grid.innerHTML = '';
        headers.forEach(h => grid.appendChild(h));

        // 前月の日を追加
        for (let i = startDayOfWeek - 1; i >= 0; i--) {
            const day = prevMonthLastDay - i;
            const dayEl = this.createDayElement(day, true);
            grid.appendChild(dayEl);
        }

        // 今月の日を追加
        const today = new Date();
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasEvent = this.events.some(e => e.date === dateStr);
            const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

            const dayEl = this.createDayElement(day, false, hasEvent, isToday);
            grid.appendChild(dayEl);
        }

        // 次月の日を追加（6週分にそろえる）
        const totalCells = grid.children.length - 7; // ヘッダー分を引く
        const remainingCells = 42 - totalCells; // 6週 × 7日 = 42
        for (let day = 1; day <= remainingCells; day++) {
            const dayEl = this.createDayElement(day, true);
            grid.appendChild(dayEl);
        }

        // 月表示を更新
        const monthDisplay = document.querySelector('.calendar-month');
        if (monthDisplay) {
            const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
            monthDisplay.textContent = `${year}年${monthNames[month]}`;
        }
    }

    createDayElement(day, isOtherMonth = false, hasEvent = false, isToday = false) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        dayEl.textContent = day;

        if (isOtherMonth) {
            dayEl.classList.add('other-month');
        }
        if (hasEvent) {
            dayEl.classList.add('has-event');
        }
        if (isToday) {
            dayEl.classList.add('today');
        }

        return dayEl;
    }

    bindEvents() {
        const prevBtn = document.getElementById('prev-month');
        const nextBtn = document.getElementById('next-month');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                this.render();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                this.render();
            });
        }
    }

    getEventsForMonth(year, month) {
        return this.events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.getFullYear() === year && eventDate.getMonth() === month;
        });
    }
}

// カレンダーを初期化
document.addEventListener('DOMContentLoaded', function () {
    new EventCalendar('calendar-grid');
});
