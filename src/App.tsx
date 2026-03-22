import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import MenuSelect from './pages/booking/MenuSelect';
import DateSelect from './pages/booking/DateSelect';
import TimeSelect from './pages/booking/TimeSelect';
import CustomerInfo from './pages/booking/CustomerInfo';
import Confirmation from './pages/booking/Confirmation';
import Complete from './pages/booking/Complete';
import ReservationList from './pages/admin/ReservationList';
import ReservationDetail from './pages/admin/ReservationDetail';
import Schedule from './pages/admin/Schedule';

function App() {
    return (
        <BrowserRouter>
            <BookingProvider>
                <Routes>
                    {/* 予約者向け */}
                    <Route path="/" element={<Navigate to="/booking" replace />} />
                    <Route path="/booking" element={<MenuSelect />} />
                    <Route path="/booking/date" element={<DateSelect />} />
                    <Route path="/booking/time" element={<TimeSelect />} />
                    <Route path="/booking/customer" element={<CustomerInfo />} />
                    <Route path="/booking/confirm" element={<Confirmation />} />
                    <Route path="/booking/complete" element={<Complete />} />

                    {/* 管理画面 */}
                    <Route path="/admin" element={<ReservationList />} />
                    <Route path="/admin/reservation/:id" element={<ReservationDetail />} />
                    <Route path="/admin/schedule" element={<Schedule />} />
                </Routes>
            </BookingProvider>
        </BrowserRouter>
    );
}

export default App;
