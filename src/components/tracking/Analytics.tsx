'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export function Analytics({ nonce = '' }: { nonce?: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname && (window as any).gtag) {
      const qs = searchParams.toString();
      const pagePath = qs ? `${pathname}?${qs}` : pathname;
      (window as any).gtag('config', 'G-WXHT8E38WH', {
        page_path: pagePath,
      });
    }
  }, [pathname, searchParams]);

  return (
    <>
      {/* Google Consent Mode v2 Default Settings */}
      <Script
        id="gtag-consent"
        strategy="afterInteractive"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'analytics_storage': 'denied',
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'wait_for_update': 500
            });
            gtag('js', new Date());
            gtag('config', 'G-WXHT8E38WH');
          `,
        }}
      />

      {/* GA4 Script (Deferred until window load to protect LCP & TBT) */}
      <Script
        strategy="lazyOnload"
        nonce={nonce}
        src="https://www.googletagmanager.com/gtag/js?id=G-WXHT8E38WH"
      />
    </>
  );
}
