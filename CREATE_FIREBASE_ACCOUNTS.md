# Manual Firebase Account Creation Guide

Since you're getting authentication errors, here are the exact steps to manually create accounts in Firebase Console:

## 🎯 Immediate Action Required

### Step 1: Access Firebase Console
1. Go to https://console.firebase.google.com
2. Select project: `maulicabs-d73a4`
3. Navigate to **Authentication** → **Users**

### Step 2: Create Test Accounts
Click **"Add User"** and create these accounts:

**Account 1 - Admin:**
- Email: `admin@maulicabs.com`
- Password: `Admin@123456`

**Account 2 - Driver:**
- Email: `driver@maulicabs.com`
- Password: `Driver@123456`

**Account 3 - Customer:**
- Email: `customer@maulicabs.com`
- Password: `Customer@123456`

### Step 3: Create Firestore Documents
1. Go to **Firestore Database** → **Data**
2. Create collection `users`
3. Add these documents:

**Admin Document:**
- Document ID: Use the UID from admin@maulicabs.com
- Fields:
  ```json
  {
    "uid": "<admin-uid>",
    "email": "admin@maulicabs.com",
    "displayName": "Mauli Admin",
    "role": "admin",
    "isActive": true,
    "emailVerified": true,
    "createdAt": serverTimestamp(),
    "updatedAt": serverTimestamp()
  }
  ```

**Driver Document:**
- Document ID: Use the UID from driver@maulicabs.com
- Fields:
  ```json
  {
    "uid": "<driver-uid>",
    "email": "driver@maulicabs.com",
    "displayName": "Test Driver",
    "role": "driver",
    "isActive": true,
    "emailVerified": true,
    "createdAt": serverTimestamp(),
    "updatedAt": serverTimestamp(),
    "driverData": {
      "licenseNumber": "DL987654321",
      "vehicleType": "Sedan",
      "experience": 3,
      "isVerified": true,
      "rating": 4.5,
      "totalRides": 50
    }
  }
  ```

**Customer Document:**
- Document ID: Use the UID from customer@maulicabs.com
- Fields:
  ```json
  {
    "uid": "<customer-uid>",
    "email": "customer@maulicabs.com",
    "displayName": "Test Customer",
    "role": "customer",
    "isActive": true,
    "emailVerified": true,
    "createdAt": serverTimestamp(),
    "updatedAt": serverTimestamp()
  }
  ```

## ✅ Verification Steps

After creating the accounts:

1. **Check Firebase Console:**
   - Go to Authentication → Users
   - Verify all 3 accounts are listed

2. **Check Firestore:**
   - Go to Firestore → Data → users
   - Verify 3 documents exist with correct roles

3. **Test Login:**
   - Admin: http://localhost:5174/admin-login
   - Driver: http://localhost:5174/driver-login
   - Customer: http://localhost:5174/login

## 🚨 Common Issues & Solutions

**If you still get "invalid-credential":**
1. **Double-check email/password** - ensure exact match
2. **Check account status** - ensure accounts are enabled
3. **Verify Firestore documents** - ensure documents exist for each user
4. **Check Firebase rules** - ensure authentication rules allow access

**If you get "user-not-found":**
- The account doesn't exist - create it in Firebase Console

**If you get "wrong-password":**
- The password is incorrect - reset it in Firebase Console

## 🎯 Quick Fix Checklist

- [ ] All 3 accounts created in Firebase Authentication
- [ ] All 3 documents created in Firestore users collection
- [ ] All accounts have `isActive: true`
- [ ] Driver account has `driverData.isVerified: true`
- [ ] Test login with each account

The authentication errors will be resolved once you complete these steps.
