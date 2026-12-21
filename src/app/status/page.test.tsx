import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import StatusPage from './page';

describe('StatusPage', () => {
  it('reports the application process without claiming external services', () => {
    render(<StatusPage />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'EVEN2WOO Reports status',
    );
    expect(screen.getByRole('status').textContent).toBe('Operational');
    expect(
      screen.getByRole('heading', { name: 'Not connected yet' }),
    ).toBeTruthy();
    expect(screen.queryByText(/all systems operational/i)).toBeNull();
    expect(
      screen
        .getByRole('link', { name: 'GET /api/health' })
        .getAttribute('href'),
    ).toBe('/api/health');
  });
});
