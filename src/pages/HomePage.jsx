import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaClock, FaShieldAlt, FaPhone, FaMapMarkerAlt, FaRoute, FaStar, FaTaxi, FaPlaneArrival } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';

// Simplified, premium-looking Home Page focused on cab services
const HomePage = ({ onOpenChat }) => {
  const [expanded, setExpanded] = useState(false);
  const services = [
    {
      icon: <FaTaxi className="text-3xl" />, title: 'Local Rides', desc: 'Point-to-point and hourly packages within city', to: '/booking'
    },
    {
      icon: <FaRoute className="text-3xl" />, title: 'Outstation', desc: 'One-way and round-trip intercity rides', to: '/booking'
    },
    {
      icon: <FaPlaneArrival className="text-3xl" />, title: 'Airport Transfers', desc: 'On-time pickups and drops to all terminals', to: '/booking'
    },
  ];

  const reasons = [
    { icon: <FaClock />, title: 'On-Time, Every Time', desc: 'Reliable ETAs and live tracking' },
    { icon: <FaShieldAlt />, title: 'Safe & Verified', desc: 'Background-checked drivers, sanitized cars' },
    { icon: <FaStar />, title: 'Top Rated Service', desc: '4.8+ average customer rating' },
    { icon: <FaCar />, title: 'Clean, Comfortable Cars', desc: 'Hatchback, Sedan, SUV options' },
  ];

  const testimonials = [
    { name: 'Akash P', text: 'Clean car, polite driver and reached on time. Smooth experience.', rating: 5 },
    { name: 'Neha S', text: 'Booked an early morning airport ride. Driver arrived 10 minutes early!', rating: 5 },
    { name: 'Rohit K', text: 'Transparent pricing and quick support. Highly recommended.', rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-black to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <ParticleBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/40 to-black/70" />
      </div>

      {/* Hero */}
      <section className="relative px-4 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              className="text-4xl md:text-6xl font-light text-white tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Reliable Cabs, Premium Experience
            </motion.h1>
            <motion.p
              className="text-white/70 mt-4 text-lg md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Simple, safe and comfortable rides for every day travel — local, outstation and airport.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/booking" className="btn-primary flex items-center justify-center gap-2">
                <FaCar /> Book a Cab
              </Link>
              <button onClick={onOpenChat} className="btn-secondary flex items-center justify-center gap-2">
                <FaPhone /> Call/Chat
              </button>
            </motion.div>

            <div className="mt-6 flex items-center gap-6 text-white/60 text-sm">
              <div className="flex items-center gap-2"><FaClock /> 24x7 Support</div>
              <div className="flex items-center gap-2"><FaMapMarkerAlt /> Citywide Coverage</div>
              <div className="flex items-center gap-2"><FaShieldAlt /> Insured Rides</div>
            </div>
          </div>

          <motion.div
            className="relative rounded-2xl border border-white/10 p-6 bg-white/5 backdrop-blur-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="text-white/80">Quick Booking</div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="input-field" placeholder="Pickup Location">Pickup Location</div>
              <div className="input-field" placeholder="Drop Location">Drop Location</div>
              <div className="input-field">Date & Time</div>
              <div className="input-field">Hatchback / Sedan / SUV</div>
            </div>
            <Link to="/booking" className="btn-primary mt-4 w-full flex items-center justify-center gap-2">
              Continue to Booking <FaRoute />
            </Link>
            <div className="absolute -inset-0.5 rounded-2xl pointer-events-none bg-gradient-to-tr from-orange-500/10 via-transparent to-purple-500/10" />
          </motion.div>
        </div>
      </section>

      {/* App Download */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <motion.div className="order-2 md:order-1" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-light text-white">Book Faster on the App</h2>
            <p className="text-white/70 mt-2">Save frequent routes, track rides live, and get one-tap support.</p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="btn-primary">Get on Play Store</a>
              <a href="#" className="btn-secondary">Get on App Store</a>
            </div>
          </motion.div>
          <motion.div className="order-1 md:order-2" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <img alt="app preview" className="w-full rounded-2xl border border-white/10" src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1400&auto=format&fit=crop" />
          </motion.div>
        </div>
      </section>

      {/* Driver Onboarding */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden border border-white/10">
          <div className="grid md:grid-cols-2">
            <div className="relative">
              <img alt="driver onboarding" className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1400&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="p-6 md:p-10 bg-white/5 backdrop-blur">
              <h3 className="text-white text-2xl font-light">Drive with MauliCabs</h3>
              <p className="text-white/70 mt-2">Flexible hours, great earnings, and 24x7 support. Join a trusted platform.</p>
              <ul className="text-white/70 mt-4 space-y-2 list-disc list-inside">
                <li>Weekly payouts</li>
                <li>In-app navigation and trip assistance</li>
                <li>Priority support line for partners</li>
              </ul>
              <a href="#" className="btn-primary mt-6 inline-block">Apply Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Snapshot (indicative) */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Indicative Fares</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Hatchback', base: '₹10/km', img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop' },
              { title: 'Sedan', base: '₹12/km', img: 'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1200&auto=format&fit=crop' },
              { title: 'SUV', base: '₹15/km', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1200&auto=format&fit=crop' },
            ].map((p, i) => (
              <motion.div key={i} className="card p-0 overflow-hidden" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <img alt={p.title} className="h-40 w-full object-cover" src={p.img} />
                <div className="p-6">
                  <div className="text-white text-lg">{p.title}</div>
                  <div className="text-white/60 text-sm">Base fare • {p.base}</div>
                  <Link to="/booking" className="text-orange-400 text-sm inline-flex items-center gap-2 mt-3">Check availability <span><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 5l7 7-7 7M5 12h14"/></svg></span></Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Moments on the Move</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1542326237-94b1c5a538d8?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1465447142348-e9952c393450?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1519584101322-1b554a7e66f1?q=80&w=1200&auto=format&fit=crop',
            ].map((src, i) => (
              <motion.div key={i} className="relative overflow-hidden rounded-xl border border-white/10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                <img alt="gallery" src={src} className="h-32 md:h-48 w-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended City Guides */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">City Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div key={i} className="card p-0 overflow-hidden" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                <img alt="city" className="h-36 w-full object-cover" src={`https://source.unsplash.com/random/1200x800?city,${i}`} />
                <div className="p-5">
                  <div className="text-white">Explore the City #{i + 1}</div>
                  <div className="text-white/60 text-sm">Top attractions, food spots, and day trips.</div>
                  <Link to="/booking" className="text-orange-400 text-sm inline-flex items-center gap-2 mt-3">Plan a ride <span><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 5l7 7-7 7M5 12h14"/></svg></span></Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Route Explorer */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Route Explorer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div key={i} className="card p-5 flex items-center justify-between" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.02 }}>
                <div>
                  <div className="text-white">Popular Route #{i + 1}</div>
                  <div className="text-white/60 text-sm">From City Center to Destination {i + 1}</div>
                </div>
                <Link to="/booking" className="btn-secondary">Book</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Press */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Awards & Press</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { t: 'City Mobility Awards', d: 'Best City Cab Service 2024', img: 'https://images.unsplash.com/photo-1563986768817-257bf91c5753?q=80&w=1200&auto=format&fit=crop' },
              { t: 'Tech Daily', d: 'Top 10 Mobility Startups', img: 'https://images.unsplash.com/photo-1545231027-637d2f6210f4?q=80&w=1200&auto=format&fit=crop' },
              { t: 'Travel Times', d: 'Trusted by City Travellers', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop' },
            ].map((a, i) => (
              <motion.div key={i} className="card p-0 overflow-hidden" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <img alt={a.t} className="h-40 w-full object-cover" src={a.img} />
                <div className="p-6">
                  <div className="text-white">{a.t}</div>
                  <div className="text-white/60 text-sm">{a.d}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">From Our Community</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div key={i} className="card p-0 overflow-hidden" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                <img alt="social" className="h-44 w-full object-cover" src={`https://source.unsplash.com/random/1200x900?travel,city,${i}`} />
                <div className="p-5">
                  <div className="text-white/80 text-sm">“Smooth ride and on-time pickup!”</div>
                  <div className="text-white/50 text-xs mt-1">@user{i + 1}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-light text-white">Get Travel Tips & Offers</h2>
            <p className="text-white/70 mt-2">Subscribe to our newsletter. No spam, unsubscribe anytime.</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
              <input className="input-field" placeholder="Enter your email" />
              <button className="btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-light text-white">We’re here to help</h2>
            <p className="text-white/70 mt-2">Questions about routes, pricing, or bookings? Contact our 24x7 support.</p>
            <div className="flex gap-3 mt-5">
              <button onClick={onOpenChat} className="btn-secondary">Chat with us</button>
              <Link to="/booking" className="btn-primary">Book a Cab</Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <img alt="support" className="w-full rounded-2xl border border-white/10" src="https://images.unsplash.com/photo-1525186402429-b4ff38bedbec?q=80&w=1400&auto=format&fit=crop" />
          </motion.div>
        </div>
      </section>

      {/* Coverage & Cities */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-6">Service Coverage</h2>
          <p className="text-white/70 text-center mb-6">We operate across key areas with reliable pickup and drop.</p>
          <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
            {[ 'City Center', 'Airport', 'Old Town', 'IT Park', 'East Zone', 'West Zone', 'South Zone', 'North Zone' ].map((city, i) => (
              <motion.span
                key={city}
                className="shrink-0 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
              >{city}</motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Trust stats */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { k: '5000+', v: 'Rides Completed' },
              { k: '4.8/5', v: 'Avg. Rating' },
              { k: '150+', v: 'Verified Drivers' },
              { k: '24x7', v: 'Support' },
            ].map((st, i) => (
              <motion.div key={i} className="card text-center py-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="text-2xl md:text-3xl text-white font-light">{st.k}</div>
                <div className="text-white/60 text-sm mt-1">{st.v}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety protocols */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Safety & Cleanliness</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Verified Drivers', desc: 'Background checks and ID verification' },
              { title: 'Sanitized Cars', desc: 'Regular cleaning and hygiene checks' },
              { title: 'Live Tracking', desc: 'Share trip and track in real time' },
            ].map((s, i) => (
              <motion.div key={i} className="card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="text-white text-lg">{s.title}</div>
                <div className="text-white/60 text-sm mt-1">{s.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">FAQs</h2>
          <div className="space-y-3">
            {[
              { q: 'How do I book a cab?', a: 'Click Book Now, choose your ride type, date/time, and confirm. You’ll get instant confirmation.' },
              { q: 'Do you offer outstation one-way rides?', a: 'Yes, we support one-way and round-trip outstation rides with transparent pricing.' },
              { q: 'Can I reschedule?', a: 'Yes. Contact support or use your booking link to request rescheduling before pickup time.' },
            ].map((f, i) => (
              <motion.details key={i} className="group rounded-xl border border-white/10 bg-white/5 p-4" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <summary className="cursor-pointer list-none flex items-center justify-between text-white">
                  <span>{f.q}</span>
                  <span className="text-white/40 group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <p className="text-white/70 mt-2 text-sm">{f.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Guides / Blog */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Travel Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { t: 'Airport Pickup Tips', d: 'Best practices for hassle-free airport pickups.' },
              { t: 'Weekend Getaways', d: 'Popular outstation destinations near your city.' },
              { t: 'Late Night Rides', d: 'Safety checklist for night travel.' },
            ].map((b, i) => (
              <motion.div key={i} className="card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="h-28 rounded-lg border border-white/10 bg-gradient-to-br from-orange-500/10 to-purple-500/10" />
                <div className="text-white mt-3">{b.t}</div>
                <div className="text-white/60 text-sm">{b.d}</div>
                <Link to="/booking" className="text-orange-400 text-sm inline-flex items-center gap-2 mt-3">Read more <span><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 5l7 7-7 7M5 12h14"/></svg></span></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-6">Our Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div key={i} className="h-14 rounded-lg border border-white/10 bg-white/5" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={i} className="card hover:border-orange-500/70" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="flex items-start gap-4">
                  <div className="text-orange-400">{s.icon}</div>
                  <div>
                    <h3 className="text-white text-lg">{s.title}</h3>
                    <p className="text-white/70 text-sm mt-1">{s.desc}</p>
                    <Link to={s.to} className="text-orange-400 text-sm inline-flex items-center gap-2 mt-3">Book now <span><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 5l7 7-7 7M5 12h14"/></svg></span></Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Why Ride with MauliCabs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {reasons.map((r, i) => (
              <motion.div key={i} className="card text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="text-3xl text-orange-400 mx-auto mb-3">{r.icon}</div>
                <div className="text-white">{r.title}</div>
                <div className="text-white/60 text-sm mt-1">{r.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">What Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} className="card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="flex items-start gap-3">
                  <div className="text-amber-400 mt-1 flex">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <FaStar key={idx} className="text-sm" />
                    ))}
                  </div>
                </div>
                <p className="text-white/80 mt-3">“{t.text}”</p>
                <div className="text-white/60 text-sm mt-3">— {t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Simplify toggle */}
      <section className="relative px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-center justify-between">
            <p className="text-white/70 text-sm">This page has many rich sections. Toggle to {expanded ? 'hide' : 'show'} more.</p>
            <button onClick={() => setExpanded(v => !v)} className="btn-secondary">
              {expanded ? 'Show less sections' : 'Show more sections'}
            </button>
          </div>
        </div>
      </section>

      {expanded && (<>

      {/* Contact bar + quick nav */}
      <section className="relative px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="text-white/80 text-sm flex flex-wrap gap-4">
            <a href="tel:+917972733209" className="hover:text-white">+91 7972733209</a>
            <a href="tel:+919763272775" className="hover:text-white">+91 9763272775</a>
            <a href="mailto:booking@maulicabs.com" className="hover:text-white">booking@maulicabs.com</a>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="navigation" aria-label="Quick navigation">
            {['Home','About Us','Our Fleet','Services','Packages','Holidays','Pune ⇌ Mumbai Cab','Booking','Gallery','Contact Us'].map((item, i)=>(
              <span key={i} className="shrink-0 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs">{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Top Routes / Ride with Comfort */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-light text-white">Top Routes</h2>
            <p className="text-white/60 mt-1">Ride with Comfort • Trusted Travel by Mauli Cabs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              { t: 'Mumbai to Pune', d: 'Daily Cab Service • Airport Pickup & Drop' },
              { t: 'Pune to Mumbai', d: 'One-Way and Round Trip • 24x7' },
              { t: 'Pune to Lonavala', d: 'Weekend Rides • Scenic Drives' },
            ].map((r, i)=>(
              <motion.div key={i} className="card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="text-white text-lg">{r.t}</div>
                <div className="text-white/60 text-sm mt-1">{r.d}</div>
                <Link to="/booking" className="text-orange-400 text-sm inline-flex items-center gap-2 mt-3">Book now <span><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 5l7 7-7 7M5 12h14"/></svg></span></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Popular Destinations</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { n:'Lonavala', img:'https://images.unsplash.com/photo-1578926375605-eaf7559b1459?q=80&w=1200&auto=format&fit=crop' },
              { n:'Lavasa', img:'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop' },
              { n:'Mahabaleshwar', img:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop' },
              { n:'Mumbai', img:'https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?q=80&w=1200&auto=format&fit=crop' },
              { n:'Shirdi', img:'https://images.unsplash.com/photo-1520974692978-c66ef9a4b5a4?q=80&w=1200&auto=format&fit=crop' },
            ].map((d, i)=>(
              <motion.div key={i} className="relative overflow-hidden rounded-xl border border-white/10" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                <img alt={d.n} src={d.img} loading="lazy" className="h-40 w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-2 text-white font-light">{d.n}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-white text-2xl font-light">Local & Outstation Rides</h3>
          <p className="text-white/70 mt-2">Mauli Cab provides prompt and comfortable travel for city rides and intercity trips. Our fleet is available 24/7 to make your journey smooth and reliable.</p>
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/80">1200+ rides completed successfully</div>
        </div>
      </section>

      {/* What We Provide */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">What We Provide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { t:'Airport Pickup & Drop', d:'On-time transport to and from the airport.' },
              { t:'Outstation Travel', d:'Safe and reliable intercity rides.' },
              { t:'Corporate Travel', d:'Comfortable travel for your business needs.' },
            ].map((s, i)=>(
              <motion.div key={i} className="card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="mb-3">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 text-orange-400" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 5a1 1 0 10-2 0v5a1 1 0 00.553.894l4 2a1 1 0 10.894-1.788L13 11.618V7z"/>
                  </svg>
                </div>
                <div className="text-white text-lg">{s.t}</div>
                <div className="text-white/60 text-sm mt-1">{s.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Car Rentals */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Explore Our Fleet</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n:'Swift Dzire', seats:'4 Seats', bags:'2 Bags', ac:'A/C Available', price:'₹12/km', img:'https://images.unsplash.com/photo-1544829728-e5cb09f61de7?q=80&w=1200&auto=format&fit=crop' },
              { n:'Ertiga', seats:'6-7 Seats', bags:'4 Bags', ac:'A/C Available', price:'₹15/km', img:'https://images.unsplash.com/photo-1616789914316-3e7f24be78b8?q=80&w=1200&auto=format&fit=crop' },
              { n:'Tempo Traveller', seats:'12-17 Seats', bags:'6+ Bags', ac:'A/C Available', price:'₹25/km', img:'https://images.unsplash.com/photo-1606228281437-3c85803ac383?q=80&w=1200&auto=format&fit=crop' },
            ].map((c, i)=>(
              <motion.div key={i} className="card p-0 overflow-hidden" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <img alt={c.n} src={c.img} loading="lazy" className="h-40 w-full object-cover" />
                <div className="p-6">
                  <div className="text-white text-lg">{c.n}</div>
                  <div className="text-white/60 text-sm">{c.seats} • {c.bags} • {c.ac}</div>
                  <div className="text-white/80 text-sm mt-1">Starting at {c.price}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Smart banner */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-7xl mx-auto rounded-2xl border border-white/10 p-6 md:p-10 bg-white/5">
          <h3 className="text-white text-2xl font-light">Reliable Rides, Every Time</h3>
          <p className="text-white/70 mt-1">Travel Smart with Mauli Cabs</p>
          <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2 text-white/80 text-sm">
            <li>✅ On-time pickup & drop</li>
            <li>✅ Clean and well-maintained vehicles</li>
            <li>✅ Easy booking & flexible payment options</li>
            <li>✅ City, Airport & Outstation travel</li>
          </ul>
          <Link to="/services" className="btn-primary mt-6 inline-block">Explore Our Services</Link>
        </div>
      </section>

      {/* Popular Routes with prices */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Top Routes We Serve</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { t:'Pune to Shirdi', p:'Starting from ₹3499' },
              { t:'Pune to Mahabaleshwar', p:'Starting from ₹2799' },
              { t:'Pune to Goa', p:'Starting from ₹6999' },
              { t:'Pune to Mumbai Airport', p:'Starting from ₹1999' },
            ].map((r, i)=>(
              <motion.div key={i} className="card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="text-white">{r.t}</div>
                <div className="text-white/60 text-sm">{r.p}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location + contact */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-6">Location</h2>
          <div className="card p-6">
            <div className="text-white/80 text-sm">Mauli Cabs</div>
            <div className="text-white mt-1">Pune Alandi Road, Wadmukkhwadi Charholi Bk, Alandi Devachi, Khed, Pune 412105</div>
            <div className="text-white/80 text-sm mt-3">Contact Us</div>
            <div className="text-white mt-1 flex flex-wrap gap-4">
              <a href="mailto:booking@maulicabs.com" className="hover:text-orange-400">booking@maulicabs.com</a>
              <a href="tel:+917972733209" className="hover:text-orange-400">+91 7972733209</a>
              <a href="tel:+919763272775" className="hover:text-orange-400">+91 9763272775</a>
            </div>
            <Link to="/booking" className="btn-primary mt-4 inline-block">Booking Now</Link>
          </div>
        </div>
      </section>

      {/* Services cloud (long list) */}
      <section className="relative px-4 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white text-center mb-10">Services</h2>
          <div className="flex flex-wrap gap-2">
            {[
              'Pune To Outstation Cab','Pune To Tuljapur Cab','Pune Cabs Service','Pune to Mumbai One Way Cab','Pune Mumbai Car Hire','Pune to Mumbai Taxi Fare','Mumbai Airport Car Rental','Pune Mumbai Daily Cab Service','One Way Taxi Mumbai to Pune','Innova Crysta on Rent in Pune','Ertiga Cab Booking in Pune','Kia Carens On Rent in Pune','Pune To Mumbai Car Rental','Pune To Shirdi Cab Booking','Pune to Mumbai Ertiga Cab','Mumbai Airport to Pune Cab','Pune Taxi Hire','Pune Online Cab Booking','Best Cab Service in Pune','Pune Local Cab Service','Viman Nagar Pune Taxi','Mumbai Airport to Wakad Cab','Mumbai Airport to Swargate Cab','Pune To Mumbai Airport Taxi','Cab Service in Pune','Pune to Goa Cabs','Pune to Mumbai Airport Cab',
              'Pune To Lonavala - Khandala Cab','Pune To Adlabs Imagica Cab Booking','Best Cab Service For Matheran','Pune To Ganpatipule Cab Booking','Pune To Pandharpur Cab Booking','Pune To Jyotirlinga Tour Package','Pune To Ashtavinayak Darshan Cab','Best Cab From Pune To Murud Janjira','Pune To Alibaug Affordable Cab','Pune To Ajanta Ellora Cab','Pune To Sade Teen Shakti Peeth Cab','Pune To Bhimashankar Round Trip','Pune To Nashik And Igatpuri Cab','Pune To Kolhapur Cab Booking','Pune To Tarkarli - Malvan Cab','Pune to Mahabaleshwar Cabs','Shirdi Darshan Package','Mumbai Airport to Viman Nagar Cab','Mumbai Airport to Nigdi Cab','Mumbai Airport to Chakan Cab','Mumbai Airport to Baner Cab','Mumbai Airport to Hinjewadi Cab','Mumbai Airport to Bhosari Cab','Mumbai Airport to Alandi Cab','Mumbai Airport to Dighi Cab','Mumbai Airport to Pimpri Cab',
              'Mumbai Airport to Vishrantwadi Cab','Pune to Shirdi Innova Crysta Cab','Pune to Lavasa City Cabs','Pune to Bhimashankar Cab','Pune to Indore Cabs','Pune to Konkan Darshan Cabs','Pune Cab Fare','Pune Outstation Cabs','Pune to Panchgani Cab Fare','Pune to Mumbai International Airport Cab','Ashtavinayak Darshan Cab','Mumbai to Pune Cabs','Pune Airport Cabs','Pune to Kolhapur Cab','Tempo Traveller On Rent in Pune','Urbania On Rent in Pune','Pune to Mumbai Online Cab Booking','Pimpri Chinchwad to Mumbai Cab','Baner to Mumbai Cabs','Hinjewadi to Mumbai Cab','Pimple Saudagar to Mumbai Cab Service','Mumbai Airport to Dhanori Cab','Mumbai Airport to Kharadi Cab','Mumbai Airport to Chandannagar Cab','Mumbai Airport to Wagholi Cab','Mumbai Airport to Wadgaon Sheri Cab','Mumbai Airport to Kalyani Nagar Cab','Mumbai Airport to Aundh Cab','Mumbai Airport to Nashik Fata Cab','Mumbai Airport to Vallabh Nagar Cab','Mumbai Airport to Pashan Cab',
              'Mumbai to Pune One Way Cab','Andheri to Pune Cab','Bandra to Pune Cab','Mumbai Central to Pune Cab','Borivali to Pune Cab','Mumbai to Pimpri Chinchwad Cab','Navi Mumbai to Pune Cab','Mumbai Airport to Pune City Cab','Mumbai to Pune Daily Cab','Mumbai to Pune Online Cab','Mumbai Pune Cab Booking','Mumbai to Pune Innova Crysta Cab','Mumbai Airport to Pune Ertiga on Rent','Swift Dzire On Rent in Pune','Sedan Cabs Booking in Pune','Force Urbania On Rent in Pune','Pune to Outstation Tempo Traveller','Pune to Mahabaleshwar Tempo Traveller','Pune to Alibaug Tempo Traveller','Pune to Bhimashankar Tempo Traveller','Pune to 5 Jyotirlinga Darshan Cab','Fortuner On rent in pune','Cab Service In Chakan','Mumbai Airport to Bavdhan Cab','Mumbai Airport to Ravet Cab','Mumbai Airport to Old Sangvi Cab','Mumbai Airport to New Sangvi Cab','Mumbai Airport to Shivaji Nagar Cab','Mumbai Airport to Katraj Cab','Mumbai Airport to Lohegaon Cab','Mumbai Airport to Chinchwad Cab','Mumbai Airport to Kothrud Cab'
            ].map((s, i)=>(
              <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs">{s}</span>
            ))}
          </div>
        </div>
      </section>

      </>)}

      {/* Decorative Divider */}
      <div className="relative">
        <svg viewBox="0 0 1440 100" className="w-full h-12" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,106.7C1248,107,1344,85,1392,74.7L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="url(#grad)" fillOpacity="0.25"/>
          <defs>
            <linearGradient id="grad" x1="0" x2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* CTA strip */}
      <section className="relative px-4 py-14">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl border border-white/10 p-6 md:p-10 bg-gradient-to-r from-orange-500/10 to-purple-500/10 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-2xl font-light">Ready to ride?</h3>
              <p className="text-white/70 mt-1">Book your cab in a few clicks. No memberships. No hidden fees.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <Link to="/booking" className="btn-primary w-full md:w-auto">Book Now</Link>
              <button onClick={onOpenChat} className="btn-secondary w-full md:w-auto">Talk to us</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (moved to the end) */}
      <footer className="relative px-4 py-12 md:py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-white text-lg">Mauli Cabs</div>
              <p className="text-white/70 mt-2">Your trusted travel partner for Local & Outstation, Airport Transfers, and Corporate Travel.</p>
              <div className="mt-4 space-y-1 text-white/80 text-sm">
                <div><a href="tel:+917972733209" className="hover:text-white">+91 7972733209</a></div>
                <div><a href="tel:+919763272775" className="hover:text-white">+91 9763272775</a></div>
                <div><a href="mailto:booking@maulicabs.com" className="hover:text-white">booking@maulicabs.com</a></div>
              </div>
            </div>
            <div>
              <div className="text-white">Quick Links</div>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {['Home','About Us','Our Fleet','Services','Packages','Holidays','Booking','Gallery','Contact Us'].map((l, i)=>(
                  <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70">{l}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-white">Address</div>
              <div className="text-white/70 mt-2">Pune Alandi Road, Wadmukkhwadi Charholi Bk, Alandi Devachi, Khed, Pune 412105</div>
              <div className="mt-4 text-white/50 text-xs">All Rights Reserved © Mauli Cabs 2025 • Developed By Dexter Intelligence • Hosted By Urva Hosting</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
