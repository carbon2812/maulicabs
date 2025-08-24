export default {
  en: {
    // Navigation
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      fleet: "Fleet",
      packages: "Packages",
      contact: "Contact",
      gallery: "Gallery",
      blog: "Blog",
      login: "Login",
      signup: "Sign Up",
      logout: "Logout",
      dashboard: "Dashboard",
      profile: "Profile",
      bookings: "Bookings",
      settings: "Settings"
    },

    // Home Page
    home: {
      headline: "MauliCab — Pune ✦ Mumbai",
      subheadline: "Futuristic, punctual & safe rides between Pune and Mumbai.",
      bookNow: "Book Now",
      aiChat: "AI Route Assistant",
      welcomeTitle: "Welcome to MauliCab",
      welcomeSubtitle: "Your trusted travel partner for exploring India",
      customerLogin: "Customer Login",
      driverPortal: "Driver Portal",
      adminPortal: "Admin Portal",
      customerDesc: "Book your rides and manage bookings",
      driverDesc: "Access your driver dashboard",
      adminDesc: "Manage fleet and operations",
      features: {
        tracking: "Real-time Tracking",
        support: "24/7 Support",
        safety: "Safe Rides",
        easyBooking: "Easy Booking"
      },
      featureDescs: {
        tracking: "Track your ride in real-time",
        support: "Round the clock assistance",
        safety: "Verified drivers and vehicles",
        easyBooking: "Book in just a few clicks"
      }
    },

    // About Page
    about: {
      title: "About Mauli Cabs",
      subtitle: "Connecting Pune and Mumbai withNow, I will update the HomePage, AboutPage, and ServicesPage to utilize the new translation utility and the expanded translations. 

### Update Steps:
1. **HomePage.jsx**: Replace static text with translation utility calls.
2. **AboutPage.jsx**: Replace static text with translation utility calls.
3. **ServicesPage.jsx**: Replace static text with translation utility calls.

Let's start with the AboutPage.

<edit_file>
<path>src/pages/AboutPage.jsx</path>
<content>
import React from 'react';
import { t } from '../utils/translationUtils';

function AboutPage({ lang }) {
  return (
    <main className="min-h-screen p-8 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Hero Section */}
        <section className="text-center py-20">
          <h1 className="text-5xl md:text-6xl font-orbitron mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600">
            {t('about.title', lang)}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('about.subtitle', lang)}
          </p>
        </section>

        {/* Company Story */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-orbitron mb-4 text-orange-400">{t('about.ourStory', lang)}</h2>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {t('about.storyText1', lang)}
              </p>
              <p className="text-gray-300 leading-relaxed">
                {t('about.storyText2', lang)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-2xl p-8 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">5000+</div>
                <div className="text-gray-300">{t('about.happyCustomers', lang)}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-orbitron mb-8 text-center text-orange-400">{t('about.ourServices', lang)}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <div className="text-3xl mb-4">🚗</div>
              <h3 className="text-xl font-semibold mb-3 text-orange-400">{t('about.services.puneMumbai', lang)}</h3>
              <p className="text-gray-300 text-sm">
                {t('about.serviceDescs.puneMumbai', lang)}
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <div className="text-3xl mb-4">✈️</div>
              <h3 className="text-xl font-semibold mb-3 text-orange-400">{t('about.services.airport', lang)}</h3>
              <p className="text-gray-300 text-sm">
                {t('about.serviceDescs.airport', lang)}
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <div className="text-3xl mb-4">🏢</div>
              <h3 className="text-xl font-semibold mb-3 text-orange-400">{t('about.services.corporate', lang)}</h3>
              <p className="text-gray-300 text-sm">
                {t('about.serviceDescs.corporate', lang)}
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-orbitron mb-8 text-center text-orange-400">{t('about.whyChooseUs', lang)}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="font-semibold mb-2">{t('about.features.safety', lang)}</h3>
              <p className="text-sm text-gray-400">{t('about.featureDescs.safety', lang)}</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="font-semibold mb-2">{t('about.features.punctual', lang)}</h3>
              <p className="text-sm text-gray-400">{t('about.featureDescs.punctual', lang)}</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-semibold mb-2">{t('about.features.pricing', lang)}</h3>
              <p className="text-sm text-gray-400">{t('about.featureDescs.pricing', lang)}</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-semibold mb-2">{t('about.features.booking', lang)}</h3>
              <p className="text-sm text-gray-400">{t('about.featureDescs.booking', lang)}</p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="mb-16">
          <div className="bg-slate-800/30 rounded-2xl p-8">
            <h2 className="text-3xl font-orbitron mb-6 text-center text-orange-400">{t('about.contact', lang)}</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-400">{t('about.contactDetails', lang)}</h3>
                <div className="space-y-3 text-gray-300">
                  <p>📞 <strong>{t('about.phone', lang)}:</strong> +91 98223 12345</p>
                  <p>📧 <strong>{t('about.email', lang)}:</strong> info@maulicabs.com</p>
                  <p>📍 <strong>{t('about.address', lang)}:</strong> S. No. 123, Near Pune Station, Pune - 411001</p>
                  <p>🌐 <strong>{t('about.website', lang)}:</strong> www.maulicabs.com</p>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-400">{t('about.operatingHours', lang)}</h3>
                <div className="space-y-2 text-gray-300">
                  <p><strong>{t('about.hours', lang)}</strong></p>
                  <p>{t('about.officeHours', lang)}</p>
                  <p>{t('about.supportHours', lang)}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="text-center mb-16">
          <h2 className="text-3xl font-orbitron mb-6 text-orange-400">{t('about.mission', lang)}</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('about.missionText', lang)}
          </p>
        </section>

      </div>
    </main>
  );
}

export default AboutPage;
