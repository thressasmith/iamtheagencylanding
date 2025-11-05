'use client';

import posthog from 'posthog-js';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

let isInitialized = false;

export function initPostHog() {
  if (typeof window === 'undefined') return;
  if (isInitialized) return;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || key === 'phc_your_key') {
    console.warn('PostHog key not configured');
    return;
  }

  posthog.init(key, {
    api_host: 'https://app.posthog.com',
    loaded: (posthog) => {
      if (process.env.NODE_ENV === 'development') {
        posthog.opt_out_capturing();
      }
    },
  });

  isInitialized = true;
}

export function usePostHog() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    initPostHog();

    if (pathname && isInitialized) {
      let url = pathname;
      const params = searchParams?.toString();
      if (params) {
        url += `?${params}`;
      }
      posthog.capture('$pageview', {
        $current_url: url,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams?.toString()]);
}

export function trackEvent(eventName: string, properties?: Record<string, any>) {
  if (!isInitialized) return;
  posthog.capture(eventName, properties);
}

export { posthog };
