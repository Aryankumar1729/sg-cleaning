import { describe, expect, it } from 'vitest';
import {
  buildBusinessMessage,
  buildQuoteMessage,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatDate,
  isValidPhone,
  validateBooking,
  validateBusinessQuote,
  type Booking,
  type BusinessQuote,
} from './whatsapp';

const complete: Booking = {
  name: 'Asha Verma',
  phone: '98765 43210',
  area: 'Noida',
  service: 'Home deep clean',
  date: '2026-12-24',
  notes: '2BHK & balcony\nkitchen first',
};

describe('isValidPhone', () => {
  it.each(['9876543210', '98765 43210', '+91 98765 43210', '+919876543210', '09876543210', '(011) 2345-6789'])(
    'accepts %s',
    (n) => expect(isValidPhone(n)).toBe(true),
  );
  it.each(['', '12345', '98765 4321', 'abcdefghij', '+1 98765 43210 9'])('rejects %s', (n) =>
    expect(isValidPhone(n)).toBe(false),
  );
});

describe('validateBooking', () => {
  it('passes a complete booking', () => {
    expect(validateBooking(complete)).toEqual({});
  });

  it('requires name, phone, area and service, but not date or notes', () => {
    const errors = validateBooking({ name: ' ', phone: '', area: '', service: '' });
    expect(Object.keys(errors).sort()).toEqual(['area', 'name', 'phone', 'service']);
  });

  it('flags a phone that is present but incomplete', () => {
    expect(validateBooking({ ...complete, phone: '12345' }).phone).toMatch(/incomplete/);
  });
});

describe('formatDate', () => {
  it('formats ISO dates', () => expect(formatDate('2026-12-24')).toBe('24 Dec 2026'));
  it('passes other text through', () => expect(formatDate('next Monday')).toBe('next Monday'));
});

describe('buildWhatsAppMessage', () => {
  it('lists every answer, one per line', () => {
    expect(buildWhatsAppMessage(complete)).toBe(
      [
        'Hello S.G Shine & Shield, I’d like to book a clean.',
        '',
        'Name: Asha Verma',
        'Phone: 98765 43210',
        'Area: Noida',
        'Service: Home deep clean',
        'Preferred date: 24 Dec 2026',
        'Notes: 2BHK & balcony\nkitchen first',
      ].join('\n'),
    );
  });

  it('leaves out empty optional fields', () => {
    const msg = buildWhatsAppMessage({ ...complete, date: '', notes: '  ' });
    expect(msg).not.toMatch(/Preferred date|Notes/);
  });
});

describe('buildWhatsAppUrl', () => {
  it('strips everything but digits from the number', () => {
    expect(buildWhatsAppUrl('+91 98765-43210')).toBe('https://wa.me/919876543210');
  });

  it('encodes the message so it survives the URL', () => {
    const message = 'Notes: 2BHK & balcony\nरसोई पहले';
    const url = buildWhatsAppUrl('919876543210', message);
    expect(url.startsWith('https://wa.me/919876543210?text=')).toBe(true);
    expect(url).not.toMatch(/\s/); // spaces and line breaks are encoded
    expect(url).not.toContain('&'); // an "&" in the notes must not start a new parameter
    expect(new URL(url).searchParams.get('text')).toBe(message);
  });

  it('refuses an empty number', () => {
    expect(() => buildWhatsAppUrl('n/a')).toThrow();
  });
});

describe('buildQuoteMessage', () => {
  it('lists every ticked service in one line', () => {
    expect(buildQuoteMessage(['Kitchen deep clean', 'Sofa & upholstery'])).toBe(
      'Hello S.G Shine & Shield, I’d like a quote for: Kitchen deep clean, Sofa & upholstery.',
    );
  });

  it('adds the area on its own line when one is chosen', () => {
    expect(buildQuoteMessage(['Water tank cleaning'], 'Noida')).toBe(
      'Hello S.G Shine & Shield, I’d like a quote for: Water tank cleaning.\nArea: Noida',
    );
  });

  it('asks in general when nothing is ticked, and ignores blanks', () => {
    expect(buildQuoteMessage([' ', ''], '  ')).toBe('Hello S.G Shine & Shield, I’d like a quote for a deep clean.');
  });

  it('survives the WhatsApp URL with its "&" intact', () => {
    const message = buildQuoteMessage(['Sofa & upholstery'], 'Indirapuram');
    expect(new URL(buildWhatsAppUrl('919876543210', message)).searchParams.get('text')).toBe(message);
  });
});

describe('business quotes', () => {
  const office: BusinessQuote = {
    business: 'Brightline Studio',
    name: 'Ravi Mehta',
    phone: '+91 98765 43210',
    area: 'Greater Noida',
    space: 'Office',
    frequency: 'Weekly',
    size: '2400',
    notes: 'After 7pm please',
  };

  it('accepts a complete request', () => {
    expect(validateBusinessQuote(office)).toEqual({});
  });

  it('names every missing required field', () => {
    const errors = validateBusinessQuote({ business: '', name: '', phone: '123', area: '', space: '', frequency: '' });
    expect(Object.keys(errors).sort()).toEqual(['area', 'business', 'frequency', 'name', 'phone', 'space']);
    expect(errors.phone).toMatch(/incomplete/);
  });

  it('writes the message in a fixed order, with optional lines only when filled', () => {
    expect(buildBusinessMessage(office)).toBe(
      [
        'Hello S.G Shine & Shield, I’d like a quote for business cleaning.',
        '',
        'Business: Brightline Studio',
        'Name: Ravi Mehta',
        'Phone: +91 98765 43210',
        'Area: Greater Noida',
        'Space: Office',
        'Size: about 2400 sq ft',
        'How often: Weekly',
        'Notes: After 7pm please',
      ].join('\n'),
    );
    expect(buildBusinessMessage({ ...office, size: ' ', notes: '' })).not.toMatch(/Size|Notes/);
  });
});
