import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  sendPasswordResetEmail,
  onAuthStateChanged,
  signOut
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { app, db } from '../firebase';
import { ROLES } from '../constants/roles';
import { http, apiConfig } from './http';

const auth = getAuth(app);
const USE_BACKEND = Boolean(import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_USE_BACKEND);

// Simple event listeners to emulate onAuthStateChanged when using backend
const listeners = new Set();
function notifyAuthListeners(user) {
  for (const cb of listeners) {
    try { cb(user); } catch (_) {}
  }
}

function loadUserFromStorage() {
  try {
    const raw = localStorage.getItem('auth_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveAuthSession(token, user) {
  if (token) localStorage.setItem('auth_token', token);
  if (user) localStorage.setItem('auth_user', JSON.stringify(user));
  notifyAuthListeners(user);
}

function clearAuthSession() {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('auth_user');
  notifyAuthListeners(null);
}

class AuthService {
  constructor() {
    this.auth = auth;
    this.db = db;
    this.googleProvider = new GoogleAuthProvider();
  }

  // Create user with email and password
  async createUserWithEmail(email, password, role, additionalData = {}) {
    try {
      if (USE_BACKEND) {
        const payload = { email, password, role, ...additionalData };
        const { token, user } = await http.post('/auth/signup', payload);
        saveAuthSession(token, user);
        return { user, userData: user };
      }
      // Validate role
      if (!Object.values(ROLES).includes(role)) {
        throw new Error('Invalid role specified');
      }

      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
      const user = userCredential.user;

      // Create user profile in Firestore
      const userData = {
        uid: user.uid,
        email: user.email,
        role: role,
        displayName: additionalData.displayName || '',
        phoneNumber: additionalData.phoneNumber || '',
        photoURL: user.photoURL || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
        emailVerified: user.emailVerified,
        ...additionalData
      };

      // Role-specific data
      if (role === ROLES.DRIVER) {
        userData.driverData = {
          licenseNumber: additionalData.licenseNumber || '',
          vehicleType: additionalData.vehicleType || '',
          experience: additionalData.experience || 0,
          isVerified: false,
          rating: 0,
          totalRides: 0
        };
      } else if (role === ROLES.PARTNER) {
        userData.partnerData = {
          companyName: additionalData.companyName || '',
          businessLicense: additionalData.businessLicense || '',
          isVerified: false,
          totalVehicles: 0
        };
      }

      await setDoc(doc(this.db, 'users', user.uid), userData);

      return { user, userData };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  // Sign in with email and password
  async signInWithEmail(email, password) {
    try {
      if (USE_BACKEND) {
        const { token, user } = await http.post('/auth/login', { email, password });
        saveAuthSession(token, user);
        return { user, userData: user };
      }
      const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
      const user = userCredential.user;

      // Get user role from Firestore
      const userDoc = await getDoc(doc(this.db, 'users', user.uid));
      if (!userDoc.exists()) {
        throw new Error('User profile not found. Please contact support.');
      }

      const userData = userDoc.data();
      
      // Check if user is active
      if (!userData.isActive) {
        throw new Error('Account has been deactivated. Please contact support.');
      }

      return { user, userData };
    } catch (error) {
      console.error('Error signing in:', error);
      
      // Provide more user-friendly error messages
      let userMessage = 'Login failed. ';
      
      switch (error.code) {
        case 'auth/invalid-email':
          userMessage += 'Please enter a valid email address.';
          break;
        case 'auth/user-disabled':
          userMessage += 'This account has been disabled.';
          break;
        case 'auth/user-not-found':
          userMessage += 'No account found with this email.';
          break;
        case 'auth/wrong-password':
          userMessage += 'Incorrect password.';
          break;
        case 'auth/invalid-credential':
          userMessage += 'Invalid email or password.';
          break;
        case 'auth/too-many-requests':
          userMessage += 'Too many failed attempts. Please try again later.';
          break;
        default:
          userMessage += error.message || 'Please check your credentials and try again.';
      }
      
      throw new Error(userMessage);
    }
  }

  // Sign in with Google
  async signInWithGoogle() {
    try {
      if (USE_BACKEND) {
        throw new Error('Google login is not supported in backend mode yet');
      }
      const result = await signInWithPopup(this.auth, this.googleProvider);
      const user = result.user;

      // Check if user exists in Firestore
      const userDoc = await getDoc(doc(this.db, 'users', user.uid));
      
      if (!userDoc.exists()) {
        // Create new user profile
        const userData = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || '',
          photoURL: user.photoURL || '',
          role: ROLES.CUSTOMER, // Default role for Google sign-ups
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          isActive: true,
          emailVerified: user.emailVerified
        };

        await setDoc(doc(this.db, 'users', user.uid), userData);
        return { user, userData };
      } else {
        const userData = userDoc.data();
        if (!userData.isActive) {
          throw new Error('Account has been deactivated');
        }
        return { user, userData };
      }
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  }

  // Send password reset email
  async sendPasswordReset(email) {
    try {
      if (USE_BACKEND) {
        throw new Error('Password reset is not implemented for backend mode');
      }
      await sendPasswordResetEmail(this.auth, email);
    } catch (error) {
      console.error('Error sending password reset:', error);
      throw error;
    }
  }

  // Sign out
  async signOut() {
    try {
      if (USE_BACKEND) {
        clearAuthSession();
        return;
      }
      await signOut(this.auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  }

  // Get current user
  getCurrentUser() {
    if (USE_BACKEND) return loadUserFromStorage();
    return this.auth.currentUser;
  }

  // Get user data from Firestore
  async getUserData(uid) {
    try {
      if (USE_BACKEND) {
        // In backend mode, ignore uid and fetch from token
        const me = await http.get('/users/me');
        return me;
      }
      const userDoc = await getDoc(doc(this.db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data();
      }
      return null;
    } catch (error) {
      console.error('Error getting user data:', error);
      // Handle permission errors gracefully
      if (error.code === 'permission-denied') {
        console.warn('Firestore permission denied for user data');
        return null;
      }
      throw error;
    }
  }

  // Update user profile
  async updateUserProfile(uid, updates) {
    try {
      const userRef = doc(this.db, 'users', uid);
      await updateDoc(userRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  // Check if user has permission
  hasPermission(userRole, permission) {
    const rolePermissions = {
      [ROLES.ADMIN]: ['read', 'write', 'delete', 'manage_users', 'manage_bookings', 'manage_drivers', 'manage_vehicles'],
      [ROLES.DRIVER]: ['read', 'update_profile', 'view_bookings', 'update_booking_status'],
      [ROLES.CUSTOMER]: ['read', 'book_cab', 'view_bookings', 'update_profile'],
      [ROLES.PARTNER]: ['read', 'manage_vehicles', 'view_bookings', 'update_profile']
    };

    return rolePermissions[userRole]?.includes(permission) || false;
  }

  // Auth state listener
  onAuthStateChanged(callback) {
    if (USE_BACKEND) {
      listeners.add(callback);
      // call immediately with current user
      try { callback(loadUserFromStorage()); } catch (_) {}
      return () => listeners.delete(callback);
    }
    return onAuthStateChanged(this.auth, callback);
  }

  // Get users by role
  async getUsersByRole(role) {
    try {
      // This would typically use a query, but for now we'll filter client-side
      // In production, use Firestore queries with proper indexing
      const users = [];
      // Implementation depends on your Firestore structure
      return users;
    } catch (error) {
      console.error('Error getting users by role:', error);
      return [];
    }
  }

  // Get dashboard data for different roles
  async getDriverDashboardData(uid) {
    try {
      const userData = await this.getUserData(uid);
      if (!userData || userData.role !== 'driver') {
        return null;
      }
      return {
        totalRides: 0,
        totalEarnings: 0,
        rating: 0,
        pendingBookings: 0
      };
    } catch (error) {
      console.error('Error getting driver dashboard data:', error);
      return null;
    }
  }

  async getAdminDashboardData(uid) {
    try {
      const userData = await this.getUserData(uid);
      if (!userData || userData.role !== 'admin') {
        return null;
      }
      return {
        totalUsers: 0,
        totalBookings: 0,
        totalDrivers: 0,
        totalRevenue: 0
      };
    } catch (error) {
      console.error('Error getting admin dashboard data:', error);
      return null;
    }
  }

  async getCustomerDashboardData(uid) {
    try {
      const userData = await this.getUserData(uid);
      if (!userData || userData.role !== 'customer') {
        return null;
      }
      return {
        totalBookings: 0,
        totalSpent: 0,
        upcomingBookings: 0
      };
    } catch (error) {
      console.error('Error getting customer dashboard data:', error);
      return null;
    }
  }
}

export default new AuthService();
