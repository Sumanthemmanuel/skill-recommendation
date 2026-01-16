/**
 * Security Utilities for Input Sanitization and Validation
 * Prevents XSS attacks, SQL injection patterns, and other malicious inputs
 */

// Maximum allowed lengths for different input types
const MAX_LENGTHS = {
    name: 100,
    email: 254,
    subject: 200,
    message: 5000,
    password: 128,
    college: 200,
    default: 1000
} as const;

// Rate limiting store (in-memory, resets on page refresh)
const rateLimitStore: Map<string, { count: number; resetTime: number }> = new Map();

/**
 * Sanitize a string by removing/encoding potentially dangerous characters
 */
export function sanitizeString(input: string, maxLength?: number): string {
    if (typeof input !== 'string') {
        return '';
    }

    // Trim whitespace
    let sanitized = input.trim();

    // Enforce maximum length
    const limit = maxLength || MAX_LENGTHS.default;
    if (sanitized.length > limit) {
        sanitized = sanitized.substring(0, limit);
    }

    // Remove null bytes
    sanitized = sanitized.replace(/\0/g, '');

    // Encode HTML entities to prevent XSS
    sanitized = sanitized
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');

    // Remove common script injection patterns
    sanitized = sanitized
        .replace(/javascript:/gi, '')
        .replace(/data:/gi, 'data-blocked:')
        .replace(/vbscript:/gi, '')
        .replace(/on\w+=/gi, '');

    return sanitized;
}

/**
 * Sanitize input for display (decode for safe display after sanitizing)
 */
export function sanitizeForDisplay(input: string): string {
    if (typeof input !== 'string') {
        return '';
    }

    // Just strip dangerous patterns without encoding
    return input
        .trim()
        .replace(/\0/g, '')
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<[^>]*>/g, '')
        .replace(/javascript:/gi, '')
        .replace(/on\w+\s*=/gi, '');
}

/**
 * Validate and sanitize an email address
 */
export function sanitizeEmail(email: string): { isValid: boolean; sanitized: string } {
    if (typeof email !== 'string') {
        return { isValid: false, sanitized: '' };
    }

    // Trim and lowercase
    const sanitized = email.trim().toLowerCase().substring(0, MAX_LENGTHS.email);

    // RFC 5322 compliant email regex (simplified)
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    const isValid = emailRegex.test(sanitized) && sanitized.length >= 3 && sanitized.includes('@');

    return { isValid, sanitized };
}

/**
 * Validate password strength
 * Returns true if password meets requirements:
 * - At least 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 */
export function validatePasswordStrength(password: string): {
    isValid: boolean;
    errors: string[];
} {
    const errors: string[] = [];

    if (password.length < 8) {
        errors.push('Password must be at least 8 characters');
    }
    if (password.length > MAX_LENGTHS.password) {
        errors.push(`Password must be less than ${MAX_LENGTHS.password} characters`);
    }
    if (!/[A-Z]/.test(password)) {
        errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
        errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
        errors.push('Password must contain at least one number');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Sanitize name input
 */
export function sanitizeName(name: string): string {
    if (typeof name !== 'string') {
        return '';
    }

    // Allow letters, spaces, hyphens, apostrophes, and common diacritics
    return name
        .trim()
        .substring(0, MAX_LENGTHS.name)
        .replace(/[<>"/\\&]/g, '')
        .replace(/\s+/g, ' ');
}

/**
 * Rate limiting check
 * Returns true if action is allowed, false if rate limited
 */
export function checkRateLimit(
    key: string,
    maxAttempts: number = 5,
    windowMs: number = 60000
): { allowed: boolean; remainingAttempts: number; resetInMs: number } {
    const now = Date.now();
    const record = rateLimitStore.get(key);

    // Clean up expired records
    if (record && now > record.resetTime) {
        rateLimitStore.delete(key);
    }

    const currentRecord = rateLimitStore.get(key);

    if (!currentRecord) {
        // First attempt
        rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
        return { allowed: true, remainingAttempts: maxAttempts - 1, resetInMs: windowMs };
    }

    if (currentRecord.count >= maxAttempts) {
        // Rate limited
        return {
            allowed: false,
            remainingAttempts: 0,
            resetInMs: currentRecord.resetTime - now
        };
    }

    // Increment count
    currentRecord.count++;
    rateLimitStore.set(key, currentRecord);

    return {
        allowed: true,
        remainingAttempts: maxAttempts - currentRecord.count,
        resetInMs: currentRecord.resetTime - now
    };
}

/**
 * Reset rate limit for a key (e.g., after successful login)
 */
export function resetRateLimit(key: string): void {
    rateLimitStore.delete(key);
}

/**
 * Generate a simple CSRF-like token
 */
export function generateSessionToken(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Sanitize contact form data
 */
export function sanitizeContactForm(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
}): {
    isValid: boolean;
    errors: string[];
    sanitized: {
        name: string;
        email: string;
        subject: string;
        message: string;
    };
} {
    const errors: string[] = [];

    const name = sanitizeName(data.name);
    if (name.length < 2) {
        errors.push('Name must be at least 2 characters');
    }

    const emailResult = sanitizeEmail(data.email);
    if (!emailResult.isValid) {
        errors.push('Please enter a valid email address');
    }

    const subject = sanitizeString(data.subject, MAX_LENGTHS.subject);
    if (subject.length < 1) {
        errors.push('Please select a subject');
    }

    const message = sanitizeForDisplay(data.message).substring(0, MAX_LENGTHS.message);
    if (message.length < 10) {
        errors.push('Message must be at least 10 characters');
    }

    return {
        isValid: errors.length === 0,
        errors,
        sanitized: {
            name,
            email: emailResult.sanitized,
            subject,
            message
        }
    };
}
