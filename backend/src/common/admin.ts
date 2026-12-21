/**
 * Site admins are listed by email in ADMIN_EMAILS (comma-separated), so the
 * addresses live only in the server's settings, never in the code.
 * Emails are compared trimmed and lowercased, like sign-up stores them.
 */
export function parseAdminEmails(value: string | undefined): string[] {
  return (value ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return parseAdminEmails(process.env.ADMIN_EMAILS).includes(email.trim().toLowerCase());
}

/**
 * Owners are the emails in ADMIN_EMAILS: always admins, and they can't be
 * demoted, suspended or removed from the admin panel.
 * Other members become admins when an admin gives them the "admin" role.
 */
export function isOwnerEmail(email: string | null | undefined): boolean {
  return isAdminEmail(email);
}

export function isAdminUser(user: { email: string; role?: string | null }): boolean {
  return isOwnerEmail(user.email) || user.role === 'admin';
}
