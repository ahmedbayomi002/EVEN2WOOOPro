// @vitest-environment node

import { describe, expect, it } from 'vitest';

import { GET } from './route';

describe('GET /api/health', () => {
  it('returns a cache-free liveness report without extra fields', async () => {
    const response = GET();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(response.headers.get('cache-control')).toBe('no-store');

    const body = (await response.json()) as Record<string, unknown>;

    expect(Object.keys(body).sort()).toEqual([
      'checkedAt',
      'service',
      'status',
    ]);
    expect(body.status).toBe('ok');
    expect(body.service).toBe('even2woo-web');
    expect(typeof body.checkedAt).toBe('string');
    expect(Number.isNaN(Date.parse(body.checkedAt as string))).toBe(false);
  });
});
