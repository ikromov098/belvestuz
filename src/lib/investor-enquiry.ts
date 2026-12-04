// Shared by the investor form (client) and /api/investor-enquiry (server), so the rule and length
// limit are defined once. The form asks only for an email address.
export type InvestorEnquiry = {
  email: string;
};

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const clip = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '';

// Returns the cleaned enquiry, or null when the email is missing or malformed.
export function parseEnquiry(input: unknown): InvestorEnquiry | null {
  if (!input || typeof input !== 'object') return null;
  const email = clip((input as Record<string, unknown>).email, 200);
  return isEmail(email) ? { email } : null;
}
