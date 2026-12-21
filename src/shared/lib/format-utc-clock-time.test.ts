import { describe, expect, it } from 'vitest';

import { formatUtcClockTime } from './format-utc-clock-time';

describe('formatUtcClockTime', () => {
  it('formats the time portion of an ISO timestamp in UTC', () => {
    expect(formatUtcClockTime('2026-12-21T14:05:09.000Z')).toBe('14:05:09 UTC');
  });
});
