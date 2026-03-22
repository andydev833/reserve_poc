import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import './Confirmation.css';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

export default function Confirmation() {
    const navigate = useNavigate();
    const { state } = useBooking();

    if (!state.selectedDate || !state.selectedMenu || !state.selectedTime || !state.customerInfo.name) {
        navigate('/booking');
        return null;
    }

    const dateObj = new Date(state.selectedDate);
    const formattedDate = `${dateObj.getFullYear()}年${dateObj.getMonth() + 1}月${dateObj.getDate()}日（${WEEKDAYS[dateObj.getDay()]}）`;

    const handleSubmit = () => {
        navigate('/booking/complete');
    };

    return (
        <div className="booking-layout">
            <div className="booking-header">
                <button className="back-btn" onClick={() => navigate('/booking/customer')} id="confirm-back-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <span className="logo">Studio Reserve</span>
            </div>

            <div className="progress-bar">
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot active"></span>
                <span className="progress-dot"></span>
            </div>

            <div className="booking-content">
                <h1 className="booking-title">ご予約内容の確認</h1>
                <p className="booking-subtitle">以下の内容でよろしければ、仮予約を送信してください</p>

                <div className="confirm-section animate-fade-in">
                    <h2 className="confirm-section-title">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <line x1="3" y1="9" x2="21" y2="9" />
                            <line x1="9" y1="21" x2="9" y2="9" />
                        </svg>
                        予約内容
                    </h2>
                    <div className="confirm-row">
                        <span className="confirm-label">メニュー</span>
                        <span className="confirm-value">{state.selectedMenu.icon} {state.selectedMenu.name}</span>
                    </div>
                    <div className="confirm-row">
                        <span className="confirm-label">日時</span>
                        <span className="confirm-value">{formattedDate} {state.selectedTime}</span>
                    </div>
                    <div className="confirm-row">
                        <span className="confirm-label">所要時間</span>
                        <span className="confirm-value">{state.selectedMenu.duration}</span>
                    </div>
                    <div className="confirm-row highlight">
                        <span className="confirm-label">料金</span>
                        <span className="confirm-value price">{state.selectedMenu.price}（税込）</span>
                    </div>
                </div>

                <div className="confirm-section animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <h2 className="confirm-section-title">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                        お客様情報
                    </h2>
                    <div className="confirm-row">
                        <span className="confirm-label">お名前</span>
                        <span className="confirm-value">{state.customerInfo.name}</span>
                    </div>
                    <div className="confirm-row">
                        <span className="confirm-label">メール</span>
                        <span className="confirm-value">{state.customerInfo.email}</span>
                    </div>
                    <div className="confirm-row">
                        <span className="confirm-label">電話番号</span>
                        <span className="confirm-value">{state.customerInfo.phone}</span>
                    </div>
                    {state.customerInfo.notes && (
                        <div className="confirm-row">
                            <span className="confirm-label">備考</span>
                            <span className="confirm-value">{state.customerInfo.notes}</span>
                        </div>
                    )}
                </div>

                <div className="confirm-total animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <span className="total-label">合計金額</span>
                    <span className="total-value">{state.selectedMenu.price}</span>
                </div>

                <div className="confirm-note animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="16" x2="12" y2="12" />
                        <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                    <span>本番版では、この後カード決済画面へ進む構成を想定しております</span>
                </div>
            </div>

            <div className="booking-footer">
                <button
                    className="btn btn-primary btn-block"
                    onClick={handleSubmit}
                    id="confirm-submit-btn"
                >
                    仮予約を送信する
                </button>
            </div>
        </div>
    );
}
