import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import HomePage from './page';

describe('HomePage', () => {
  it('introduces Reports while clearly marking planned capabilities', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(
      /Business data,/,
    );
    expect(
      screen.getByRole('heading', {
        name: 'A real foundation, not a mock-up.',
      }),
    ).toBeTruthy();
    expect(screen.getByText(/Planned, not yet available\./)).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
