import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, DollarSign, Star, Clock, Car } from 'lucide-react';

const DriverDashboard = () => {
  const { user, getDriverDashboardData } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    bookings: [],
    totalEarnings: 0,
    completedRides: 0,
    totalRides: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (user) {
        try {
          const data = await getDriverDashboardData(user.uid);
          setDashboardData(data);
        } catch (error) {
          console.error('Error fetching dashboard data:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();
  }, [user, getDriverDashboardData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-orange-400 mb-2">
            Welcome, {user?.displayName || user?.email}!
          </h1>
          <p className="text-gray-300">Driver Dashboard - Manage your rides and earnings</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stats Cards */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Total Rides</h3>
                <p className="text-3xl font-bold text-orange-400">{dashboardData.totalRides}</p>
              </div>
              <Car className="text-orange-400" size={32} />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Completed</h3>
                <p className="text-3xl font-bold text-green-400">{dashboardData.completedRides}</p>
              </div>
              <Star className="text-green-400" size={32} />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Earnings</h3>
                <p className="text-3xl font-bold text-blue-400">₹{dashboardData.totalEarnings}</p>
              </div>
              <DollarSign className="text-blue-400" size={32} />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Rating</h3>
                <p className="text-3xl font-bold text-yellow-400">4.8</p>
              </div>
              <Star className="text-yellow-400" size={32} />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Bookings */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Recent Bookings</h2>
            <div className="space-y-4">
              {dashboardData.bookings.slice(0, 5).map((booking) => (
                <motion.div
                  key={booking.id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-800 p-4 rounded-lg"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-semibold">{booking.pickupLocation} → {booking.dropLocation}</h4>
                      <p className="text-gray-400">Date: {booking.date}</p>
                      <p className="text-gray-400">Amount: ₹{booking.amount}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm ${
                      booking.status === 'confirmed' ? 'bg-green-600' :
                      booking.status === 'pending' ? 'bg-yellow-600' :
                      'bg-red-600'
                    }`}>
                      {booking.status}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Calendar Section */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Working Calendar</h2>
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Calendar className="text-orange-400 mr-2" size={24} />
                <h3 className="text-lg font-semibold">This Month</h3>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-sm font-semibold text-gray-400">{day}</div>
                ))}
                {Array.from({ length: 31 }, (_, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded text-sm ${
                      Math.random() > 0.3 ? 'bg-green-600' : 'bg-gray-700'
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DriverDashboard;
