#!/usr/bin/env node

/**
 * Firebase Setup Validation Script
 * 
 * This script validates your Firebase configuration and checks
 * if the test accounts are properly set up.
 */

const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword } = require('firebase/auth');
const { getFirestore, doc, getDoc } = require('firebase/firestore');

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDbAi7O_HMKLYamtyDPJzNfcf-Z9MaytTw",
  authDomain: "maulicabs-d73a4.firebaseapp.com",
  projectId: "maulicabs-d73a4",
  storageBucket: "maulicabs-d73a4.firebasestorage.app",
  messagingSenderId: "576222906258",
  appId: "1:576222906258:web:708ecfd7c0f00b65f5a34b",
  measurementId: "G-B3ZC72BFRG"
};

// Test accounts from createTestAccounts.js
const testAccounts = [
  {
    email: 'yashrajdyp@gmail.com',
    password: 'Yashraj1111@',
    role: 'admin',
    description: 'Admin Account'
  },
  {
    email: 'dhananjay@gmail.com',
    password: 'Dhananjat1@',
    role: 'driver',
    description: 'Driver Account'
  },
  {
    email: 'customer@example.com',
    password: 'Customer123@',
    role: 'customer',
    description: 'Customer Account'
  }
];

async function validateFirebaseSetup() {
  console.log('🔍 Validating Firebase Setup...\n');

  try {
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    console.log('✅ Firebase configuration is valid\n');

    // Test each account
    for (const account of testAccounts) {
      console.log(`🧪 Testing ${account.description}:`);
      console.log(`   Email: ${account.email}`);
      
      try {
        // Attempt to sign in
        const userCredential = await signInWithEmailAndPassword(
          auth, 
          account.email, 
          account.password
        );
        
        const user = userCredential.user;
        console.log(`   ✅ Authentication successful`);
        console.log(`   UID: ${user.uid}`);
        
        // Check Firestore document
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          console.log(`   ✅ Firestore document found`);
          console.log(`   Role: ${userData.role}`);
          console.log(`   Active: ${userData.isActive}`);
          
          if (userData.role !== account.role) {
            console.log(`   ⚠️  Role mismatch: expected ${account.role}, got ${userData.role}`);
          }
          
          if (!userData.isActive) {
            console.log(`   ⚠️  Account is inactive`);
          }
        } else {
          console.log(`   ❌ Firestore document missing`);
        }
        
      } catch (error) {
        switch (error.code) {
          case 'auth/user-not-found':
            console.log(`   ❌ User not found - needs to be created`);
            break;
          case 'auth/wrong-password':
            console.log(`   ❌ Wrong password - check credentials`);
            break;
          case 'auth/invalid-email':
            console.log(`   ❌ Invalid email format`);
            break;
          case 'auth/user-disabled':
            console.log(`   ❌ Account is disabled`);
            break;
          default:
            console.log(`   ❌ Error: ${error.message}`);
        }
      }
      
      console.log(''); // Empty line for readability
    }

    console.log('📋 Validation Summary:');
    console.log('=====================');
    console.log('✅ Firebase configuration: Valid');
    console.log('🔍 Test accounts: Check results above');
    console.log('');
    console.log('Next steps:');
    console.log('1. Create any missing accounts using the Firebase Console');
    console.log('2. Ensure Firestore documents exist for each user');
    console.log('3. Test login functionality in your application');

  } catch (error) {
    console.error('❌ Firebase configuration error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check your Firebase project settings');
    console.log('2. Verify the API key and project ID');
    console.log('3. Ensure Firebase Authentication is enabled');
    console.log('4. Check Firestore security rules');
  }
}

// Run validation if script is executed directly
if (require.main === module) {
  validateFirebaseSetup();
}

module.exports = { validateFirebaseSetup };
