import { DATE_FORMATS, STATUS_COLORS, BOOKING_STATUS_COLORS } from './constants.js';

/**
 * Utility helper functions
 */

// Format currency (Indian Rupees)
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
  }).format(amount);
};

// Format date
export const formatDate = (date, format = DATE_FORMATS.DISPLAY) => {
  if (!date) return '';

  const d = new Date(date);

  switch (format) {
    case DATE_FORMATS.DISPLAY:
      return d.toLocaleDateString('en-IN');
    case DATE_FORMATS.DATE_TIME:
      return d.toLocaleString('en-IN');
    case DATE_FORMATS.TIME_ONLY:
      return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    case DATE_FORMATS.API:
      return d.toISOString();
    default:
      return d.toLocaleDateString();
  }
};

// Calculate duration between two dates
export const calculateDuration = (startTime, endTime) => {
  const start = new Date(startTime);
  const end = new Date(endTime);
  const diffMs = end - start;
  const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));

  return Math.max(1, diffHours); // Minimum 1 hour
};

// Get status color
export const getStatusColor = (status, type = 'slot') => {
  if (type === 'booking') {
    return BOOKING_STATUS_COLORS[status] || '#6B7280';
  }
  return STATUS_COLORS[status] || '#6B7280';
};

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function
export const throttle = (func, limit) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Check if date is today
export const isToday = (date) => {
  const today = new Date();
  const checkDate = new Date(date);
  return today.toDateString() === checkDate.toDateString();
};

// Check if date is in the past
export const isPast = (date) => {
  return new Date(date) < new Date();
};

// Check if date is in the future
export const isFuture = (date) => {
  return new Date(date) > new Date();
};

// Get time ago string
export const getTimeAgo = (date) => {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now - past;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

  return formatDate(date);
};

// Format vehicle number (add spaces for readability)
export const formatVehicleNumber = (number) => {
  if (!number) return '';
  // Convert to uppercase and add spaces
  return number.toUpperCase().replace(/([A-Z]{2})(\d{2})([A-Z]{1,2})(\d{4})/, '$1 $2 $3 $4');
};

// Get vehicle type icon
export const getVehicleIcon = (type) => {
  const icons = {
    car: '🚗',
    bike: '🏍️',
    truck: '🚛',
  };
  return icons[type] || '🚗';
};

// Calculate parking fee
export const calculateParkingFee = (hours, vehicleType = 'car', rates = null) => {
  const defaultRates = { car: 50, bike: 20, truck: 100 };
  const parkingRates = rates || defaultRates;
  const rate = parkingRates[vehicleType] || parkingRates.car;

  return Math.max(1, hours) * rate;
};

// Generate QR code data for booking
export const generateBookingQR = (booking) => {
  return JSON.stringify({
    id: booking.id,
    slotNumber: booking.slotNumber,
    vehicleNumber: booking.vehicleNumber,
    startTime: booking.startTime,
    endTime: booking.endTime,
  });
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number format
export const isValidPhone = (phone) => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Deep clone object
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));

  const cloned = {};
  Object.keys(obj).forEach(key => {
    cloned[key] = deepClone(obj[key]);
  });
  return cloned;
};

// Check if object is empty
export const isEmpty = (obj) => {
  if (!obj) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  if (typeof obj === 'string') return obj.trim().length === 0;
  return false;
};

// Sleep/delay function
export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Generate random color
export const getRandomColor = () => {
  const colors = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4'];
  return colors[Math.floor(Math.random() * colors.length)];
};

// Local storage helpers with error handling
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error getting ${key} from localStorage:`, error);
      return null;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting ${key} in localStorage:`, error);
      return false;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
      return false;
    }
  },
};