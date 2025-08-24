# New Test Accounts Configuration

Since you deleted all accounts from Firebase Authentication, here are the new test accounts to create:

## 🎯 New Test Accounts

### Admin Account
- **Email:** admin@maulicabs.com
- **Password:** Admin@123456
- **Role:** admin
- **Display Name:** Mauli Admin

### Driver Account
- **Email:** driver@maulicabs.com
- **Password:** Driver@123456
- **Role:** driver
- **Display Name:** Test Driver
- **Driver Data:**
  - licenseNumber: DL987654321
  - vehicleType: Sedan
  - experience: 3
  - isVerified: true
  - rating: 4.5
  - totalRides: 50

### Customer Account
- **Email:** customer@maulicabs.com
- **Password:** Customer@123456
- **Role:** customer
- **Display Name:** Test Customer

### Additional Test Accounts

#### Partner Account
- **Email:** partner@maulicabs.com
- **Password:** Partner@123456
- **Role:** partner
- **Display Name:** Test Partner

#### Super Admin Account
- **Email:** superadmin@maulicabs.com
- **Password:** SuperAdmin@123456
- **Role:** admin
- **Display Name:** Super Admin

## 🔧 Firebase Console Setup Instructions

### Step 1: Create Authentication Users
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: `maulicabs-d73a4`
3. Navigate to **Authentication → Users → Add User**
4. Create each user with the emails and passwords listed above

### Step 2: Create Firestore Documents
1. Go to **Firestore Database → Data**
2. Create collection `users`
3. Add documents with these exact details:

#### Admin Document
- **Document ID:** Use the UID from admin@maulicabs.com
- **Fields:**
  ```json
  {
    "uid": "<admin-uid>",
    "email": "admin@maulicabs.com",
    "displayName": "Mauli Admin",
    "role": "admin",
    "isActive": true,
    "emailVerified": true,
    "createdAt": <server-timestamp>,
    "updatedAt": <server-timestamp>
  }
  ```

#### Driver Document
- **Document ID:** Use the UID from driver@maulicabs.com
- **Fields:**
  ```json
  {
    "uid": "<driver-uid>",
    "email": "driver@maulicabs.com",
    "displayName": "Test Driver",
    "role": "driver",
    "isActive": true,
    "emailVerified": true,
    "createdAt": <server-timestamp>,
    "updatedAt": <server-timestamp>,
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

#### Customer Document
- **Document ID:** Use the UID from customer@maulicabs.com
- **Fields:**
  ```json
  {
    "uid": "<customer-uid>",
    "email": "customer@maulicabs.com",
    "displayName": "Test Customer",
    "role": "customer",
    "isActive": true,
    "emailVerified": true,
    "createdAt": <server-timestamp>,
    "updatedAt": <server-timestamp>
  }
  ```

#### Partner Document
- **Document ID:** Use the UID from partner@maulicabs.com
- **Fields:**
  ```json
  {
    "uid": "<partner-uid>",
    "email": "partner@maulicabs.com",
    "displayName": "Test Partner",
    "role": "partner",
    "isActive": true,
    "emailVerified": true,
    "createdAt": <server-timestamp>,
    "updatedAt": <server-timestamp>,
    "partnerData": {
      "companyName": "Test Transport Co",
      "businessLicense": "BT123456789",
      "isVerified": true,
      "totalVehicles": 5
    }
  }
  ```

## ✅ Quick Setup Checklist

- [ ] Create all 5 authentication users in Firebase Console
- [ ] Create corresponding Firestore documents
- [ ] Test login functionality at:
  - [ ] http://localhost:5174/admin-login (admin@maulicabs.com)
  - [ ] http://localhost:5174/driver-login (driver@maulicabs.com)
  - [ ] http://localhost:5174/login (customer@maulicabs.com)

## 🔍 Verification Steps

After setup, you can verify the accounts are working by:
1. Checking Firebase Console → Authentication → Users
2. Checking Firestore → users collection
3. Testing login with each account
4. Checking browser console for any errors

## 🚨 Security Notes

- All passwords use strong format with special characters
- Accounts are for testing only
- In production, use stronger passwords and proper email verification
- Consider implementing password reset functionality
