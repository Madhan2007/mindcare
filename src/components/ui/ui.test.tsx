import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'motion/react';
import { Button } from './Button';
import { StatusBadge } from './Badge';
import { Dialog } from './Dialog';
import { Eyebrow } from './Eyebrow';
import { EmptyState } from './states';
import { TextField } from './fields';
import { FaqList } from '@/components/shared/FaqList';
import { Reveal } from '@/components/shared/Reveal';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { RequestConversationPage } from '@/pages/public/RequestConversationPage';

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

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

  it('renders Eyebrow text cleanly', () => {
    render(<Eyebrow>Clear boundaries</Eyebrow>);
    expect(screen.getByText('Clear boundaries')).toBeInTheDocument();
  });

  it('handles Escape and focus inside Dialog', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Sample dialog">
        <button type="button">Inner action</button>
      </Dialog>,
    );
    expect(screen.getByRole('dialog', { name: 'Sample dialog' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('toggles FaqList disclosure state with aria-expanded', async () => {
    mockMatchMedia(true);
    const user = userEvent.setup();
    render(
      <FaqList
        items={[
          {
            question: 'Is this a clinical service?',
            answer: 'No, MindCare offers non-clinical emotional wellness support.',
          },
        ]}
      />,
    );
    const trigger = screen.getByRole('button', { name: /is this a clinical service/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByText(/non-clinical emotional wellness support/i),
    ).toBeInTheDocument();
  });

  it('renders Reveal children visibly without motion under reduced-motion preference', () => {
    mockMatchMedia(true);
    render(
      <Reveal>
        <p>Calm content</p>
      </Reveal>,
    );
    expect(screen.getByText('Calm content')).toBeVisible();
  });

  it('validates and stores demo enquiries locally in RequestConversationPage', async () => {
    mockMatchMedia(true);
    window.scrollTo = vi.fn();
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AuthProvider>
          <LazyMotion features={domAnimation}>
            <RequestConversationPage />
          </LazyMotion>
        </AuthProvider>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /save demo request/i }));
    expect(await screen.findByText(/please tell us what we should call you/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/what should we call you/i), 'Asha Menon');
    await user.type(screen.getByLabelText(/^email/i), 'asha@example.com');
    await user.click(
      screen.getByLabelText(/i understand this is a demo request/i),
    );
    await user.click(screen.getByRole('button', { name: /save demo request/i }));

    expect(
      await screen.findByRole('heading', { name: /demo request saved in this browser only/i }),
    ).toBeInTheDocument();
    const stored = window.localStorage.getItem('mindcare.demoEnquiries.v1');
    expect(stored).toContain('Asha Menon');
  });
});
