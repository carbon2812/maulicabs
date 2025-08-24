import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import authService from '../services/authService';
import ParticleBackground from '../components/ParticleBackground';
import { validateSignupForm } from '../utils/validation';
import { ROLES } from '../constants/roles';

const SignupPage = ({ lang }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: ROLES.CUSTOMER,
    displayName: '',
    phoneNumber: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        navigate('/');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFormErrors({});
    setLoading(true);

    const { isValid, errors } = validateSignupForm(formData);

    if (!isValid) {
      setFormErrors(errors);
      setLoading(false);
      return;
    }

    try {
      await authService.createUserWithEmail(
        formData.email,
        formData.password,
        formData.role,
        {
          displayName: formData.displayName,
          phoneNumber: formData.phoneNumber
        }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    try {
      await authService.signInWithGoogle();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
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
            {lang === 'en' ? 'Create Account' : lang === 'hi' ? 'खाता बनाएं' : 'खाते तयार करा'}
          </h2>
          <p className="text-gray-300">
            {lang === 'en' ? 'Join us for amazing travel experiences' : lang === 'hi' ? 'अद्भुत यात्रा अनुभवों के लिए हमसे जुड़ें' : 'अद्भुत प्रवास अनुभवांसाठी आमच्यात सामील व्हा'}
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Full Name' : lang === 'hi' ? 'पूरा नाम' : 'पूर्ण नाव'}
            </label>
            <input
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 ${formErrors.displayName ? 'border-red-500' : 'border-white/20'}`}
              placeholder={lang === 'en' ? 'Enter your full name' : lang === 'hi' ? 'अपना पूरा नाम दर्ज करें' : 'तुमचे पूर्ण नाव प्रविष्ट करा'}
            />
            {formErrors.displayName && <p className="text-red-400 text-sm mt-1">{formErrors.displayName}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Email Address' : lang === 'hi' ? 'ईमेल पता' : 'ईमेल पत्ता'}
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 ${formErrors.email ? 'border-red-500' : 'border-white/20'}`}
              placeholder={lang === 'en' ? 'Enter your email' : lang === 'hi' ? 'अपना ईमेल दर्ज करें' : 'तुमचा ईमेल प्रविष्ट करा'}
            />
            {formErrors.email && <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Phone Number' : lang === 'hi' ? 'फोन नंबर' : 'फोन नंबर'}
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 ${formErrors.phoneNumber ? 'border-red-500' : 'border-white/20'}`}
              placeholder={lang === 'en' ? 'Enter your phone number' : lang === 'hi' ? 'अपना फोन नंबर दर्ज करें' : 'तुमचा फोन नंबर प्रविष्ट करा'}
            />
            {formErrors.phoneNumber && <p className="text-red-400 text-sm mt-1">{formErrors.phoneNumber}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Password' : lang === 'hi' ? 'पासवर्ड' : 'पासवर्ड'}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 ${formErrors.password ? 'border-red-500' : 'border-white/20'}`}
                placeholder={lang === 'en' ? 'Enter your password' : lang === 'hi' ? 'अपना पासवर्ड दर्ज करें' : 'तुमचा पासवर्ड प्रविष्ट करा'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {formErrors.password && <p className="text-red-400 text-sm mt-1">{formErrors.password}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Confirm Password' : lang === 'hi' ? 'पासवर्ड की पुष्टि करें' : 'पासवर्डची पुष्टी करा'}
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 ${formErrors.confirmPassword ? 'border-red-500' : 'border-white/20'}`}
                placeholder={lang === 'en' ? 'Confirm your password' : lang === 'hi' ? 'अपना पासवर्ड की पुष्टि करें' : 'तुमचा पासवर्डची पुष्टी करा'}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {formErrors.confirmPassword && <p className="text-red-400 text-sm mt-1">{formErrors.confirmPassword}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
          >
            <label className="block text-gray-300 mb-2">
              {lang === 'en' ? 'Account Type' : lang === 'hi' ? 'खाता प्रकार' : 'खाते प्रकार'}
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
            >
              <option value={ROLES.CUSTOMER} className="bg-gray-900">
                {lang === 'en' ? 'Customer' : lang === 'hi' ? 'ग्राहक' : 'ग्राहक'}
              </option>
              <option value={ROLES.DRIVER} className="bg-gray-900">
                {lang === 'en' ? 'Driver' : lang === 'hi' ? 'ड्राइवर' : 'ड्रायव्हर'}
              </option>
            </select>
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-pink-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {loading ? (
              <motion.div
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            ) : (
              lang === 'en' ? 'Sign Up' : lang === 'hi' ? 'साइन अप करें' : 'साइन अप करा'
            )}
          </motion.button>
        </form>

        <motion.div
          className="relative my-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        >
          
        </motion.div>

      

        <motion.p
          className="mt-6 text-center text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          {lang === 'en' ? "Already have an account?" : lang === 'hi' ? 'पहले से खाता है?' : 'आधीच खाते आहे?'}{' '}
          <NavLink to="/login" className="text-orange-400 hover:text-orange-300 font-semibold transition-colors">
            {lang === 'en' ? 'Sign in' : lang === 'hi' ? 'साइन इन करें' : 'साइन इन करा'}
          </NavLink>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default SignupPage;
