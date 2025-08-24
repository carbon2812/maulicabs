import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const USE_BACKEND = Boolean(import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_USE_BACKEND);

  useEffect(() => {
    if (USE_BACKEND) {
      const unsubscribe = authService.onAuthStateChanged(async (currentUser) => {
        try {
          if (currentUser) {
            // Ensure we have the latest user from backend
            const me = await authService.getUserData();
            setUser(me || currentUser);
          } else {
            setUser(null);
          }
        } catch (e) {
          setUser(currentUser || null);
        } finally {
          setLoading(false);
        }
      });
      return unsubscribe;
    } else {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            const userData = await authService.getUserData(firebaseUser.uid);
            if (userData) {
              setUser({ ...firebaseUser, ...userData });
            } else {
              setUser({ 
                ...firebaseUser, 
                role: 'customer',
                displayName: firebaseUser.displayName || '',
                photoURL: firebaseUser.photoURL || '',
                isActive: true 
              });
            }
          } catch (error) {
            console.error('Error fetching user data:', error);
            if (error.code === 'permission-denied') {
              console.warn('Firestore permissions issue - using basic user data');
              setUser({ 
                ...firebaseUser, 
                role: 'customer',
                displayName: firebaseUser.displayName || '',
                photoURL: firebaseUser.photoURL || '',
                isActive: true 
              });
            } else {
              setUser(null);
            }
          }
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return unsubscribe;
    }
  }, []);

  const value = {
    user,
    loading,
    login: authService.signInWithEmail,
    signup: authService.createUserWithEmail,
    loginWithGoogle: authService.signInWithGoogle,
    logout: async () => {
      console.log("Logging out...");
      await authService.signOut();
      setUser(null); // Ensure user state is set to null after logout
      console.log("User state set to null");
    },
    getDriverDashboardData: authService.getDriverDashboardData,
    getAdminDashboardData: authService.getAdminDashboardData,
    getCustomerDashboardData: authService.getCustomerDashboardData,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
