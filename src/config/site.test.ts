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

  it('has eleven services, each with a group, a name, a line and a checklist', () => {
    expect(services).toHaveLength(11);
    expect(new Set(services.map((s) => s.id)).size).toBe(11);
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

  it('only points services at media slots that exist', () => {
    for (const s of services) {
      if (!s.media) continue;
      if ('photo' in s.media) expect(photos).toHaveProperty(s.media.photo);
      else expect(videos).toHaveProperty(s.media.video);
    }
  });

  it('credits every stand-in picture', () => {
    const pictures = [...Object.values(photos), ...Object.values(videos).map((v) => v.poster)];
    expect(standInCredits).toHaveLength(pictures.filter((p) => p.credit).length);
    for (const c of standInCredits) {
      expect(c.href).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(c.author.trim()).not.toBe('');
      expect(c.license).toMatch(/^(CC|Public domain)/);
    }
  });

  it('never states facts the brief forbids', () => {
    const text = JSON.stringify({ site, services, groups, labels: Object.values(videos).map((v) => v.label) }).toLowerCase();
    for (const banned of ['eco-friendly', 'certified', 'insured', '4.9', '500+', 'years of experience', 'sanitis', 'disinfect', 'germ', 'mould', 'mold', 'drinking water', 'potable']) {
      expect(text).not.toContain(banned);
    }
  });
});
