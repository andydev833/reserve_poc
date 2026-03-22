import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import './Complete.css';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

export default function Complete() {
    const navigate = useNavigate();
    const { state, reset } = useBooking();

    const menu = state.selectedMenu;
    const dateStr = state.selectedDate;
    const time = state.selectedTime;
    const customer = state.customerInfo;

    const formattedDate = dateStr ? (() => {
        const d = new Date(dateStr);
        return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${WEEKDAYS[d.getDay()]}）`;
    })() : '';

    const handleBackToTop = () => {
        reset();
        navigate('/booking');
    };

    return (
        <div className="booking-layout">
            <div className="booking-header">
                <span className="logo">Studio Reserve</span>
            </div>

            <div className="progress-bar">
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot completed"></span>
                <span className="progress-dot active"></span>
            </div>

            <div className="booking-content">
                <div className="complete-icon animate-scale-in">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                </div>

                <h1 className="complete-title animate-fade-in-up">仮予約を受け付けました</h1>
                <p className="complete-message animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    ご予約いただきありがとうございます。<br />
                    確認メールをお送りいたします。
                </p>

                {menu && (
                    <div className="complete-summary card animate-fade-in" style={{ animationDelay: '200ms' }}>
                        <div className="complete-summary-row">
                            <span className="complete-summary-label">メニュー</span>
                            <span className="complete-summary-value">{menu.icon} {menu.name}</span>
                        </div>
                        <div className="complete-summary-row">
                            <span className="complete-summary-label">日時</span>
                            <span className="complete-summary-value">{formattedDate} {time}</span>
                        </div>
                        <div className="complete-summary-row">
                            <span className="complete-summary-label">お名前</span>
                            <span className="complete-summary-value">{customer.name}</span>
                        </div>
                    </div>
                )}

                <div className="complete-flow animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <h2 className="flow-title">今後の流れ</h2>
                    <div className="flow-steps">
                        <div className="flow-step completed">
                            <div className="flow-step-number">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            <div className="flow-step-content">
                                <span className="flow-step-title">仮予約受付</span>
                                <span className="flow-step-desc">予約内容を確認しました</span>
                            </div>
                        </div>
                        <div className="flow-step">
                            <div className="flow-step-number">2</div>
                            <div className="flow-step-content">
                                <span className="flow-step-title">予約内容確認</span>
                                <span className="flow-step-desc">スタジオ側で予約内容を確認します</span>
                            </div>
                        </div>
                        <div className="flow-step">
                            <div className="flow-step-number">3</div>
                            <div className="flow-step-content">
                                <span className="flow-step-title">お支払い</span>
                                <span className="flow-step-desc">本番ではカード決済でお支払い</span>
                            </div>
                        </div>
                        <div className="flow-step">
                            <div className="flow-step-number">4</div>
                            <div className="flow-step-content">
                                <span className="flow-step-title">予約確定</span>
                                <span className="flow-step-desc">確定メールをお送りします</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="booking-footer">
                <button
                    className="btn btn-secondary btn-block"
                    onClick={handleBackToTop}
                    id="complete-top-btn"
                >
                    トップへ戻る
                </button>
            </div>
        </div>
    );
}
