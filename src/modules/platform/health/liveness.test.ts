import { describe, expect, it } from 'vitest';

import { createLivenessReport } from './liveness';

describe('createLivenessReport', () => {
  it('returns a deterministic ok report for the supplied time', () => {
    const now = new Date('2026-12-21T14:05:09.000Z');

    expect(createLivenessReport(now)).toEqual({
      status: 'ok',
      service: 'even2woo-web',
      checkedAt: '2026-12-21T14:05:09.000Z',
    });
  });
});
