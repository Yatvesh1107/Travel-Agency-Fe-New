import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Domestic from './pages/Domestic.jsx'
import International from './pages/International.jsx'
import PackageDetail from './pages/PackageDetail.jsx'
import TransportEnquiry from './pages/TransportEnquiry.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/domestic" element={<Domestic />} />
          <Route path="/domestic/:stateId/:packageId" element={<PackageDetail region="domestic" />} />
          <Route path="/international" element={<International />} />
          <Route path="/international/:countryId/:packageId" element={<PackageDetail region="international" />} />
          <Route path="/transport-enquiry" element={<TransportEnquiry />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}