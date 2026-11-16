import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/components/shared/ScrollToTop';

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] items-center justify-center"
    >
      <span
        aria-hidden="true"
        className="size-6 animate-spin rounded-full border-2 border-sage border-t-forest motion-reduce:animate-none"
      />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

/** Shared shell for every route: scroll restoration plus a suspense boundary for lazy pages. */
export function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Outlet />
      </Suspense>
    </>
  );
}
