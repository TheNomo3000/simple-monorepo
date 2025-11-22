# @simple-monorepo/sanitizers

TypeScript sanitization utilities library with validation support.

## Features

- Email sanitization with validation
- HTML tag stripping
- String sanitization
- Phone number sanitization

## Installation

```bash
pnpm install @simple-monorepo/sanitizers
```

## Usage

```typescript
import { sanitizeEmail, stripHtmlTags, sanitizeString, sanitizePhoneNumber } from '@simple-monorepo/sanitizers';

// Sanitize and validate email
const email = sanitizeEmail('  User@Example.COM  ');
console.log(email); // 'user@example.com'

// Strip HTML tags
const clean = stripHtmlTags('<p>Hello <strong>World</strong></p>');
console.log(clean); // 'Hello World'

// Sanitize string (returns null if empty)
const text = sanitizeString('  Hello  ');
console.log(text); // 'Hello'

// Sanitize phone number
const phone = sanitizePhoneNumber('+1 (555) 123-4567');
console.log(phone); // '15551234567'
```

## Dependencies

This library depends on `@simple-monorepo/validators` for validation functionality.
