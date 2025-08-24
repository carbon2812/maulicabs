import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCar, FaCalendarAlt, FaDollarSign, FaStar, FaClock, FaMapMarkerAlt, FaPhone, FaEnvelope, FaEdit, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import { ROLES } from '../constants/roles';

const EnhancedDriverDashboard = () => {
  const navigate = useNavigate();
  const { user, getDriverDashboardData } = useAuth();
  const [driverData, setDriverData] = useState({
    profile: {},
    bookings: [],
    vehicle: {},
    earnings: {},
    documents: {},
    status: 'offline'
  });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('offline');
  const [showStatusModal, setShowStatusModal] = useState(false);

  useEffect(() => {
    const fetchDriverData = async () => {
      if (user) {
        try {
          const data = await getDriverDashboardData(user.uid);
          setDriverData(data);
          setStatus(data.profile?.status || 'offline');
        } catch (error) {
          console.error('Error fetching driver data:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchDriverData();
  }, [user, getDriverDashboardData]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-orange-400">Driver Dashboard</h1>
            <div className="flex items-center space-x-4">
              <h3 className="text-lg font-semibold text-orange-400">Welcome, {user?.displayName || 'Driver'}</h3>
              <button
                onClick={() => navigate('/driver-login')}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                ← Back to Login
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Bar */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-orange-400">Driver Status</h3>
              <p className="text-sm text-gray-300">Current working status</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                status === 'online' ? 'bg-green-600 text-white' :
                status === 'break' ? 'bg-yellow-600 text-white' :
                'bg-gray-600 text-white'
            }`}>
                {status}
            </span>
            <button
              onClick={() => setShowStatusModal(true)}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              Change Status
            </button>
            </div>
          </div>
        </div>

        {/* Main Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Driver Info */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-orange-400 mb-4">Driver Profile</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <FaCar className="text-orange-400 mr-2" />
                  <span className="text-sm">Vehicle: {driverData.vehicle?.model || 'Not assigned'}</span>
                </div>
                <div className="flex items-center">
                  <FaCalendarAlt className="text-orange-400 mr-2" />
                  <span className="text-sm">License: {driverData.profile?.licenseNumber || 'Pending'}</span>
                </div>
                <div className="flex items-center">
                  <FaStar className="text-orange-400 mr-2" />
                  <span className="text-sm">Rating: {driverData.profile?.rating || '0.0'}</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-orange-400 mb-4">Today's Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Total Rides:</span>
                  <span className="text-orange-400">{driverData.earnings?.totalRides || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Today's Earnings:</span>
                  <span className="text-green-400">₹{driverData.earnings?.todayEarnings || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Completed:</span>
                  <span className="text-blue-400">{driverData.earnings?.completedRides || 0}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-orange-400 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/driver-dashboard')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
                >
                  View Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDriverDashboard;
