import { Routes, Route, Outlet } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Domestic from './pages/Domestic.jsx'
import International from './pages/International.jsx'
import PackageDetail from './pages/PackageDetail.jsx'
import TransportEnquiry from './pages/TransportEnquiry.jsx'
import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminLayout from './pages/admin/AdminLayout.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminEnquiries from './pages/admin/AdminEnquiries.jsx'
import AdminLeads from './pages/admin/AdminLeads.jsx'

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/domestic" element={<Domestic />} />
        <Route path="/domestic/:stateId/:packageId" element={<PackageDetail region="domestic" />} />
        <Route path="/international" element={<International />} />
        <Route path="/international/:countryId/:packageId" element={<PackageDetail region="international" />} />
        <Route path="/transport-enquiry" element={<TransportEnquiry />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="leads" element={<AdminLeads />} />
      </Route>
    </Routes>
  )
}
