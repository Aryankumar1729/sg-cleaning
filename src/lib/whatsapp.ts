// Pure booking logic: turns the form's answers into a WhatsApp message and link.
// No DOM here, so it can be unit-tested.

export interface Booking {
  name: string;
  phone: string;
  area: string;
  service: string;
  date?: string;
  notes?: string;
}

export type BookingField = keyof Booking;
export type BookingErrors = Partial<Record<BookingField, string>>;

/** Indian number: optional +91 or 0, then 10 digits; spaces, dashes and brackets allowed. */
export function isValidPhone(raw: string): boolean {
  const compact = raw.replace(/[\s\-()]/g, '');
  return /^(?:\+?91|0)?\d{10}$/.test(compact);
}

/** Field order matters: the form focuses the first invalid field in this order. */
export const FIELD_ORDER: BookingField[] = ['name', 'phone', 'area', 'service', 'date', 'notes'];

export function validateBooking(b: Booking): BookingErrors {
  const errors: BookingErrors = {};
  if (!b.name.trim()) errors.name = 'Add your name so we know who to reply to.';
  if (!b.phone.trim()) errors.phone = 'Add a phone number we can reach you on.';
  else if (!isValidPhone(b.phone)) errors.phone = 'That number looks incomplete. Write it as 98765 43210.';
  if (!b.area.trim()) errors.area = 'Choose your area.';
  if (!b.service.trim()) errors.service = 'Choose a service.';
  return errors;
}

/** Formats an ISO date (2026-12-24) as "24 Dec 2026"; anything else passes through. */
export function formatDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[Number(m[2]) - 1];
  return month ? `${Number(m[3])} ${month} ${m[1]}` : iso;
}

export function buildWhatsAppMessage(b: Booking): string {
  const lines = [
    'Hello S.G Shine and Shield, I’d like to book a clean.',
    '',
    `Name: ${b.name.trim()}`,
    `Phone: ${b.phone.trim()}`,
    `Area: ${b.area.trim()}`,
    `Service: ${b.service.trim()}`,
  ];
  if (b.date?.trim()) lines.push(`Preferred date: ${formatDate(b.date.trim())}`);
  if (b.notes?.trim()) lines.push(`Notes: ${b.notes.trim()}`);
  return lines.join('\n');
}

/** wa.me wants the number as digits only, with country code. */
/**
 * The quote request the home page builds as services are ticked.
 * Nothing ticked asks for a quote in general; an area is added when one is chosen.
 */
export function buildQuoteMessage(serviceNames: string[], area?: string): string {
  const names = serviceNames.map((n) => n.trim()).filter(Boolean);
  const lines = [
    names.length
      ? `Hello S.G Shine and Shield, I’d like a quote for: ${names.join(', ')}.`
      : 'Hello S.G Shine and Shield, I’d like a quote for a deep clean.',
  ];
  if (area?.trim()) lines.push(`Area: ${area.trim()}`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '');
  if (!digits) throw new Error('WhatsApp number is empty');
  return message ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : `https://wa.me/${digits}`;
}
