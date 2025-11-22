import { isValidEmail, isEmpty } from '@simple-monorepo/validators';

/**
 * Sanitizes an email string by trimming and validating it
 */
export function sanitizeEmail(email: string): string | null {
  const trimmed = email.trim().toLowerCase();
  return isValidEmail(trimmed) ? trimmed : null;
}

/**
 * Sanitizes a string by removing HTML tags
 */
export function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]*>/g, '');
}

/**
 * Sanitizes a string by trimming and checking if it's empty
 * Returns null if empty, trimmed string otherwise
 */
export function sanitizeString(input: string): string | null {
  const trimmed = input.trim();
  return isEmpty(trimmed) ? null : trimmed;
}

/**
 * Sanitizes a phone number by removing non-numeric characters
 */
export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, '');
}
