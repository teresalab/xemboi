import { describe, expect, it } from 'vitest';
import { pickLang } from '../src/i18n';

describe('first language', () => {
  it('follows the link, then the saved choice, then the phone', () => {
    expect(pickLang('?lang=vi&fbclid=x', 'en', 'en-US', 'Europe/Paris')).toBe('vi');
    expect(pickLang('?lang=en', 'vi', 'vi-VN', 'Asia/Ho_Chi_Minh')).toBe('en');
    expect(pickLang('', 'en', 'vi-VN', 'Asia/Ho_Chi_Minh')).toBe('en');
    expect(pickLang('?lang=xx', null, 'en-US', 'Europe/Paris')).toBe('en');
    expect(pickLang('', null, 'vi', 'Europe/Paris')).toBe('vi');
  });
  it('is Vietnamese on an English phone in Vietnam', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'Asia/Saigon']) expect(pickLang('', null, 'en-US', z)).toBe('vi');
  });
});
