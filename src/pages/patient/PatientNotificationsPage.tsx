import {
  Bell,
  CalendarClock,
  CheckCheck,
  Info,
  MailCheck,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  LoadingPanel,
  useToast,
} from '@/components/ui';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuth } from '@/features/auth/context';
import { useMarkNotificationsRead, useNotifications } from '@/features/appointments/hooks';
import { useDocumentTitle } from '@/features/appointments/utils';
import { useClinic } from '@/features/admin/hooks';
import { formatDateLong, formatTime, formatTimezoneShort } from '@/lib/datetime';
import type { NotificationItem } from '@/types/domain';
import { cn } from '@/lib/cn';

const kindLabels: Record<NotificationItem['kind'], string> = {
  appointment: 'Conversation',
  clinic: 'MindCare notice',
};

export function PatientNotificationsPage() {
  useDocumentTitle('Notifications');
  const { user } = useAuth();
  const notificationsQuery = useNotifications(user?.id);
  const markReadMutation = useMarkNotificationsRead(user?.id);
  const clinicQuery = useClinic();
  const { toast } = useToast();
  const timezone = clinicQuery.data?.timezone ?? 'Asia/Kolkata';

  const notifications = notificationsQuery.data ?? [];
  const unreadCount = notifications.filter((item) => !item.read).length;

  const handleMarkAllRead = () => {
    markReadMutation.mutate(undefined, {
      onSuccess: () => {
        toast({
          title: 'Marked as read',
          description: 'Demo notification state is stored in this browser only.',
          tone: 'success',
        });
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Client portal"
        title="Notifications"
        description="Demo conversation and MindCare updates. No real emails, text messages or reminders are sent."
        actions={
          <Button
            variant="secondary"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0 || markReadMutation.isPending}
            isLoading={markReadMutation.isPending}
          >
            <CheckCheck aria-hidden="true" className="size-4" />
            Mark all as read
          </Button>
        }
        className="border-0 pb-0"
      />

      <div className="flex flex-wrap items-center gap-3">
        <Badge tone={unreadCount > 0 ? 'sage' : 'neutral'}>
          {unreadCount > 0 ? `${unreadCount} unread` : 'All read'}
        </Badge>
        <p className="text-xs text-muted">
          Reminders stay discreet: no service names or clinical details are included.
        </p>
      </div>

      {notificationsQuery.isPending ? (
        <LoadingPanel label="Loading notifications" />
      ) : notificationsQuery.isError ? (
        <ErrorState
          title="Notifications could not be loaded"
          description="The demo notification store failed to load. Please retry."
          onRetry={() => void notificationsQuery.refetch()}
        />
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={<Bell aria-hidden="true" className="size-6" />}
          title="No notifications yet"
          description="Conversation updates and MindCare notices will appear here in the demo."
        />
      ) : (
        <ul className="space-y-3">
          {notifications.map((notification) => (
            <li key={notification.id}>
              <Card
                as="article"
                padding="md"
                className={cn(
                  'transition-colors',
                  !notification.read && 'border-sage/50 bg-sage-light/25',
                )}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={cn(
                      'mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full',
                      notification.kind === 'appointment'
                        ? 'bg-sage-light text-forest'
                        : 'bg-cream text-muted',
                    )}
                  >
                    {notification.kind === 'appointment' ? (
                      <CalendarClock aria-hidden="true" className="size-5" />
                    ) : (
                      <Info aria-hidden="true" className="size-5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base leading-snug">{notification.title}</h2>
                      <Badge tone="neutral">{kindLabels[notification.kind]}</Badge>
                      {!notification.read ? <Badge tone="sage">Unread</Badge> : null}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{notification.body}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                      <MailCheck aria-hidden="true" className="size-3.5" />
                      {formatDateLong(new Date(notification.createdAt), timezone)} at{' '}
                      {formatTime(new Date(notification.createdAt), timezone)}{' '}
                      {formatTimezoneShort(new Date(notification.createdAt), timezone)} · not
                      delivered anywhere
                    </p>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <p className="rounded-control border border-border bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        Marketing messages are always separate and never pre-selected. This demo stores its
        notifications locally and cannot deliver email or SMS.
      </p>
    </div>
  );
}
