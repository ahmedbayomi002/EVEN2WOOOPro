import { SERVICE_NAME } from '@/shared/config/app';

export type LivenessStatus = 'ok';

export interface LivenessReport {
  status: LivenessStatus;
  service: typeof SERVICE_NAME;
  checkedAt: string;
}

export function createLivenessReport(now: Date = new Date()): LivenessReport {
  return {
    status: 'ok',
    service: SERVICE_NAME,
    checkedAt: now.toISOString(),
  };
}
