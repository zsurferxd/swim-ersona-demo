import { useCallback, useEffect, useMemo, useState } from 'react';

const NAV_EVENT = 'ersona:navigate';

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function readLocation() {
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search || '',
  };
}

export function navigateTo(to, { replace = false } = {}) {
  const target = to || '/';
  const current = normalizePath(window.location.pathname) + (window.location.search || '');
  if (target === current) return;

  const method = replace ? 'replaceState' : 'pushState';
  window.history[method]({ appNav: true }, '', target);
  window.dispatchEvent(new Event(NAV_EVENT));
}

export function goBackInApp(fallbackUrl = '/dashboard') {
  if (window.history.state && window.history.state.appNav) {
    window.history.back();
    return;
  }
  navigateTo(fallbackUrl, { replace: true });
}

export function useAppHistory() {
  const [loc, setLoc] = useState(readLocation);

  useEffect(() => {
    const sync = () => setLoc(readLocation());
    window.addEventListener('popstate', sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, []);

  const searchParams = useMemo(() => new URLSearchParams(loc.search), [loc.search]);

  const navigate = useCallback((to, options) => {
    navigateTo(to, options);
  }, []);

  const goBack = useCallback((fallbackUrl = '/dashboard') => {
    goBackInApp(fallbackUrl);
  }, []);

  const setDashboardParams = useCallback(
    (updates, { replace = false } = {}) => {
      const next = new URLSearchParams(window.location.search);
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === undefined || value === '') {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      const qs = next.toString();
      navigateTo(qs ? `/dashboard?${qs}` : '/dashboard', { replace });
    },
    []
  );

  return {
    pathname: loc.pathname,
    search: loc.search,
    searchParams,
    navigate,
    goBack,
    setDashboardParams,
  };
}
