import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { menus } from '../../data';
import type { Menu } from '../../types';
import './MenuSelect.css';

export default function MenuSelect() {
    const navigate = useNavigate();
    const { state, selectMenu } = useBooking();

    const handleSelect = (menu: Menu) => {
        selectMenu(menu);
    };

    return (
        <div className="booking-layout">
            <div className="booking-header">
                <span className="logo">Studio Reserve</span>
            </div>

            <div className="progress-bar">
                <span className="progress-dot active"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
                <span className="progress-dot"></span>
            </div>

            <div className="booking-content">
                <h1 className="booking-title">ご予約内容をお選びください</h1>
                <p className="booking-subtitle">撮影メニューをお選びいただけます</p>

                <div className="menu-list stagger-children">
                    {menus.map((menu) => (
                        <div
                            key={menu.id}
                            className={`menu-card card ${state.selectedMenu?.id === menu.id ? 'selected' : ''}`}
                            onClick={() => handleSelect(menu)}
                            id={`menu-card-${menu.id}`}
                        >
                            <div className="menu-card-icon">{menu.icon}</div>
                            <div className="menu-card-body">
                                <h3 className="menu-card-name">{menu.name}</h3>
                                <p className="menu-card-desc">{menu.description}</p>
                                <div className="menu-card-meta">
                                    <span className="menu-card-price">{menu.price}</span>
                                    <span className="menu-card-duration">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        {menu.duration}
                                    </span>
                                </div>
                            </div>
                            <div className="menu-card-check">
                                {state.selectedMenu?.id === menu.id && (
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="booking-footer">
                <button
                    className="btn btn-primary btn-block"
                    disabled={!state.selectedMenu}
                    onClick={() => navigate('/booking/date')}
                    id="menu-next-btn"
                >
                    次へ進む
                </button>
            </div>
        </div>
    );
}
