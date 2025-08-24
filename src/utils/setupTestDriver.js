// Script to set up test driver account with proper verification
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { app, db } from '../firebase';
import { ROLES } from '../constants/roles';

const auth = getAuth(app);

const setupTestDriver = async () => {
  try {
    // Create test driver account
    const email = 'dhananjay@gmail.com';
    const password = 'Dhananjat1@';
    
    // Check if user already exists
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Create driver profile with verification
      const driverData = {
        uid: user.uid,
        email: user.email,
        role: ROLES.DRIVER,
        displayName: 'Dhananjay Driver',
        phoneNumber: '+91-9876543210',
        photoURL: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
        emailVerified: true,
        driverData: {
          licenseNumber: 'DL123456789',
          vehicleType: 'Sedan',
          experience: 5,
          isVerified: true,
          rating: 4.8,
          totalRides: 0,
          vehicleAssigned: 'dezire'
        }
      };
      
      await setDoc(doc(db, 'users', user.uid), driverData);
      console.log('✅ Test driver account created successfully!');
      console.log('Email:', email);
      console.log('Password:', password);
      console.log('Role:', ROLES.DRIVER);
      console.log('Status: Verified');
      
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log('ℹ️ Test driver account already exists');
      } else {
        console.error('Error creating test driver:', error);
      }
    }
    
  } catch (error) {
    console.error('Setup error:', error);
  }
};

// Run the setup
setupTestDriver();
