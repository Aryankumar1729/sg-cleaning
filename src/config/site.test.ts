import { describe, expect, it } from 'vitest';
import { groups, services, site, telHref, whatsappHref } from './site';
import { photos, standInCredits, videos } from './media';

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

  it('has twelve services, each with a group, a name, a line and a checklist', () => {
    expect(services).toHaveLength(12);
    expect(new Set(services.map((s) => s.id)).size).toBe(12);
    const groupIds = groups.map((g) => g.id);
    for (const s of services) {
      expect(groupIds).toContain(s.group);
      expect(s.name.trim()).not.toBe('');
      expect(s.line.trim()).not.toBe('');
      expect(s.forWhom.trim()).not.toBe('');
      expect(s.included.length).toBeGreaterThan(0);
      s.included.forEach((item) => expect(item.trim()).not.toBe(''));
    }
  });

  it('keeps the ids older links use', () => {
    const ids = services.map((s) => s.id);
    expect(ids).toContain('home');
    expect(ids).toContain('office');
  });

  it('gives every group at least one service', () => {
    for (const g of groups) expect(services.some((s) => s.group === g.id)).toBe(true);
  });

  it('has a photo for every service', () => {
    for (const s of services) {
      expect(photos).toHaveProperty(s.id);
    }
  });

  it('credits every stand-in picture', () => {
    // every photo on the site is credited once; video posters only once their video is live
    const shown = [...Object.values(photos), ...Object.values(videos).filter((v) => v.src).map((v) => v.poster)];
    for (const p of shown) if (p.credit) expect(standInCredits.map((c) => c.href)).toContain(p.credit.href);
    expect(new Set(standInCredits.map((c) => c.href)).size).toBe(standInCredits.length);
    for (const c of standInCredits) {
      expect(c.href).toMatch(/^https:\/\/(commons\.wikimedia\.org\/wiki\/File:|www\.pexels\.com\/photo\/)/);
      expect(c.author.trim()).not.toBe('');
      expect(c.license).toMatch(/^(CC|Public domain|Pexels License)/);
    }
  });

  it('never states facts the brief forbids', () => {
    const text = JSON.stringify({ site, services, groups, labels: Object.values(videos).map((v) => v.label) }).toLowerCase();
    for (const banned of ['eco-friendly', 'certified', 'insured', '4.9', '500+', 'years of experience', 'sanitis', 'disinfect', 'germ', 'mould', 'mold', 'drinking water', 'potable']) {
      expect(text).not.toContain(banned);
    }
  });
});
