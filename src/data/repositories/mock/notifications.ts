import { getDemoState, mutateDemoState, simulateLatency } from '@/data/demoStore';
import type { NotificationRepository } from '../types';

export const mockNotificationRepository: NotificationRepository = {
  async listForPatient(patientId) {
    await simulateLatency();
    return getDemoState()
      .notifications.filter((notification) => notification.patientId === patientId)
      .slice()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async markAllRead(patientId) {
    await simulateLatency();
    mutateDemoState((state) => {
      state.notifications = state.notifications.map((notification) =>
        notification.patientId === patientId ? { ...notification, read: true } : notification,
      );
    });
  },
};
