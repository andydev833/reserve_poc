import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { sampleReservations, getStatusBadgeClass } from '../../data';
import './ReservationList.css';

export default function ReservationList() {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchName, setSearchName] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterMenu, setFilterMenu] = useState('');
    const [filterDate, setFilterDate] = useState('');

    const filtered = sampleReservations.filter(r => {
        if (searchName && !r.customerName.includes(searchName)) return false;
        if (filterStatus && r.status !== filterStatus) return false;
        if (filterMenu && r.menuName !== filterMenu) return false;
        if (filterDate && r.date !== filterDate) return false;
        return true;
    });

    const todayCount = sampleReservations.filter(r => r.date === '2026-03-23').length;
    const weekCount = sampleReservations.filter(r => {
        const d = new Date(r.date);
        const today = new Date('2026-03-22');
        const weekLater = new Date('2026-03-29');
        return d >= today && d <= weekLater;
    }).length;
    const tentativeCount = sampleReservations.filter(r => r.status === '仮予約').length;
    const confirmedCount = sampleReservations.filter(r => r.status === '予約確定').length;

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
                <h1 className="admin-page-title">予約一覧</h1>

                <div className="summary-grid">
                    <div className="summary-card">
                        <div className="label">本日の予約</div>
                        <div className="value">{todayCount}<span className="unit">件</span></div>
                    </div>
                    <div className="summary-card">
                        <div className="label">今週の予約</div>
                        <div className="value">{weekCount}<span className="unit">件</span></div>
                    </div>
                    <div className="summary-card">
                        <div className="label">仮予約</div>
                        <div className="value" style={{ color: 'var(--color-status-tentative)' }}>{tentativeCount}<span className="unit">件</span></div>
                    </div>
                    <div className="summary-card">
                        <div className="label">確定済み</div>
                        <div className="value" style={{ color: 'var(--color-status-confirmed)' }}>{confirmedCount}<span className="unit">件</span></div>
                    </div>
                </div>

                <div className="filter-bar">
                    <div className="form-group">
                        <label className="form-label">日付</label>
                        <input
                            type="date"
                            className="form-input"
                            value={filterDate}
                            onChange={e => setFilterDate(e.target.value)}
                            id="filter-date"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">メニュー</label>
                        <select
                            className="form-input"
                            value={filterMenu}
                            onChange={e => setFilterMenu(e.target.value)}
                            id="filter-menu"
                        >
                            <option value="">すべて</option>
                            <option value="プロフィール撮影">プロフィール撮影</option>
                            <option value="家族写真撮影">家族写真撮影</option>
                            <option value="イベント撮影">イベント撮影</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">ステータス</label>
                        <select
                            className="form-input"
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                            id="filter-status"
                        >
                            <option value="">すべて</option>
                            <option value="仮予約">仮予約</option>
                            <option value="決済待ち">決済待ち</option>
                            <option value="予約確定">予約確定</option>
                            <option value="来店済み">来店済み</option>
                            <option value="キャンセル">キャンセル</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">お客様名</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="名前で検索"
                            value={searchName}
                            onChange={e => setSearchName(e.target.value)}
                            id="filter-name"
                        />
                    </div>
                </div>

                <div className="table-container">
                    <table className="data-table" id="reservation-table">
                        <thead>
                            <tr>
                                <th>予約ID</th>
                                <th>予約日</th>
                                <th>時間</th>
                                <th>お客様名</th>
                                <th>メニュー</th>
                                <th>金額</th>
                                <th>ステータス</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(r => (
                                <tr key={r.id}>
                                    <td className="td-id">{r.id}</td>
                                    <td>{r.date}</td>
                                    <td>{r.time}</td>
                                    <td className="td-name">{r.customerName}</td>
                                    <td>{r.menuName}</td>
                                    <td className="td-price">{r.price}</td>
                                    <td>
                                        <span className={`badge ${getStatusBadgeClass(r.status)}`}>{r.status}</span>
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-secondary"
                                            onClick={() => navigate(`/admin/reservation/${r.id}`)}
                                            id={`detail-btn-${r.id}`}
                                        >
                                            詳細
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="td-empty">該当する予約がありません</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
