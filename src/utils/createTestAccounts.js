// Updated test accounts with correct Firebase credentials
const adminAccount = {
  email: 'yashrajdyp@gmail.com',
  password: 'Yashraj1111@',
  role: 'admin',
  displayName: 'Yash Admin'
};

const driverAccount = {
  email: 'dhananjay@gmail.com',
  password: 'Dhananjat1@',
  role: 'driver',
  displayName: 'Dhananjay Driver',
  vehicleAssigned: 'dezire'
};

const customerAccount = {
  email: 'customer@example.com',
  password: 'Customer123@',
  role: 'customer',
  displayName: 'Test Customer'
};

// Function to create test accounts in Firebase
const createTestAccounts = async () => {
  try {
    console.log('Test accounts configuration:');
    console.log('Admin:', adminAccount.email);
    console.log('Driver:', driverAccount.email);
    console.log('Customer:', customerAccount.email);
    
    // These accounts need to be created in Firebase Authentication
    // Use Firebase CLI or Firebase Console to create these users
    console.log('Please create these users in Firebase Console or use Firebase CLI');
  } catch (error) {
    console.error('Error with test accounts:', error);
  }
};

// Export for use in other files
export { adminAccount, driverAccount, customerAccount };
export default createTestAccounts;
