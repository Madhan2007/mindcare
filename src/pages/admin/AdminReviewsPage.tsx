import { useMemo, useState } from 'react';
import { Check, Star, X } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  LoadingPanel,
  StatusBadge,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useModerateReview, useReviews } from '@/features/admin/hooks';
import { usePsychologists } from '@/features/psychologists/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { useClinic } from '@/features/admin/hooks';
import { formatDateLong } from '@/lib/datetime';
import { toUserMessage } from '@/lib/errors';
import type { Review } from '@/types/domain';
import { cn } from '@/lib/cn';

type ModerationFilter = Review['moderationStatus'] | 'all';

const filters: ReadonlyArray<{ id: ModerationFilter; label: string }> = [
  { id: 'pending', label: 'Pending' },
  { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'all', label: 'All' },
];

export function AdminReviewsPage() {
  useDocumentTitle('Reviews');
  const reviewsQuery = useReviews();
  const psychologistsQuery = usePsychologists({ includeInactive: true });
  const clinicQuery = useClinic();
  const moderateMutation = useModerateReview();
  const { toast } = useToast();
  const [filter, setFilter] = useState<ModerationFilter>('pending');
  const [pendingReject, setPendingReject] = useState<Review | null>(null);

  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';
  const reviews = reviewsQuery.data ?? [];
  const psychologistName = (id: string) =>
    (psychologistsQuery.data ?? []).find((item) => item.id === id)?.name ?? 'Psychologist';

  const counts = useMemo(() => {
    const map = new Map<ModerationFilter, number>([['all', reviews.length]]);
    for (const status of ['pending', 'approved', 'rejected'] as const) {
      map.set(status, reviews.filter((review) => review.moderationStatus === status).length);
    }
    return map;
  }, [reviews]);

  const visible = reviews.filter(
    (review) => filter === 'all' || review.moderationStatus === filter,
  );

  const handleModerate = (review: Review, status: Review['moderationStatus']) => {
    moderateMutation.mutate(
      { id: review.id, moderationStatus: status },
      {
        onSuccess: () => {
          toast({
            title: status === 'approved' ? 'Demo review approved' : 'Demo review rejected',
            description:
              status === 'approved'
                ? 'It would appear as sample content in this demo only.'
                : 'It stays hidden from the public profile.',
            tone: 'success',
          });
          setPendingReject(null);
        },
      },
    );
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="MindCare admin"
        title="Reviews"
        description="Optional sample reviews for moderation. Every row here is clearly marked sample content; no real patient testimonial exists."
        className="border-0 pb-0"
      />

      <div role="tablist" aria-label="Filter reviews" className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active
                  ? 'border-forest bg-forest text-paper'
                  : 'border-border bg-paper text-forest hover:border-sage',
              )}
            >
              {item.label}
              <span className={cn('ml-2 text-xs', active ? 'text-paper/70' : 'text-muted')}>
                {counts.get(item.id) ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {reviewsQuery.isPending ? (
        <LoadingPanel label="Loading reviews" />
      ) : reviewsQuery.isError ? (
        <ErrorState
          title="Reviews could not be loaded"
          description="The demo review store failed to load. Please retry."
          onRetry={() => void reviewsQuery.refetch()}
        />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<Star aria-hidden="true" className="size-6" />}
          title={filter === 'pending' ? 'Nothing waiting for review' : 'No reviews in this view'}
          description="New sample reviews would appear here for moderation. Publishing requires consent and verification."
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((review) => (
            <li key={review.id}>
              <Card as="article" padding="md">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base leading-snug">{review.patientDisplayName}</h2>
                      <Badge tone="sand">Sample</Badge>
                      <StatusBadge status={review.moderationStatus} />
                      {!review.consentToPublish ? (
                        <Badge tone="warning">No publishing consent</Badge>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      About {psychologistName(review.psychologistId)} ·{' '}
                      {formatDateLong(new Date(review.createdAt), timezone)}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-sm text-forest" aria-label={`${review.rating} out of 5 sample rating`}>
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star
                          key={index}
                          aria-hidden="true"
                          className={cn(
                            'size-3.5',
                            index < review.rating ? 'fill-sand text-warning' : 'text-border',
                          )}
                        />
                      ))}
                      <span className="ml-1 text-xs text-muted">
                        {review.rating} / 5 · sample rating
                      </span>
                    </p>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/80">
                      {review.text}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {review.moderationStatus !== 'approved' ? (
                      <Button
                        size="sm"
                        onClick={() => handleModerate(review, 'approved')}
                        disabled={moderateMutation.isPending || !review.consentToPublish}
                        title={
                          review.consentToPublish
                            ? undefined
                            : 'Publishing requires explicit patient consent'
                        }
                      >
                        <Check aria-hidden="true" className="size-3.5" />
                        Approve
                      </Button>
                    ) : null}
                    {review.moderationStatus !== 'rejected' ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setPendingReject(review)}
                        disabled={moderateMutation.isPending}
                      >
                        <X aria-hidden="true" className="size-3.5" />
                        Reject
                      </Button>
                    ) : null}
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {moderateMutation.isError ? (
        <p role="alert" className="text-sm text-danger">
          {toUserMessage(moderateMutation.error)}
        </p>
      ) : null}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        A review must never be published without explicit consent. Ratings are hidden on public
        profiles while only sample data exists, so no invented reputation is shown to visitors.
      </p>

      <ConfirmDialog
        open={pendingReject !== null}
        onClose={() => setPendingReject(null)}
        onConfirm={() => {
          if (pendingReject) handleModerate(pendingReject, 'rejected');
        }}
        title="Reject this sample review?"
        description="It will stay hidden from the public profile. This is a demo moderation action."
        confirmLabel="Reject review"
        tone="danger"
        isLoading={moderateMutation.isPending}
      />
    </div>
  );
}
