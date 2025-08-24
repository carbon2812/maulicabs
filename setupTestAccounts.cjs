// Node.js script to set up test accounts
// Run with: node setupTestAccounts.js

const { initializeApp } = require('firebase/app');
const { 
  getAuth, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} = require('firebase/auth');
const { 
  getFirestore, 
  doc, 
  setDoc, 
  serverTimestamp 
} = require('firebase/firestore');

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDbAi7O_HMKLYamtyDPJzNfcf-Z9MaytTw",
  authDomain: "maulicabs-d73a4.firebaseapp.com",
  projectId: "maulicabs-d73a4",
  storageBucket: "maulicabs-d73a4.firebasestorage.app",
  messagingSenderId: "576222906258",
  appId: "1:576222906258:web:708ecfd7c0f00b65f5a34b",
  measurementId: "G-B3ZC72BFRG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const ROLES = {
  ADMIN: 'admin',
  DRIVER: 'driver',
  CUSTOMER: 'customer',
  PARTNER: 'partner'
};

async function setupTestAccounts() {
  console.log('🚀 Setting up test accounts...\n');

  const accounts = [
    {
      email: 'dhananjay@gmail.com',
      password: 'Dhananjat1@',
      role: ROLES.DRIVER,
      displayName: 'Dhananjay Driver',
      additionalData: {
        phoneNumber: '+91-9876543210',
        driverData: {
          licenseNumber: 'DL123456789',
          vehicleType: 'Sedan',
          experience: 5,
          isVerified: true,
          rating: 4.8,
          totalRides: 0,
          vehicleAssigned: 'dezire'
        }
      }
    },
    {
      email: 'yashrajdyp@gmail.com',
      password: 'Yashraj1111@',
      role: ROLES.ADMIN,
      displayName: 'Yash Admin',
      additionalData: {
        phoneNumber: '+91-9876543211',
        isSuperAdmin: true
      }
    },
    {
      email: 'customer@example.com',
      password: 'Customer123@',
      role: ROLES.CUSTOMER,
      displayName: 'Test Customer',
      additionalData: {
        phoneNumber: '+91-9876543212'
      }
    }
  ];

  for (const account of accounts) {
    try {
      console.log(`Creating ${account.role} account: ${account.email}`);
      
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        account.email, 
        account.password
      );
      
      const user = userCredential.user;
      
      // Create user profile in Firestore
      const userData = {
        uid: user.uid,
        email: user.email,
        role: account.role,
        displayName: account.displayName,
        phoneNumber: account.additionalData.phoneNumber || '',
        photoURL: user.photoURL || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isActive: true,
        emailVerified: true,
        ...account.additionalData
      };
      
      await setDoc(doc(db, 'users', user.uid), userData);
      console.log(`✅ ${account.role} account created successfully`);
      
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log(`ℹ️ ${account.email} already exists`);
      } else {
        console.error(`❌ Error creating ${account.email}:`, error.message);
      }
    }
  }
  
  console.log('\n🎉 Test accounts setup complete!');
  console.log('\nTest credentials:');
  console.log('Driver: dhananjay@gmail.com / Dhananjat1@');
  console.log('Admin: yashrajdyp@gmail.com / Yashraj1111@');
  console.log('Customer: customer@example.com / Customer123@');
}

// Run setup
setupTestAccounts()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('Setup failed:', error);
    process.exit(1);
  });
