
import { match } from 'path-to-regexp';
import type { FlatRoute, Route } from '~/types/common/route.common';
import { MENU_ROUTES, OTHER_ACCESSIBLE_ROUTES } from '~/utils/constants/menu-route.constant';

const SUPPORTED_LOCALES = ['en', 'kh']; // define your supported locales
const DEFAULT_LOCALE = 'en';

// Flatten top-level and sub-routes from both sources
function flattenRoutes(routes: Route[]): FlatRoute[] {
  return routes.flatMap(route => {
    const base = route.path ? [{ name: route.name, path: route.path }] : [];
    const subs = route.sub?.filter(sub => sub.path !== undefined).map(sub => ({
      name: sub.name,
      path: sub.path as string
    })) ?? [];
    return [...base, ...subs];
  })
}

const ROUTES: FlatRoute[] = [
  ...flattenRoutes(MENU_ROUTES),
  ...flattenRoutes(OTHER_ACCESSIBLE_ROUTES),
]

export const ROUTE_MATCHERS = ROUTES.map(({ path, name }) => ({
  matchFn: match(path, { decode: decodeURIComponent }),
  name,
  originalPath: path
}));

// Normalize path: strip leading locale
function stripLocalePrefix(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  const first = segments[0];

  if (SUPPORTED_LOCALES.includes(first)) {
    return '/' + segments.slice(1).join('/');
  }
  return pathname;
}

// Lookup function with locale support
export function getRouteNameFromPath(pathname: string): string | undefined {
  const normalizedPath = stripLocalePrefix(pathname);

  const matchedRoute = ROUTE_MATCHERS.find(({ matchFn }) =>
    matchFn(normalizedPath)
  );

  return matchedRoute?.name;
}