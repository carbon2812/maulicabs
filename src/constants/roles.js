export const ROLES = {
  ADMIN: 'admin',
  DRIVER: 'driver',
  CUSTOMER: 'customer',
  PARTNER: 'partner'
};

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: ['read', 'write', 'delete', 'manage_users', 'manage_bookings', 'manage_drivers', 'manage_vehicles'],
  [ROLES.DRIVER]: ['read', 'update_profile', 'view_bookings', 'update_booking_status'],
  [ROLES.CUSTOMER]: ['read', 'book_cab', 'view_bookings', 'update_profile'],
  [ROLES.PARTNER]: ['read', 'manage_vehicles', 'view_bookings', 'update_profile']
};

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Administrator',
  [ROLES.DRIVER]: 'Driver',
  [ROLES.CUSTOMER]: 'Customer',
  [ROLES.PARTNER]: 'Partner/Fleet Owner'
};

export const ROLE_DESCRIPTIONS = {
  [ROLES.ADMIN]: 'Full system access and management',
  [ROLES.DRIVER]: 'Drive vehicles and manage bookings',
  [ROLES.CUSTOMER]: 'Book cabs and manage your rides',
  [ROLES.PARTNER]: 'Manage your fleet and drivers'
};
