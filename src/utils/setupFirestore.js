import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const setupFirestore = async () => {
  try {
    // Create Users Collection
    const usersCollection = collection(db, 'users');
    await addDoc(usersCollection, {
      email: 'admin@example.com',
      role: 'admin',
      displayName: 'Admin User',
      isActive: true,
    });
    await addDoc(usersCollection, {
      email: 'driver@example.com',
      role: 'driver',
      displayName: 'Driver User',
      isActive: true,
      driverData: {
        licenseNumber: 'DL123456',
        vehicleType: 'Sedan',
        experience: 5,
        isVerified: true,
        rating: 4.5,
        totalRides: 100,
      },
    });

    // Create Bookings Collection
    const bookingsCollection = collection(db, 'bookings');
    await addDoc(bookingsCollection, {
      driverId: 'driverId123',
      customerId: 'customerId123',
      pickupLocation: 'Location A',
      dropLocation: 'Location B',
      status: 'confirmed',
      fare: 500,
      date: new Date(),
    });

    // Create Vehicles Collection
    const vehiclesCollection = collection(db, 'vehicles');
    await addDoc(vehiclesCollection, {
      model: 'Toyota Camry',
      registrationNumber: 'MH12AB1234',
      driverId: 'driverId123',
      status: 'active',
    });

    console.log('Firestore collections set up successfully!');
  } catch (error) {
    console.error('Error setting up Firestore:', error);
  }
};

setupFirestore();
