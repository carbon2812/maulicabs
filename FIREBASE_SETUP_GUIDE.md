# Firebase Authentication Setup Guide

This guide will help you set up the test accounts needed to fix the authentication errors in your Mauli Cabs application.

## 🔍 Problem Analysis

The authentication errors you're seeing (`auth/invalid-credential`) occur because:
1. The test accounts defined in `src/utils/createTestAccounts.js` don't exist in Firebase Authentication
2. Users are trying to log in with credentials that haven't been created yet

## 🛠️ Solution Options

### Option 1: Automated Setup (Recommended)

Use the provided script to automatically create test accounts:

```bash
# Install required dependencies
npm install firebase-admin

# Run the setup script
node setupFirebaseTestAccounts.js
```

### Option 2: Manual Firebase Console Setup

#### Step 1: Access Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project: `maulicabs-d73a4`
3. Navigate to **Authentication** → **Users**

#### Step 2: Create Test Accounts
Create the following users with these exact credentials:

**Admin Account:**
- Email: `yashrajdyp@gmail.com`
- Password: `Yashraj1111@`

**Driver Account:**
- Email: `dhananjay@gmail.com`
- Password: `Dhananjat1@`

**Customer Account:**
- Email: `customer@example.com`
- Password: `Customer123@`

#### Step 3: Set Up Firestore Documents
After creating the authentication users, create corresponding documents in Firestore:

1. Go to **Firestore Database** → **Data**
2. Create a new collection called `users`
3. Add these documents:

**Admin Document:**
- Document ID: Use the UID from the admin user you created
- Fields:
  ```json
  {
    "uid": "<admin-uid>",
    "email": "yashrajdyp@gmail.com",
    "displayName": "Yash Admin",
    "role": "admin",
    "isActive": true,
    "emailVerified": true,
    "createdAt": <server-timestamp>,
    "updatedAt": <server-timestamp>
  }
  ```

**Driver Document:**
- Document ID: Use the UID from the driver user you created
- Fields:
  ```json
  {
    "uid": "<driver-uid>",
    "email": "dhananjay@gmail.com",
    "displayName": "Dhananjay Driver",
    "role": "driver",
    "isActive": true,
    "emailVerified": true,
    "createdAt": <server-timestamp>,
    "updatedAt": <server-timestamp>,
    "driverData": {
      "licenseNumber": "DL123456789",
      "vehicleType": "Sedan",
      "experience": 5,
      "isVerified": true,
      "rating": 4.8,
      "totalRides": 150
    }
  }
  ```

**Customer Document:**
- Document ID: Use the UID from the customer user you created
- Fields:
  ```json
  {
    "uid": "<customer-uid>",
    "email": "customer@example.com",
    "displayName": "Test Customer",
    "role": "customer",
    "isActive": true,
    "emailVerified": true,
    "createdAt": <server-timestamp>,
    "updatedAt": <server-timestamp>
  }
  ```

### Option 3: Firebase CLI Setup

If you have Firebase CLI installed:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Create users via CLI
firebase auth:create-user --email yashrajdyp@gmail.com --password Yashraj1111@
firebase auth:create-user --email dhananjay@gmail.com --password Dhananjat1@
firebase auth:create-user --email customer@example.com --password Customer123@
```

## 🧪 Testing the Setup

After setting up the accounts, test the authentication:

1. **Admin Login:**
   - Go to `/admin-login`
   - Use: `yashrajdyp@gmail.com` / `Yashraj1111@`

2. **Driver Login:**
   - Go to `/driver-login`
   - Use: `dhananjay@gmail.com` / `Dhananjat1@`

3. **Customer Login:**
   - Go to `/login`
   - Use: `customer@example.com` / `Customer123@`

## 🔧 Troubleshooting

### Common Issues and Solutions

1. **"auth/invalid-credential" Error:**
   - Ensure the email and password are exactly as specified
   - Check that the account exists in Firebase Authentication
   - Verify the account is active (not disabled)

2. **"User profile not found" Error:**
   - Ensure the Firestore document exists for the user
   - Check that the document ID matches the user's UID

3. **"Account has been deactivated" Error:**
   - Check the `isActive` field in the Firestore document is set to `true`

4. **"Your driver account is pending verification" Error:**
   - For driver accounts, ensure `driverData.isVerified` is set to `true`

### Verification Steps

1. **Check Firebase Authentication:**
   - Go to Firebase Console → Authentication → Users
   - Verify all three test accounts are listed

2. **Check Firestore:**
   - Go to Firebase Console → Firestore → Data
   - Verify the `users` collection exists with three documents
   - Verify each document has the correct role and isActive=true

3. **Test Login Flow:**
   - Open browser dev tools (F12)
   - Go to the Network tab
   - Attempt to log in and check for any 400/401 errors

## 📋 Quick Reference

| Role | Email | Password | Login URL |
|------|-------|----------|-----------|
| Admin | yashrajdyp@gmail.com | Yashraj1111@ | /admin-login |
| Driver | dhananjay@gmail.com | Dhananjat1@ | /driver-login |
| Customer | customer@example.com | Customer123@ | /login |

## 🚨 Security Note

These are test accounts for development only. In production:
- Use strong, unique passwords
- Implement proper email verification
- Set up proper security rules
- Never commit real credentials to version control
