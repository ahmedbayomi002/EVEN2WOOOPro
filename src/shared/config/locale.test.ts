import { describe, expect, it } from 'vitest';

import {
  DEFAULT_LOCALE,
  getLocaleDirection,
  SUPPORTED_LOCALES,
} from './locale';

describe('locale configuration', () => {
  it('supports Arabic and English with English as the default', () => {
    expect(SUPPORTED_LOCALES).toEqual(['ar', 'en']);
    expect(DEFAULT_LOCALE).toBe('en');
  });

  it('maps locales to their text direction', () => {
    expect(getLocaleDirection('en')).toBe('ltr');
    expect(getLocaleDirection('ar')).toBe('rtl');
  });
});
