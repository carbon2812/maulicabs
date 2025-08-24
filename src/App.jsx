import React, { Suspense, lazy, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import RoleBasedNavigation from './components/RoleBasedNavigation';
import { ROLES } from './constants/roles';

// Lazy load page components
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'));
const FleetPage = lazy(() => import('./pages/FleetPage.jsx'));
const PackagesPage = lazy(() => import('./pages/PackagesPage.jsx'));
const HolidayPage = lazy(() => import('./pages/HolidayPage.jsx'));
const NetworkPage = lazy(() => import('./pages/NetworkPage.jsx'));
const BookingPage = lazy(() => import('./pages/BookingPage.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'));
const CustomerDashboard = lazy(() => import('./pages/CustomerDashboard.jsx'));
const HillStationsPage = lazy(() => import('./pages/HillStationsPage.jsx'));
const BeachesPage = lazy(() => import('./pages/BeachesPage.jsx'));
const HistoricalFortsPage = lazy(() => import('./pages/HistoricalFortsPage.jsx'));
const CavesArchaeologicalSitesPage = lazy(() => import('./pages/CavesArchaeologicalSitesPage.jsx'));
const NaturalWondersPage = lazy(() => import('./pages/NaturalWondersPage.jsx'));
const WildlifeSanctuariesPage = lazy(() => import('./pages/WildlifeSanctuariesPage.jsx'));
const PilgrimageReligiousSitesPage = lazy(() => import('./pages/PilgrimageReligiousSitesPage.jsx'));
const AdventureTrekkingPage = lazy(() => import('./pages/AdventureTrekkingPage.jsx'));
const PlanYourVisitPage = lazy(() => import('./pages/PlanYourVisitPage.jsx'));
const LoginPage = lazy(() => import('./pages/Loginpage.jsx'));
const SignUpPage = lazy(() => import('./pages/SignUpPage.jsx'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage.jsx'));

// Protected Route Component
const ProtectedRoute = ({ children, roleRequired }) => {
  const { user } = useAuth();
  if (!user || (roleRequired && user.role !== roleRequired)) {
    return <Navigate to="/login" />;
  }
  return children;
};

// Main App Component
function App() {
  const [currentLang, setCurrentLang] = useState('en');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleOpenChat = () => setIsChatOpen(true);
  const toggleMobileMenu = (open) => setIsMobileMenuOpen(open);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <motion.header 
        className="bg-white shadow-sm p-4 sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <motion.img 
              src="/assets/logo.png" 
              alt="MauliCab Logo" 
              className="h-8 sm:h-10" 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            />
            <span className="font-orbitron text-lg sm:text-xl text-orange-600">MauliCab.in</span>
          </div>

          <RoleBasedNavigation
            currentLang={currentLang}
            setLanguage={setCurrentLang}
            onOpenChat={handleOpenChat}
            isMobileMenuOpen={isMobileMenuOpen}
            toggleMobileMenu={toggleMobileMenu}
          />
        </div>
      </motion.header>

      <motion.main 
        className="flex-grow max-w-7xl mx-auto p-4 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage lang={currentLang} onOpenChat={handleOpenChat} />} />
            <Route path="/about" element={<AboutPage lang={currentLang} />} />
            <Route path="/services" element={<ServicesPage lang={currentLang} />} />
            <Route path="/fleet" element={<FleetPage lang={currentLang} />} />
            <Route path="/packages" element={<PackagesPage lang={currentLang} />} />
            <Route path="/holiday" element={<HolidayPage lang={currentLang} />} />
            <Route path="/hill-stations" element={<HillStationsPage lang={currentLang} />} />
            <Route path="/beaches" element={<BeachesPage lang={currentLang} />} />
            <Route path="/historical-forts" element={<HistoricalFortsPage lang={currentLang} />} />
            <Route path="/caves-archaeological-sites" element={<CavesArchaeologicalSitesPage lang={currentLang} />} />
            <Route path="/pilgrimage-religious-sites" element={<PilgrimageReligiousSitesPage lang={currentLang} />} />
            <Route path="/wildlife-sanctuaries" element={<WildlifeSanctuariesPage lang={currentLang} />} />
            <Route path="/natural-wonders" element={<NaturalWondersPage lang={currentLang} />} />
            <Route path="/adventure-trekking" element={<AdventureTrekkingPage lang={currentLang} />} />
            <Route path="/network" element={<NetworkPage lang={currentLang} />} />
            <Route path="/booking" element={<BookingPage lang={currentLang} />} />
            <Route path="/gallery" element={<GalleryPage lang={currentLang} />} />
            <Route path="/reviews" element={<ReviewsPage lang={currentLang} />} />
            <Route path="/contact" element={<ContactPage lang={currentLang} />} />
            <Route path="/blog" element={<BlogPage lang={currentLang} />} />
            <Route path="/login" element={<LoginPage lang={currentLang} />} />
            <Route path="/SignUp" element={<SignUpPage lang={currentLang} />} />
            <Route path="/admin-login" element={<AdminLoginPage lang={currentLang} />} />
            
            {/* Role-based Dashboard Routes */}
            <Route path="/customer-dashboard" element={
              <ProtectedRoute roleRequired="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin-dashboard" element={
              <ProtectedRoute roleRequired="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route
              path="/plan-your-visit"
              element={<PlanYourVisitPage lang={currentLang} destinationName="Destination" />}
            />
          </Routes>
        </Suspense>
      </motion.main>

      <motion.footer 
        className="bg-gray-800 text-white py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-orbitron text-orange-400 mb-4">MauliCab.in</h3>
              <p className="text-gray-300">Your trusted travel partner for exploring India.</p>
            </div>
            <div>
              <h3 className="text-lg font-orbitron text-orange-400 mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="/" className="text-gray-300 hover:text-orange-400 transition-colors">Home</a></li>
                <li><a href="/about" className="text-gray-300 hover:text-orange-400 transition-colors">About</a></li>
                <li><a href="/services" className="text-gray-300 hover:text-orange-400 transition-colors">Services</a></li>
                <li><a href="/reviews" className="text-gray-300 hover:text-orange-400 transition-colors">Reviews</a></li>
                <li><a href="/contact" className="text-gray-300 hover:text-orange-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-orbitron text-orange-400 mb-4">Contact Us</h3>
              <p className="text-gray-300">Email: info@maulicab.in</p>
              <p className="text-gray-300">Phone: +91 123 456 7890</p>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-400">
            &copy; {new Date().getFullYear()} MauliCab.in. All rights reserved.
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

// Root component
const RootApp = () => {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
};

export default RootApp;
