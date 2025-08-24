import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash, FaCar } from 'react-icons/fa';
import authService from '../services/authService';
import ParticleBackground from '../components/ParticleBackground';
import { ROLES } from '../constants/roles';

const DriverLoginPage = ({ lang }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePassword = (password) => password.length >= 6;

    const handleDriverLogin = async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      if (!validateEmail(email)) {
        setError('Invalid email format');
        setLoading(false);
        return;
      }

      if (!validatePassword(password)) {
        setError('Password must be at least 6 characters');
        setLoading(false);
        return;
      }

      try {
        const { user, userData } = await authService.signInWithEmail(email, password);
        
        // Allow login for drivers and admins (admins can access driver portal)
        const allowedRoles = [ROLES.DRIVER, ROLES.ADMIN];
        if (!allowedRoles.includes(userData.role)) {
          setError('This portal is for drivers only. Please use the appropriate login.');
          await authService.signOut();
          setLoading(false);
          return;
        }

        // Skip verification check for admin accounts
        if (userData.role === ROLES.DRIVER && !userData.driverData?.isVerified) {
          setError('Your driver account is pending verification. Please contact support.');
          await authService.signOut();
          setLoading(false);
          return;
        }

        navigate('/driver-dashboard');
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const { userData } = await authService.signInWithGoogle();
      
      if (userData.role !== ROLES.DRIVER) {
        setError('Google account is not registered as a driver. Please use driver credentials.');
        await authService.signOut();
        setLoading(false);
        return;
      }

      if (!userData.driverData?.isVerified) {
        setError('Your driver account is pending verification. Please contact support.');
        await authService.signOut();
        setLoading(false);
        return;
      }

      navigate('/driver-dashboard');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900 relative overflow-hidden">
      <ParticleBackground />
      
      <motion.div
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <FaCar className="text-white text-2xl" />
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Driver Portal
          </h2>
          <p className="text-gray-300">Sign in to access your driver dashboard</p>
        </motion.div>

        {error && (
          <motion.div
            className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleDriverLogin} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-gray-300 mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              placeholder="Enter your email"
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-gray-300 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {loading ? (
              <motion.div
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            ) : (
              'Sign In as Driver'
            )}
          </motion.button>
        </form>

        <motion.div
          className="relative my-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/20"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-transparent text-gray-300">Or continue with</span>
          </div>
        </motion.div>

        <motion.button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-white/10 border border-white/20 text-white py-3 rounded-lg hover:bg-white/20 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <FcGoogle size={20} />
          Continue with Google
        </motion.button>

        <motion.p
          className="mt-6 text-center text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          New driver?{' '}
          <NavLink to="/driver-signup" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
            Register here
          </NavLink>
        </motion.p>

        <motion.p
          className="mt-4 text-center text-sm text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <NavLink to="/login" className="text-gray-300 hover:text-white transition-colors">
            ← Back to main login
          </NavLink>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default DriverLoginPage;
