'use client';

import Cal, { getCalApi } from '@calcom/embed-react';
import { useEffect } from 'react';

export function CalAuditEmbed() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({
        namespace: 'project-discovery-scoping-session-netbots',
      });
      cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
    })();
  }, []);

  return (
    <div className="min-h-[640px] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <Cal
        namespace="project-discovery-scoping-session-netbots"
        calLink="netbots-smc-pvt-ltd-diul6r/project-discovery-scoping-session-netbots"
        style={{ width: '100%', height: '100%', minHeight: '640px', overflow: 'scroll' }}
        config={{ layout: 'month_view', useSlotsViewOnSmallScreen: 'true' }}
      />
    </div>
  );
}
