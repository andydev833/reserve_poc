import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import './CustomerInfo.css';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

export default function CustomerInfo() {
    const navigate = useNavigate();
    const { state, setCustomerInfo } = useBooking();
    const [errors, setErrors] = useState<Record<string, string>>({});

    if (!state.selectedDate || !state.selectedMenu || !state.selectedTime) {
        navigate('/booking');
        return null;
    }

    const dateObj = new Date(state.selectedDate);
    const formattedDate = `${dateObj.getFullYear()}年${dateObj.getMonth() + 1}月${dateObj.getDate()}日（${WEEKDAYS[dateObj.getDay()]}）`;

    const handleChange = (field: string, value: string) => {
        setCustomerInfo({
            ...state.customerInfo,
            [field]: value,
        });
        if (errors[field]) {
            setErrors(prev => {
                const next = { ...prev };
                delete next[field];
                return next;
            });
        }
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};
        if (!state.customerInfo.name.trim()) {
            newErrors.name = 'お名前を入力してください';
        }
        if (!state.customerInfo.email.trim()) {
            newErrors.email = 'メールアドレスを入力してください';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.customerInfo.email)) {
            newErrors.email = '正しいメールアドレスを入力してください';
        }
        if (!state.customerInfo.phone.trim()) {
            newErrors.phone = '電話番号を入力してください';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            navigate('/booking/confirm');
        }
    };

    return (
        <div className="booking-layout">
            <div className="booking-header">
                <button className="back-btn" onClick={() => navigate('/booking/time')} id="customer-back-btn">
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
                <span className="progress-dot active"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
            </div>

            <div className="booking-content">
                <h1 className="booking-title">お客様情報をご入力ください</h1>
                <p className="booking-subtitle">ご予約に必要な情報をご入力ください</p>

                <div className="reservation-summary card animate-fade-in">
                    <div className="summary-row">
                        <span className="summary-icon">{state.selectedMenu.icon}</span>
                        <div>
                            <span className="summary-label">メニュー</span>
                            <span className="summary-value">{state.selectedMenu.name}</span>
                        </div>
                    </div>
                    <div className="summary-row">
                        <span className="summary-icon">📅</span>
                        <div>
                            <span className="summary-label">日時</span>
                            <span className="summary-value">{formattedDate} {state.selectedTime}</span>
                        </div>
                    </div>
                    <div className="summary-row">
                        <span className="summary-icon">💰</span>
                        <div>
                            <span className="summary-label">料金</span>
                            <span className="summary-value price">{state.selectedMenu.price}</span>
                        </div>
                    </div>
                </div>

                <form className="customer-form animate-fade-in" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="customer-name">
                            お名前 <span className="required">*</span>
                        </label>
                        <input
                            id="customer-name"
                            type="text"
                            className={`form-input ${errors.name ? 'error' : ''}`}
                            placeholder="例：田中 太郎"
                            value={state.customerInfo.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                        />
                        {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="customer-email">
                            メールアドレス <span className="required">*</span>
                        </label>
                        <input
                            id="customer-email"
                            type="email"
                            className={`form-input ${errors.email ? 'error' : ''}`}
                            placeholder="例：tanaka@example.com"
                            value={state.customerInfo.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                        />
                        {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="customer-phone">
                            電話番号 <span className="required">*</span>
                        </label>
                        <input
                            id="customer-phone"
                            type="tel"
                            className={`form-input ${errors.phone ? 'error' : ''}`}
                            placeholder="例：090-1234-5678"
                            value={state.customerInfo.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                        />
                        {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="customer-notes">
                            ご要望・備考
                        </label>
                        <textarea
                            id="customer-notes"
                            className="form-input"
                            placeholder="ご要望やご質問がございましたらご記入ください"
                            value={state.customerInfo.notes}
                            onChange={(e) => handleChange('notes', e.target.value)}
                        />
                    </div>
                </form>
            </div>

            <div className="booking-footer">
                <button
                    className="btn btn-primary btn-block"
                    onClick={handleSubmit}
                    id="customer-next-btn"
                >
                    確認画面へ進む
                </button>
            </div>
        </div>
    );
}
