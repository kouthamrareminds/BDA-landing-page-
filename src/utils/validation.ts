export interface ParticipantInfo {
  fullName: string;
  email: string;
  contactNumber: string;
  organisation: string;
}

export interface FieldValidationResult {
  valid: boolean;
  error?: string;
  normalised: string;
}

export function validateFullName(value: string): FieldValidationResult {
  const trimmed = value.trim().replace(/\s+/g, ' ');
  if (!trimmed) {
    return { valid: false, error: 'Please enter your full name.', normalised: '' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters.', normalised: trimmed };
  }
  // Allow letters (including Unicode), spaces, periods (initials), hyphens, apostrophes
  const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u;
  if (!namePattern.test(trimmed)) {
    return {
      valid: false,
      error: 'Please enter a valid name using letters, spaces, initials, hyphens, or apostrophes.',
      normalised: trimmed,
    };
  }
  return { valid: true, normalised: trimmed };
}

export function validateEmail(value: string): FieldValidationResult {
  const normalised = value.trim().toLowerCase();
  if (!normalised) {
    return { valid: false, error: 'Please enter your email address.', normalised: '' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(normalised)) {
    return { valid: false, error: 'Please enter a valid email address.', normalised };
  }
  return { valid: true, normalised };
}

export function validateContactNumber(value: string): FieldValidationResult {
  const raw = value.trim();
  if (!raw) {
    return { valid: false, error: 'Please enter your contact number.', normalised: '' };
  }

  // Strip spaces, hyphens, parentheses
  const cleaned = raw.replace(/[\s()-]/g, '');

  // If user enters 10 digits without country code, default to +91
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return { valid: true, normalised: `+91${cleaned}` };
  }

  // If user enters 0 followed by 10-digit Indian mobile
  if (/^0[6-9]\d{9}$/.test(cleaned)) {
    return { valid: true, normalised: `+91${cleaned.slice(1)}` };
  }

  // If user enters +91 or 91 followed by 10 digits
  if (/^\+?91[6-9]\d{9}$/.test(cleaned)) {
    const digits = cleaned.replace(/^\+?91/, '');
    return { valid: true, normalised: `+91${digits}` };
  }

  // If +91 is entered with invalid Indian mobile (e.g. starts with 1-5 or wrong length)
  if (/^\+?91\d+$/.test(cleaned)) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).',
      normalised: cleaned.startsWith('+') ? cleaned : `+${cleaned}`,
    };
  }

  // International number with explicit + country code (E.164: 8 to 15 digits)
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return { valid: true, normalised: cleaned };
  }

  return {
    valid: false,
    error: 'Enter a valid 10-digit Indian mobile number or international number with country code (e.g. +919876543210).',
    normalised: cleaned,
  };
}

export function validateOrganisation(value: string): FieldValidationResult {
  const trimmed = value.trim().replace(/\s+/g, ' ');
  if (!trimmed) {
    return { valid: false, error: 'Please enter your organisation name.', normalised: '' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'Organisation name must be at least 2 characters.', normalised: trimmed };
  }
  return { valid: true, normalised: trimmed };
}

export function validateParticipant(info: ParticipantInfo): {
  valid: boolean;
  normalised: ParticipantInfo;
  errors: Partial<Record<keyof ParticipantInfo, string>>;
} {
  const nameRes = validateFullName(info.fullName);
  const emailRes = validateEmail(info.email);
  const contactRes = validateContactNumber(info.contactNumber);
  const orgRes = validateOrganisation(info.organisation);

  const errors: Partial<Record<keyof ParticipantInfo, string>> = {};
  if (!nameRes.valid) errors.fullName = nameRes.error;
  if (!emailRes.valid) errors.email = emailRes.error;
  if (!contactRes.valid) errors.contactNumber = contactRes.error;
  if (!orgRes.valid) errors.organisation = orgRes.error;

  return {
    valid: nameRes.valid && emailRes.valid && contactRes.valid && orgRes.valid,
    normalised: {
      fullName: nameRes.normalised,
      email: emailRes.normalised,
      contactNumber: contactRes.normalised,
      organisation: orgRes.normalised,
    },
    errors,
  };
}
