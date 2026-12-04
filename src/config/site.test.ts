import { describe, expect, it } from 'vitest';
import { services, site, telHref, whatsappHref } from './site';

describe('site config', () => {
  it('has a digits-only WhatsApp number with country code', () => {
    expect(site.whatsapp).toMatch(/^\d{11,15}$/);
    expect(whatsappHref).toBe(`https://wa.me/${site.whatsapp}`);
  });

  it('has a dialable phone number', () => {
    expect(site.phoneDial).toMatch(/^\+\d{11,15}$/);
    expect(telHref).toBe(`tel:${site.phoneDial}`);
  });

  it('lists exactly the three areas served', () => {
    expect(site.areas).toEqual(['Noida', 'Greater Noida', 'Indirapuram']);
  });

  it('has four services, each with a name, a line and a checklist', () => {
    expect(services).toHaveLength(4);
    const ids = new Set(services.map((s) => s.id));
    expect(ids.size).toBe(4);
    for (const s of services) {
      expect(s.name.trim()).not.toBe('');
      expect(s.line.trim()).not.toBe('');
      expect(s.forWhom.trim()).not.toBe('');
      expect(s.included.length).toBeGreaterThan(0);
      s.included.forEach((item) => expect(item.trim()).not.toBe(''));
    }
  });

  it('never states facts the brief forbids', () => {
    const text = JSON.stringify({ site, services }).toLowerCase();
    for (const banned of ['eco-friendly', 'certified', 'insured', '4.9', '500+', 'years of experience']) {
      expect(text).not.toContain(banned);
    }
  });
});
