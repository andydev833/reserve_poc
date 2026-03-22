import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { isDateAvailable } from '../../data';
import './DateSelect.css';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];
const MONTHS = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

export default function DateSelect() {
    const navigate = useNavigate();
    const { state, selectDate } = useBooking();
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year: number, month: number) => {
        return new Date(year, month, 1).getDay();
    };

    const handlePrevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const handleSelectDate = (day: number) => {
        const date = new Date(currentYear, currentMonth, day);
        if (!isDateAvailable(date)) return;
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        selectDate(dateStr);
    };

    const formatSelectedDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）`;
    };

    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

    const calendarDays: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) {
        calendarDays.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        calendarDays.push(i);
    }

    return (
        <div className="booking-layout">
            <div className="booking-header">
                <button className="back-btn" onClick={() => navigate('/booking')} id="date-back-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <span className="logo">Studio Reserve</span>
            </div>

            <div className="progress-bar">
                <span className="progress-dot completed"></span>
                <span className="progress-dot active"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
            </div>

            <div className="booking-content">
                <h1 className="booking-title">ご予約日をお選びください</h1>
                <p className="booking-subtitle">ご希望の日付をタップしてください</p>

                {state.selectedMenu && (
                    <div className="selected-info">
                        <span className="icon">{state.selectedMenu.icon}</span>
                        <span>{state.selectedMenu.name}（{state.selectedMenu.price}）</span>
                    </div>
                )}

                <div className="calendar-container animate-fade-in">
                    <div className="calendar-header">
                        <button className="calendar-nav" onClick={handlePrevMonth} id="cal-prev">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                        </button>
                        <span className="calendar-month">{currentYear}年 {MONTHS[currentMonth]}</span>
                        <button className="calendar-nav" onClick={handleNextMonth} id="cal-next">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>

                    <div className="calendar-weekdays">
                        {WEEKDAYS.map((day, i) => (
                            <span key={day} className={`weekday ${i === 0 ? 'sunday' : i === 6 ? 'saturday' : ''}`}>{day}</span>
                        ))}
                    </div>

                    <div className="calendar-grid">
                        {calendarDays.map((day, index) => {
                            if (day === null) {
                                return <span key={`empty-${index}`} className="calendar-day empty"></span>;
                            }
                            const date = new Date(currentYear, currentMonth, day);
                            const available = isDateAvailable(date);
                            const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                            const isSelected = state.selectedDate === dateStr;
                            const dayOfWeek = date.getDay();

                            return (
                                <button
                                    key={day}
                                    className={`calendar-day ${available ? 'available' : 'unavailable'} ${isSelected ? 'selected' : ''} ${dayOfWeek === 0 ? 'sunday' : dayOfWeek === 6 ? 'saturday' : ''}`}
                                    onClick={() => handleSelectDate(day)}
                                    disabled={!available}
                                    id={`cal-day-${day}`}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>

                    <div className="calendar-legend">
                        <span className="legend-item">
                            <span className="legend-dot available"></span>予約可
                        </span>
                        <span className="legend-item">
                            <span className="legend-dot unavailable"></span>定休日・予約不可
                        </span>
                    </div>
                </div>

                {state.selectedDate && (
                    <div className="selected-date animate-fade-in">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {formatSelectedDate(state.selectedDate)}
                    </div>
                )}
            </div>

            <div className="booking-footer">
                <button
                    className="btn btn-primary btn-block"
                    disabled={!state.selectedDate}
                    onClick={() => navigate('/booking/time')}
                    id="date-next-btn"
                >
                    次へ進む
                </button>
            </div>
        </div>
    );
}
