import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { sampleReservations, getStatusBadgeClass } from '../../data';
import './Schedule.css';

const HOURS = Array.from({ length: 9 }, (_, i) => i + 9); // 9:00 - 17:00

export default function Schedule() {
    const location = useLocation();
    const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
    const [selectedDate, setSelectedDate] = useState('2026-03-23');

    const selectedDateObj = new Date(selectedDate);
    const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

    const formatDate = (d: Date) =>
        `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）`;

    const navigateDate = (days: number) => {
        const d = new Date(selectedDate);
        d.setDate(d.getDate() + days);
        setSelectedDate(d.toISOString().split('T')[0]);
    };

    // Get week dates
    const getWeekDates = () => {
        const d = new Date(selectedDate);
        const day = d.getDay();
        const diff = d.getDate() - day;
        const dates: Date[] = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(d);
            date.setDate(diff + i);
            dates.push(date);
        }
        return dates;
    };

    const dayReservations = sampleReservations.filter(r => r.date === selectedDate);

    const getReservationForSlot = (dateStr: string, hour: number) => {
        return sampleReservations.filter(r => {
            return r.date === dateStr && parseInt(r.time.split(':')[0]) === hour;
        });
    };

    const getBlockHeight = (menuName: string): number => {
        if (menuName.includes('家族')) return 90; // 90分
        if (menuName.includes('プロフィール')) return 60; // 60分
        return 60;
    };

    return (
        <div className="admin-layout">
            <header className="admin-header">
                <span className="logo">Studio Reserve</span>
                <nav className="nav">
                    <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>予約一覧</Link>
                    <Link to="/admin/schedule" className={`nav-link ${location.pathname === '/admin/schedule' ? 'active' : ''}`}>スケジュール</Link>
                </nav>
                <div className="header-right">
                    <span className="admin-badge">管理画面</span>
                </div>
            </header>

            <main className="admin-content">
                <div className="schedule-header">
                    <h1 className="admin-page-title" style={{ marginBottom: 0 }}>スケジュール</h1>
                    <div className="view-toggle">
                        <button
                            className={`toggle-btn ${viewMode === 'day' ? 'active' : ''}`}
                            onClick={() => setViewMode('day')}
                            id="view-day"
                        >
                            日表示
                        </button>
                        <button
                            className={`toggle-btn ${viewMode === 'week' ? 'active' : ''}`}
                            onClick={() => setViewMode('week')}
                            id="view-week"
                        >
                            週表示
                        </button>
                    </div>
                </div>

                <div className="schedule-nav">
                    <button className="btn btn-secondary btn-sm" onClick={() => navigateDate(viewMode === 'day' ? -1 : -7)} id="schedule-prev">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                        {viewMode === 'day' ? '前日' : '前週'}
                    </button>
                    <div className="schedule-date-display">
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={e => setSelectedDate(e.target.value)}
                            className="form-input date-picker"
                            id="schedule-date-picker"
                        />
                        <span className="schedule-date-text">{formatDate(selectedDateObj)}</span>
                    </div>
                    <button className="btn btn-secondary btn-sm" onClick={() => navigateDate(viewMode === 'day' ? 1 : 7)} id="schedule-next">
                        {viewMode === 'day' ? '翌日' : '翌週'}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </div>

                {viewMode === 'day' ? (
                    <div className="day-schedule">
                        <div className="time-column">
                            {HOURS.map(h => (
                                <div key={h} className="time-label">{h}:00</div>
                            ))}
                        </div>
                        <div className="slots-column">
                            {HOURS.map(h => {
                                const reservations = getReservationForSlot(selectedDate, h);
                                return (
                                    <div key={h} className="time-row">
                                        {reservations.length > 0 ? (
                                            reservations.map(r => (
                                                <Link
                                                    key={r.id}
                                                    to={`/admin/reservation/${r.id}`}
                                                    className={`reservation-block status-${r.status === '予約確定' ? 'confirmed' : r.status === '仮予約' ? 'tentative' : r.status === '来店済み' ? 'visited' : r.status === 'キャンセル' ? 'cancelled' : 'pending'}`}
                                                    style={{ height: `${getBlockHeight(r.menuName)}px` }}
                                                >
                                                    <span className="block-time">{r.time}</span>
                                                    <span className="block-name">{r.customerName}</span>
                                                    <span className="block-menu">{r.menuName}</span>
                                                    <span className={`badge badge-sm ${getStatusBadgeClass(r.status)}`}>{r.status}</span>
                                                </Link>
                                            ))
                                        ) : (
                                            <div className="empty-slot">—</div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="week-schedule">
                        <div className="week-header">
                            <div className="week-time-header"></div>
                            {getWeekDates().map((d, i) => {
                                const dateStr = d.toISOString().split('T')[0];
                                const isToday = dateStr === '2026-03-22';
                                return (
                                    <div key={i} className={`week-day-header ${isToday ? 'today' : ''} ${i === 0 ? 'sunday' : i === 6 ? 'saturday' : ''}`}>
                                        <span className="week-day-name">{WEEKDAYS[d.getDay()]}</span>
                                        <span className="week-day-num">{d.getDate()}</span>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="week-body">
                            {HOURS.map(h => (
                                <div key={h} className="week-row">
                                    <div className="week-time-label">{h}:00</div>
                                    {getWeekDates().map((d, i) => {
                                        const dateStr = d.toISOString().split('T')[0];
                                        const reservations = getReservationForSlot(dateStr, h);
                                        return (
                                            <div key={i} className="week-cell">
                                                {reservations.map(r => (
                                                    <Link
                                                        key={r.id}
                                                        to={`/admin/reservation/${r.id}`}
                                                        className={`week-block status-${r.status === '予約確定' ? 'confirmed' : r.status === '仮予約' ? 'tentative' : r.status === '来店済み' ? 'visited' : r.status === 'キャンセル' ? 'cancelled' : 'pending'}`}
                                                    >
                                                        <span className="week-block-name">{r.customerName}</span>
                                                        <span className="week-block-menu">{r.menuName}</span>
                                                    </Link>
                                                ))}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {viewMode === 'day' && dayReservations.length === 0 && (
                    <div className="no-reservations">
                        <p>この日の予約はありません</p>
                    </div>
                )}
            </main>
        </div>
    );
}
