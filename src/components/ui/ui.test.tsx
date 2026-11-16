import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';
import { StatusBadge } from './Badge';
import { EmptyState } from './states';
import { TextField } from './fields';

describe('shared UI primitives', () => {
  it('renders a status as visible text, never colour alone', () => {
    render(<StatusBadge status="no_show" />);
    expect(screen.getByText('No-show')).toBeInTheDocument();
  });

  it('marks a loading button busy and disabled', () => {
    render(<Button isLoading>Save</Button>);
    const button = screen.getByRole('button', { name: /save/i });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('announces form validation errors next to the field', () => {
    render(
      <TextField id="test-email" label="Email" error="Enter a valid email address" />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address');
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText(/email/i)).toHaveAccessibleDescription(
      'Enter a valid email address',
    );
  });

  it('renders an empty state with its heading and description', () => {
    render(<EmptyState title="Nothing here yet" description="Book a visit to get started." />);
    expect(screen.getByRole('heading', { name: 'Nothing here yet' })).toBeInTheDocument();
    expect(screen.getByText('Book a visit to get started.')).toBeInTheDocument();
  });
});
