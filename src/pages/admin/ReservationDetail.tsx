import { useState } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { sampleReservations, getStatusBadgeClass } from '../../data';
import './ReservationDetail.css';

export default function ReservationDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const location = useLocation();
    const reservation = sampleReservations.find(r => r.id === id);
    const [adminMemo, setAdminMemo] = useState(reservation?.adminMemo || '');
    const [currentStatus, setCurrentStatus] = useState(reservation?.status || '仮予約');

    if (!reservation) {
        return (
            <div className="admin-layout">
                <header className="admin-header">
                    <span className="logo">Studio Reserve</span>
                    <nav className="nav">
                        <Link to="/admin" className="nav-link">予約一覧</Link>
                        <Link to="/admin/schedule" className="nav-link">スケジュール</Link>
                    </nav>
                    <div className="header-right">
                        <span className="admin-badge">管理画面</span>
                    </div>
                </header>
                <main className="admin-content">
                    <p>予約が見つかりません。</p>
                    <button className="btn btn-secondary" onClick={() => navigate('/admin')}>一覧へ戻る</button>
                </main>
            </div>
        );
    }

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
                <div className="detail-header">
                    <button className="btn btn-secondary btn-sm" onClick={() => navigate('/admin')} id="detail-back-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                        一覧へ戻る
                    </button>
                    <h1 className="admin-page-title" style={{ marginBottom: 0 }}>予約詳細</h1>
                    <span className={`badge ${getStatusBadgeClass(currentStatus)}`} style={{ fontSize: 'var(--text-sm)', padding: 'var(--space-2) var(--space-4)' }}>
                        {currentStatus}
                    </span>
                </div>

                <div className="detail-columns">
                    <div className="detail-main">
                        <div className="detail-section">
                            <h2 className="detail-section-title">予約基本情報</h2>
                            <div className="detail-grid">
                                <span className="detail-label">予約ID</span>
                                <span className="detail-value" style={{ fontFamily: 'monospace' }}>{reservation.id}</span>
                                <span className="detail-label">ステータス</span>
                                <span className="detail-value">
                                    <span className={`badge ${getStatusBadgeClass(currentStatus)}`}>{currentStatus}</span>
                                </span>
                                <span className="detail-label">予約日</span>
                                <span className="detail-value">{reservation.date}</span>
                                <span className="detail-label">時間</span>
                                <span className="detail-value">{reservation.time}</span>
                                <span className="detail-label">メニュー</span>
                                <span className="detail-value">{reservation.menuName}</span>
                                <span className="detail-label">金額</span>
                                <span className="detail-value" style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, color: 'var(--color-primary)' }}>{reservation.price}</span>
                                <span className="detail-label">予約受付日</span>
                                <span className="detail-value">{reservation.createdAt}</span>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h2 className="detail-section-title">顧客情報</h2>
                            <div className="detail-grid">
                                <span className="detail-label">名前</span>
                                <span className="detail-value">{reservation.customerName}</span>
                                <span className="detail-label">メール</span>
                                <span className="detail-value">{reservation.customerEmail}</span>
                                <span className="detail-label">電話番号</span>
                                <span className="detail-value">{reservation.customerPhone}</span>
                                <span className="detail-label">備考</span>
                                <span className="detail-value">{reservation.customerNotes || '—'}</span>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h2 className="detail-section-title">支払い情報</h2>
                            <div className="detail-grid">
                                <span className="detail-label">支払い方法</span>
                                <span className="detail-value">カード決済予定</span>
                                <span className="detail-label">決済状況</span>
                                <span className="detail-value">
                                    <span className="badge badge-pending">未決済</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="detail-side">
                        <div className="detail-section">
                            <h2 className="detail-section-title">ステータス変更</h2>
                            <div className="status-actions">
                                <button
                                    className={`status-btn confirmed ${currentStatus === '予約確定' ? 'current' : ''}`}
                                    onClick={() => setCurrentStatus('予約確定')}
                                    id="status-confirm-btn"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    予約確定
                                </button>
                                <button
                                    className={`status-btn visited ${currentStatus === '来店済み' ? 'current' : ''}`}
                                    onClick={() => setCurrentStatus('来店済み')}
                                    id="status-visited-btn"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                        <polyline points="9 22 9 12 15 12 15 22" />
                                    </svg>
                                    来店済み
                                </button>
                                <button
                                    className={`status-btn cancelled ${currentStatus === 'キャンセル' ? 'current' : ''}`}
                                    onClick={() => setCurrentStatus('キャンセル')}
                                    id="status-cancel-btn"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                    キャンセル
                                </button>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h2 className="detail-section-title">管理メモ</h2>
                            <textarea
                                className="form-input"
                                placeholder="内部メモを入力..."
                                value={adminMemo}
                                onChange={(e) => setAdminMemo(e.target.value)}
                                rows={4}
                                id="admin-memo"
                            />
                            <button className="btn btn-secondary btn-sm" style={{ marginTop: 'var(--space-3)', width: '100%' }} id="save-memo-btn">
                                メモを保存
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
