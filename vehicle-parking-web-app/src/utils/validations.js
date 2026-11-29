import { VALIDATION_RULES, ERROR_MESSAGES } from './constants.js';

/**
 * Validation utility functions
 */

// Email validation
export const validateEmail = (email) => {
  if (!email) return ERROR_MESSAGES.REQUIRED;
  if (!VALIDATION_RULES.EMAIL_REGEX.test(email)) return ERROR_MESSAGES.INVALID_EMAIL;
  return null;
};

// Phone number validation
export const validatePhone = (phone) => {
  if (!phone) return ERROR_MESSAGES.REQUIRED;
  if (!VALIDATION_RULES.PHONE_REGEX.test(phone)) return ERROR_MESSAGES.INVALID_PHONE;
  return null;
};

// Password validation
export const validatePassword = (password) => {
  if (!password) return ERROR_MESSAGES.REQUIRED;
  if (password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) return ERROR_MESSAGES.PASSWORD_TOO_SHORT;
  return null;
};

// Name validation
export const validateName = (name) => {
  if (!name) return ERROR_MESSAGES.REQUIRED;
  if (name.length < VALIDATION_RULES.NAME_MIN_LENGTH) return ERROR_MESSAGES.NAME_TOO_SHORT;
  if (name.length > VALIDATION_RULES.NAME_MAX_LENGTH) return ERROR_MESSAGES.NAME_TOO_LONG;
  return null;
};

// Vehicle number validation
export const validateVehicleNumber = (vehicleNumber) => {
  if (!vehicleNumber) return ERROR_MESSAGES.REQUIRED;
  if (!VALIDATION_RULES.VEHICLE_NUMBER_REGEX.test(vehicleNumber.toUpperCase())) {
    return ERROR_MESSAGES.INVALID_VEHICLE_NUMBER;
  }
  return null;
};

// Required field validation
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

// Date validation
export const validateDate = (date, fieldName = 'Date') => {
  if (!date) return `${fieldName} is required`;

  const selectedDate = new Date(date);
  const now = new Date();

  if (selectedDate < now) {
    return `${fieldName} cannot be in the past`;
  }

  return null;
};

// Time slot validation
export const validateTimeSlot = (hours) => {
  if (!hours || hours < 1) return 'Please select a valid time slot';
  if (hours > 24) return 'Maximum booking time is 24 hours';
  return null;
};

// Vehicle type validation
export const validateVehicleType = (type) => {
  const validTypes = ['car', 'bike', 'truck'];
  if (!type) return 'Please select a vehicle type';
  if (!validTypes.includes(type)) return 'Invalid vehicle type';
  return null;
};

// Form validation helper
export const validateForm = (formData, validationRules) => {
  const errors = {};

  Object.keys(validationRules).forEach(field => {
    const rule = validationRules[field];
    const value = formData[field];
    const error = rule(value);

    if (error) {
      errors[field] = error;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Login form validation
export const validateLoginForm = (formData) => {
  return validateForm(formData, {
    email: validateEmail,
    password: (password) => validateRequired(password, 'Password'),
  });
};

// Register form validation
export const validateRegisterForm = (formData) => {
  return validateForm(formData, {
    name: validateName,
    email: validateEmail,
    phone: validatePhone,
    password: validatePassword,
  });
};

// Vehicle form validation
export const validateVehicleForm = (formData) => {
  return validateForm(formData, {
    number: validateVehicleNumber,
    type: validateVehicleType,
    model: (model) => validateRequired(model, 'Vehicle model'),
  });
};

// Booking form validation
export const validateBookingForm = (formData) => {
  return validateForm(formData, {
    vehicleId: (id) => validateRequired(id, 'Please select a vehicle'),
    slotId: (id) => validateRequired(id, 'Please select a parking slot'),
    hours: validateTimeSlot,
    startTime: validateDate,
  });
};

// Payment form validation
export const validatePaymentForm = (formData) => {
  return validateForm(formData, {
    cardNumber: (number) => {
      if (!number) return 'Card number is required';
      if (number.replace(/\s/g, '').length !== 16) return 'Invalid card number';
      return null;
    },
    expiryDate: (date) => {
      if (!date) return 'Expiry date is required';
      const [month, year] = date.split('/');
      if (!month || !year) return 'Invalid expiry date format (MM/YY)';
      const expiry = new Date(2000 + parseInt(year), parseInt(month) - 1);
      if (expiry < new Date()) return 'Card has expired';
      return null;
    },
    cvv: (cvv) => {
      if (!cvv) return 'CVV is required';
      if (cvv.length !== 3) return 'CVV must be 3 digits';
      return null;
    },
    name: validateName,
  });
};

// Sanitize input (basic XSS prevention)
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// Validate file upload
export const validateFile = (file, allowedTypes = [], maxSize = 0) => {
  if (!file) return 'Please select a file';

  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`;
  }

  if (maxSize > 0 && file.size > maxSize) {
    return `File size too large. Maximum size: ${Math.round(maxSize / 1024 / 1024)}MB`;
  }

  return null;
};