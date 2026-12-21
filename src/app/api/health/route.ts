import { createLivenessReport } from '@/modules/platform/health/liveness';

export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(createLivenessReport(), {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
