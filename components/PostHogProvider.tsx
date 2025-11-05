'use client';

import { Suspense } from 'react';
import { usePostHog } from '@/lib/posthog';

function PostHogPageView() {
  usePostHog();
  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <PostHogPageView />
      </Suspense>
      {children}
    </>
  );
}
