import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Public Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Packages from './components/Packages';
import HowItWorks from './components/HowItWorks';
import SocialFeed from './components/SocialFeed';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import TetrisBackground from './components/TetrisBackground';

// Admin Components
import AdminLayout from './admin/AdminLayout';
import LoginPage from './admin/LoginPage';
import ProtectedRoute from './admin/ProtectedRoute';
import DashboardHome from './admin/DashboardHome';
import HeroEditor from './admin/HeroEditor';
import GalleryManager from './admin/GalleryManager';
import PackageEditor from './admin/PackageEditor';
import SocialFeedManager from './admin/SocialFeedManager';

const PublicSite = () => (
  <>
    <div className="grid-overlay"></div>
    <TetrisBackground />
    <Navbar />
    <main>
      <Hero />
      <Gallery />
      <Packages />
      <HowItWorks />
      <SocialFeed />
    </main>
    <Footer />
    <WhatsAppFAB />
  </>
);

function App() {
  return (
    <div className="app-wrapper">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicSite />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* Admin Dashboard Routes (Protected) */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="hero" element={<HeroEditor />} />
          <Route path="gallery" element={<GalleryManager />} />
          <Route path="packages" element={<PackageEditor />} />
          <Route path="feed" element={<SocialFeedManager />} />
        </Route>
      </Routes>

      <style>{`
        .app-wrapper {
          position: relative;
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
}

export default App;
