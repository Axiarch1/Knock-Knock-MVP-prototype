import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import SearchResults from './pages/SearchResults';
import HostProfile from './pages/HostProfile';
import MenuDetail from './pages/MenuDetail';
import Checkout from './pages/Checkout';
import BookingConfirmed from './pages/BookingConfirmed';
import GuestReview from './pages/GuestReview';
import HostReview from './pages/HostReview';
import CancelBooking from './pages/CancelBooking';
import SubmitDispute from './pages/SubmitDispute';
import ModifyBooking from './pages/ModifyBooking';
import HostDashboard from './pages/host/HostDashboard';
import HostBookings from './pages/host/HostBookings';
import HostMessages from './pages/host/HostMessages';
import HostMenus from './pages/host/HostMenus';
import HostCalendar from './pages/host/HostCalendar';
import HostEarnings from './pages/host/HostEarnings';
import HostReviews from './pages/host/HostReviews';
import HostSettings from './pages/host/HostSettings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminApplications from './pages/admin/AdminApplications';
import AdminHosts from './pages/admin/AdminHosts';
import AdminGuests from './pages/admin/AdminGuests';
import AdminBookings from './pages/admin/AdminBookings';
import AdminCancellations from './pages/admin/AdminCancellations';
import AdminDisputes from './pages/admin/AdminDisputes';
import AdminTransactions from './pages/admin/AdminTransactions';
import AdminPayouts from './pages/admin/AdminPayouts';
import AdminReports from './pages/admin/AdminReports';
import AdminReviews from './pages/admin/AdminReviews';
import AdminPhotos from './pages/admin/AdminPhotos';
import AdminSettings from './pages/admin/AdminSettings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Guest Routes */}
        <Route path="/" element={<Homepage />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/host/:hostId" element={<HostProfile />} />
        <Route path="/menu/:menuId" element={<MenuDetail />} />
        <Route path="/checkout/:menuId" element={<Checkout />} />
        <Route path="/booking-confirmed/:bookingId" element={<BookingConfirmed />} />
        <Route path="/review/guest/:bookingId" element={<GuestReview />} />
        <Route path="/review/host/:bookingId" element={<HostReview />} />
        <Route path="/booking/cancel/:bookingId" element={<CancelBooking />} />
        <Route path="/booking/dispute/:bookingId" element={<SubmitDispute />} />
        <Route path="/booking/modify/:bookingId" element={<ModifyBooking />} />
        
        {/* Host Routes */}
        <Route path="/host/dashboard" element={<HostDashboard />} />
        <Route path="/host/bookings" element={<HostBookings />} />
        <Route path="/host/messages" element={<HostMessages />} />
        <Route path="/host/menus" element={<HostMenus />} />
        <Route path="/host/calendar" element={<HostCalendar />} />
        <Route path="/host/earnings" element={<HostEarnings />} />
        <Route path="/host/reviews" element={<HostReviews />} />
        <Route path="/host/settings" element={<HostSettings />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/applications" element={<AdminApplications />} />
        <Route path="/admin/hosts" element={<AdminHosts />} />
        <Route path="/admin/guests" element={<AdminGuests />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route path="/admin/cancellations" element={<AdminCancellations />} />
        <Route path="/admin/disputes" element={<AdminDisputes />} />
        <Route path="/admin/transactions" element={<AdminTransactions />} />
        <Route path="/admin/payouts" element={<AdminPayouts />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/reviews" element={<AdminReviews />} />
        <Route path="/admin/photos" element={<AdminPhotos />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
      </Routes>
    </BrowserRouter>
  );
}