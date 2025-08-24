# MauliCab.in - Authentication Setup Guide

## Test Accounts Configuration

### Firebase Authentication Setup Required

The application uses Firebase Authentication. You need to manually create these test accounts in your Firebase Console:

### Test Accounts to Create:

1. **Admin Account**
   - Email: yashrajdyp@gmail.com
   - Password: Yashraj1111@
   - Role: admin

2. **Driver Account**
   - Email: dhananjay@gmail.com
   - Password: Dhananjat1@
   - Role: driver

3. **Customer Account**
   - Email: customer@example.com
   - Password: Customer123@
   - Role: customer

### Steps to Create Test Accounts:

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com
   - Select your project

2. **Create Users**
   - Navigate to: Authentication → Users
   - Click "Add User"
   - Enter email and password for each account
   - Click "Add User" to save

3. **Set User Roles (Optional)**
   - After creating users, you can set their roles in Firestore
   - Create a "users" collection with documents matching the user IDs
   - Add role field: "admin", "driver", or "customer"

### Login URLs:
- **Admin Login**: http://localhost:5175/admin-login
- **Driver Login**: http://localhost:5175/driver-login
- **Customer Login**: http://localhost:5175/login

### Common Issues:
- **"auth/invalid-credential"**: User doesn't exist in Firebase
- **"No routes matched"**: Ensure you're using correct case in URLs (/customer-dashboard, not /CustomerDashboard)

### Development Notes:
- React DevTools warning is normal in development
- Route warnings will disappear once users are properly authenticated
- All routes are case-sensitive and use lowercase URLs
