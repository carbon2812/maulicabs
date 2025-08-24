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
                <div className="text-gray-300">Happy Customers</div>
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
              <h3 className="text-xl font-semibold mb-3 text-orange-400">Pune-Mumbai Route</h3>
              <p className="text-gray-300 text-sm">
                Dedicated service for the Pune-Mumbai corridor with experienced drivers who know every route
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <div className="text-3xl mb-4">✈️</div>
              <h3 className="text-xl font-semibold mb-3 text-orange-400">Airport Transfers</h3>
              <p className="text-gray-300 text-sm">
                Timely pickups and drop-offs to Pune and Mumbai airports with flight tracking
              </p>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <div className="text-3xl mb-4">🏢</div>
              <h3 className="text-xl font-semibold mb-3 text-orange-400">Corporate Travel</h3>
              <p className="text-gray-300 text-sm">
                Professional transportation solutions for business travelers with priority booking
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
              <h3 className="font-semibold mb-2">Safety First</h3>
              <p className="text-sm text-gray-400">Background verified drivers & GPS tracking</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="font-semibold mb-2">Punctual Service</h3>
              <p className="text-sm text-gray-400">On-time pickups guaranteed</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-semibold mb-2">Transparent Pricing</h3>
              <p className="text-sm text-gray-400">No hidden charges or surge pricing</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-semibold mb-2">Easy Booking</h3>
              <p className="text-sm text-gray-400">24/7 online booking & support</p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="mb-16">
          <div className="bg-slate-800/30 rounded-2xl p-8">
            <h2 className="text-3xl font-orbitron mb-6 text-center text-orange-400">{t('about.contact', lang)}</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-400">Contact Details</h3>
                <div className="space-y-3 text-gray-300">
                  <p>📞 <strong>Phone:</strong> +91 98223 12345</p>
                  <p>📧 <strong>Email:</strong> info@maulicabs.com</p>
                  <p>📍 <strong>Address:</strong> S. No. 123, Near Pune Station, Pune - 411001</p>
                  <p>🌐 <strong>Website:</strong> www.maulicabs.com</p>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-400">Operating Hours</h3>
                <div className="space-y-2 text-gray-300">
                  <p><strong>24/7 Service Available</strong></p>
                  <p>Booking Office: 6:00 AM - 11:00 PM</p>
                  <p>Customer Support: 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="text-center mb-16">
          <h2 className="text-3xl font-orbitron mb-6 text-orange-400">Our Mission</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            To provide safe, reliable, and affordable transportation services that connect communities 
            and enhance the travel experience between Pune and Mumbai.
          </p>
        </section>

      </div>
    </main>
  );
}

export default AboutPage;
