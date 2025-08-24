
import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import authService from '../services/authService';
import ParticleBackground from '../components/ParticleBackground';

const LoginPage = ({ lang }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        if (currentUser.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePassword = (password) => password.length >= 6;

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!validateEmail(email)) {
      setError(lang === 'en' ? 'Invalid email format' : lang === 'hi' ? 'अमान्य ईमेल प्रारूप' : 'अवैध ईमेल फॉर्मेट');
      setLoading(false);
      return;
    }

    if (!validatePassword(password)) {
      setError(lang === 'en' ? 'Password must be at least 6 characters' : lang === 'hi' ? 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए' : 'पासवर्ड किमान 6 वर्णांचा असावा');
      setLoading(false);
      return;
    }

    try {
      await authService.signInWithEmail(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await authService.signInWithGoogle();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError(lang === 'en' ? 'Please enter your email first' : lang === 'hi' ? 'कृपया पहले अपना ईमेल दर्ज करें' : 'कृपया आधी तुमचा ईमेल प्रविष्ट करा');
      return;
    }

    try {
      await authService.sendPasswordReset(email);
      alert(lang === 'en' ? 'Password reset email sent!' : lang === 'hi' ? 'पासवर्ड रीसेट ईमेल भेजा गया!' : 'पासवर्ड रीसेट ईमेल पाठवले!');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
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
            className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-white text-2xl font-bold">MC</span>
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-2">
            {lang === 'en' ? 'Welcome Back' : lang === 'hi' ? 'वापसी पर स्वागत है' : 'परत आल्याबद्दल स्वागत आहे'}
          </h2>
          <p className="text-gray-300">
            {lang === 'en' ? 'Sign in to your account' : lang === 'hi' ? 'अपने खाते में साइन इन करें' : 'तुमच्या खात्यात साइन इन करा'}
          </p>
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

        <form onSubmit={handleEmailLogin} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Email Address' : lang === 'hi' ? 'ईमेल पता' : 'ईमेल पत्ता'}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
              placeholder={lang === 'en' ? 'Enter your email' : lang === 'hi' ? 'अपना ईमेल दर्ज करें' : 'तुमचा ईमेल प्रविष्ट करा'}
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Password' : lang === 'hi' ? 'पासवर्ड' : 'पासवर्ड'}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                placeholder={lang === 'en' ? 'Enter your password' : lang === 'hi' ? 'अपना पासवर्ड दर्ज करें' : 'तुमचा पासवर्ड प्रविष्ट करा'}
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

          <motion.div
            className="flex justify-between items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-orange-400 hover:text-orange-300 text-sm transition-colors"
            >
              {lang === 'en' ? 'Forgot password?' : lang === 'hi' ? 'पासवर्ड भूल गए?' : 'पासवर्ड विसरलात?'}
            </button>
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-pink-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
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
              lang === 'en' ? 'Sign In' : lang === 'hi' ? 'साइन इन करें' : 'साइन इन करा'
            )}
          </motion.button>
        </form>

    

        <motion.p
          className="mt-6 text-center text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {lang === 'en' ? "Don't have an account?" : lang === 'hi' ? 'खाता नहीं है?' : 'खाते नाही?'}{' '}
          <NavLink to="/signup" className="text-orange-400 hover:text-orange-300 font-semibold transition-colors">
            {lang === 'en' ? 'Sign up' : lang === 'hi' ? 'साइन अप करें' : 'साइन अप करा'}
          </NavLink>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
