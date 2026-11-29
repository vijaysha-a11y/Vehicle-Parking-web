// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Parking Constants
export const PARKING_RATES = {
  car: 50,      // ₹50 per hour
  bike: 20,     // ₹20 per hour
  truck: 100,   // ₹100 per hour
};

export const VEHICLE_TYPES = [
  { value: 'car', label: 'Car', icon: '🚗' },
  { value: 'bike', label: 'Bike', icon: '🏍️' },
  { value: 'truck', label: 'Truck', icon: '🚛' },
];

export const SLOT_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  MAINTENANCE: 'maintenance',
  RESERVED: 'reserved',
};

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
};

// UI Constants
export const STATUS_COLORS = {
  [SLOT_STATUS.AVAILABLE]: '#10B981',    // green
  [SLOT_STATUS.OCCUPIED]: '#EF4444',     // red
  [SLOT_STATUS.MAINTENANCE]: '#F59E0B',  // yellow
  [SLOT_STATUS.RESERVED]: '#8B5CF6',     // purple
};

export const BOOKING_STATUS_COLORS = {
  [BOOKING_STATUS.PENDING]: '#F59E0B',   // yellow
  [BOOKING_STATUS.CONFIRMED]: '#10B981', // green
  [BOOKING_STATUS.ACTIVE]: '#3B82F6',    // blue
  [BOOKING_STATUS.COMPLETED]: '#6B7280', // gray
  [BOOKING_STATUS.CANCELLED]: '#EF4444', // red
  [BOOKING_STATUS.EXPIRED]: '#9CA3AF',   // light gray
};

// Time Constants
export const TIME_SLOTS = [
  { value: 1, label: '1 Hour' },
  { value: 2, label: '2 Hours' },
  { value: 4, label: '4 Hours' },
  { value: 8, label: '8 Hours' },
  { value: 12, label: '12 Hours' },
  { value: 24, label: '24 Hours' },
];

// Validation Constants
export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[6-9]\d{9}$/,
  VEHICLE_NUMBER_REGEX: /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/,
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
};

// Error Messages
export const ERROR_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid 10-digit phone number',
  INVALID_VEHICLE_NUMBER: 'Please enter a valid vehicle number (e.g., KA01AB1234)',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters long',
  NAME_TOO_SHORT: 'Name must be at least 2 characters long',
  NAME_TOO_LONG: 'Name must be less than 50 characters long',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  SERVER_ERROR: 'Server error. Please try again later.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGOUT_SUCCESS: 'Logout successful!',
  BOOKING_SUCCESS: 'Booking confirmed successfully!',
  VEHICLE_ADDED: 'Vehicle added successfully!',
  PAYMENT_SUCCESS: 'Payment completed successfully!',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  PARKING_SLOTS: '/slots',
  BOOKING_HISTORY: '/history',
  ADD_VEHICLE: '/add-vehicle',
  PAYMENT: '/payment',
  PROFILE: '/profile',
  NOT_FOUND: '*',
};

// Date/Time Formats
export const DATE_FORMATS = {
  DISPLAY: 'DD/MM/YYYY',
  API: 'YYYY-MM-DDTHH:mm:ssZ',
  TIME_ONLY: 'HH:mm',
  DATE_TIME: 'DD/MM/YYYY HH:mm',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  MAX_FILES: 5,
};