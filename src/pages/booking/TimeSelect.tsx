import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { getTimeSlotsForDate } from '../../data';
import './TimeSelect.css';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

export default function TimeSelect() {
    const navigate = useNavigate();
    const { state, selectTime } = useBooking();

    if (!state.selectedDate || !state.selectedMenu) {
        navigate('/booking');
        return null;
    }

    const timeSlots = getTimeSlotsForDate(state.selectedDate);
    const dateObj = new Date(state.selectedDate);
    const formattedDate = `${dateObj.getFullYear()}年${dateObj.getMonth() + 1}月${dateObj.getDate()}日（${WEEKDAYS[dateObj.getDay()]}）`;

    return (
        <div className="booking-layout">
            <div className="booking-header">
                <button className="back-btn" onClick={() => navigate('/booking/date')} id="time-back-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <span className="logo">Studio Reserve</span>
            </div>

            <div className="progress-bar">
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot active"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
            </div>

            <div className="booking-content">
                <h1 className="booking-title">ご予約時間をお選びください</h1>
                <p className="booking-subtitle">ご希望の時間帯をタップしてください</p>

                <div className="selected-info">
                    <span className="icon">{state.selectedMenu.icon}</span>
                    <span>{state.selectedMenu.name}（{state.selectedMenu.price}）</span>
                </div>

                <div className="selected-info" style={{ marginTop: 'calc(var(--space-2) * -1)' }}>
                    <span className="icon">📅</span>
                    <span>{formattedDate}</span>
                </div>

                <div className="time-grid stagger-children">
                    {timeSlots.map((slot) => (
                        <button
                            key={slot.time}
                            className={`time-slot ${!slot.available ? 'unavailable' : ''} ${state.selectedTime === slot.time ? 'selected' : ''}`}
                            onClick={() => slot.available && selectTime(slot.time)}
                            disabled={!slot.available}
                            id={`time-slot-${slot.time.replace(':', '')}`}
                        >
                            <span className="time-slot-time">{slot.time}</span>
                            <span className="time-slot-status">
                                {slot.available ? '◎ 空き' : '✕ 予約済み'}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="booking-footer">
                <button
                    className="btn btn-primary btn-block"
                    disabled={!state.selectedTime}
                    onClick={() => navigate('/booking/customer')}
                    id="time-next-btn"
                >
                    次へ進む
                </button>
            </div>
        </div>
    );
}
