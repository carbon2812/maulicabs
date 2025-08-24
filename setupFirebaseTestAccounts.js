#!/usr/bin/env node

/**
 * Firebase Test Account Setup Script
 * 
 * This script helps create test accounts in Firebase Authentication
 * and sets up the corresponding user documents in Firestore.
 * 
 * Usage:
 * 1. Install Firebase CLI: npm install -g firebase-tools
 * 2. Login to Firebase: firebase login
 * 3. Run the script: node setupFirebaseTestAccounts.js
 * 
 * Or use the Firebase Console to manually create users.
 */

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

// Firebase configuration (same as in your src/firebase.js)
const firebaseConfig = {
  apiKey: "AIzaSyDbAi7O_HMKLYamtyDPJzNfcf-Z9MaytTw",
  authDomain: "maulicabs-d73a4.firebaseapp.com",
  projectId: "maulicabs-d73a4",
  storageBucket: "maulicabs-d73a4.firebasestorage.app",
  messagingSenderId: "576222906258",
  appId: "1:576222906258:web:708ecfd7c0f00b65f5a34b",
  measurementId: "G-B3ZC72BFRG"
};

// Test accounts configuration
const testAccounts = [
  {
    email: 'yashrajdyp@gmail.com',
    password: 'Yashraj1111@',
    role: 'admin',
    displayName: 'Yash Admin',
    isActive: true
  },
  {
    email: 'dhananjay@gmail.com',
    password: 'Dhananjat1@',
    role: 'driver',
    displayName: 'Dhananjay Driver',
    isActive: true,
    driverData: {
      licenseNumber: 'DL123456789',
      vehicleType: 'Sedan',
      experience: 5,
      isVerified: true,
      rating: 4.8,
      totalRides: 150
    }
  },
  {
    email: 'customer@example.com',
    password: 'Customer123@',
    role: 'customer',
    displayName: 'Test Customer',
    isActive: true
  }
];

async function setupTestAccounts() {
  try {
    console.log('🔧 Setting up Firebase test accounts...\n');
    
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    console.log('✅ Firebase initialized successfully\n');

    for (const account of testAccounts) {
      try {
        console.log(`📝 Creating ${account.role} account: ${account.email}`);
        
        // Create user in Firebase Authentication
        const userCredential = await createUserWithEmailAndPassword(
          auth, 
          account.email, 
          account.password
        );
        
        const user = userCredential.user;
        console.log(`✅ User created: ${user.uid}`);

        // Create user document in Firestore
        const userData = {
          uid: user.uid,
          email: user.email,
          displayName: account.displayName,
          role: account.role,
          isActive: account.isActive,
          emailVerified: user.emailVerified,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          photoURL: user.photoURL || ''
        };

        // Add role-specific data
        if (account.role === 'driver' && account.driverData) {
          userData.driverData = account.driverData;
        }

        await setDoc(doc(db, 'users', user.uid), userData);
        console.log(`✅ Firestore document created for ${account.role}\n`);

      } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
          console.log(`⚠️  Account already exists: ${account.email}`);
          
          // Try to sign in to verify credentials
          try {
            await signInWithEmailAndPassword(auth, account.email, account.password);
            console.log(`✅ Account verified: ${account.email}\n`);
          } catch (signInError) {
            console.log(`❌ Invalid credentials for: ${account.email}`);
            console.log(`   Expected password: ${account.password}\n`);
          }
        } else {
          console.error(`❌ Error creating ${account.role} account:`, error.message);
        }
      }
    }

    console.log('🎉 Test account setup completed!');
    console.log('\n📋 Test Account Summary:');
    console.log('========================');
    testAccounts.forEach(account => {
      console.log(`${account.role.toUpperCase()}:`);
      console.log(`  Email: ${account.email}`);
      console.log(`  Password: ${account.password}`);
      console.log('');
    });

  } catch (error) {
    console.error('❌ Error setting up test accounts:', error);
    process.exit(1);
  }
}

// Alternative: Firebase CLI commands
function showFirebaseCLICommands() {
  console.log('\n🔧 Alternative: Firebase CLI Commands');
  console.log('=====================================');
  console.log('If you have Firebase CLI installed, you can use these commands:');
  console.log('');
  
  testAccounts.forEach(account => {
    console.log(`firebase auth:import --hash-algo=SCRYPT --hash-key=your-hash-key --rounds=8 --mem-cost=14 users.json`);
  });
  
  console.log('\n📋 Or use Firebase Console:');
  console.log('1. Go to https://console.firebase.google.com');
  console.log('2. Select your project: maulicabs-d73a4');
  console.log('3. Navigate to Authentication > Users');
  console.log('4. Click "Add user" and create each test account');
  console.log('5. Then manually create Firestore documents in the "users" collection');
}

// Check if this script is being run directly
if (require.main === module) {
  setupTestAccounts().then(() => {
    showFirebaseCLICommands();
    process.exit(0);
  }).catch(error => {
    console.error('Script failed:', error);
    process.exit(1);
  });
}

module.exports = { setupTestAccounts, testAccounts };
