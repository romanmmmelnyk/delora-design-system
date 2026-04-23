/**
 * Shared validation rules and utilities
 * These rules should align with backend signup validation (e.g. StartRegistrationDto for POST /registration/start).
 */

// Validation rules
export const validationRules = {
  firstName: {
    required: true,
    minLength: 1,
    maxLength: 100,
    pattern: /^[a-zA-Z\s'-]+$/,
    messages: {
      required: 'First name is required',
      minLength: 'First name must be at least 1 character',
      maxLength: 'First name must be less than 100 characters',
      pattern: 'First name can only contain letters, spaces, hyphens, and apostrophes',
    },
  },
  lastName: {
    required: true,
    minLength: 1,
    maxLength: 100,
    pattern: /^[a-zA-Z\s'-]+$/,
    messages: {
      required: 'Last name is required',
      minLength: 'Last name must be at least 1 character',
      maxLength: 'Last name must be less than 100 characters',
      pattern: 'Last name can only contain letters, spaces, hyphens, and apostrophes',
    },
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    messages: {
      required: 'Email is required',
      pattern: 'Email must be a valid email address',
    },
  },
  password: {
    required: true,
    minLength: 8,
    maxLength: 128,
    hasNumber: true,
    hasUppercase: true,
    messages: {
      required: 'Password is required',
      minLength: 'Password must be at least 8 characters',
      maxLength: 'Password must be less than 128 characters',
      hasNumber: 'Password must contain at least one number',
      hasUppercase: 'Password must contain at least one uppercase letter',
    },
  },
  confirmPassword: {
    required: true,
    messages: {
      required: 'Please confirm your password',
      match: 'Passwords do not match',
    },
  },
};

/**
 * Validate a single field
 * @param {string} fieldName - Name of the field
 * @param {any} value - Value to validate
 * @param {object} formData - Full form data (for cross-field validation like password match)
 * @returns {string} Error message or empty string if valid
 */
export function validateField(fieldName, value, formData = {}) {
  const rule = validationRules[fieldName];
  if (!rule) {
    return '';
  }

  const trimmedValue = typeof value === 'string' ? value.trim() : value;

  // Check required
  if (rule.required) {
    if (!trimmedValue || trimmedValue.length === 0) {
      return rule.messages.required;
    }
  }

  // Skip other validations if field is empty and not required
  if (!trimmedValue || trimmedValue.length === 0) {
    return '';
  }

  // Check minLength
  if (rule.minLength && trimmedValue.length < rule.minLength) {
    return rule.messages.minLength;
  }

  // Check maxLength
  if (rule.maxLength && trimmedValue.length > rule.maxLength) {
    return rule.messages.maxLength;
  }

  // Check pattern
  if (rule.pattern && !rule.pattern.test(trimmedValue)) {
    return rule.messages.pattern;
  }

  // Special validation for password
  if (fieldName === 'password') {
    // Check for at least one number
    if (rule.hasNumber && !/\d/.test(trimmedValue)) {
      return rule.messages.hasNumber;
    }
    // Check for at least one uppercase letter
    if (rule.hasUppercase && !/[A-Z]/.test(trimmedValue)) {
      return rule.messages.hasUppercase;
    }
  }

  // Special validation for confirmPassword
  if (fieldName === 'confirmPassword' && formData.password) {
    if (trimmedValue !== formData.password) {
      return rule.messages.match;
    }
  }

  return '';
}

/**
 * Validate entire form
 * @param {object} formData - Form data object
 * @returns {object} Object with field names as keys and error messages as values
 */
export function validateForm(formData) {
  const errors = {};

  // Validate all fields
  Object.keys(validationRules).forEach((fieldName) => {
    const error = validateField(fieldName, formData[fieldName], formData);
    if (error) {
      errors[fieldName] = error;
    }
  });

  return errors;
}

/**
 * Check if form is valid
 * @param {object} formData - Form data object
 * @returns {boolean} True if form is valid
 */
export function isFormValid(formData) {
  const errors = validateForm(formData);
  return Object.keys(errors).length === 0;
}


