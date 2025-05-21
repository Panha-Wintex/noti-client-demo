
import { match } from 'path-to-regexp';
import type { FlatRoute, Route } from '~/types/common/route.common';
import { MENU_ROUTES, OTHER_ACCESSIBLE_ROUTES } from '~/utils/constants/menu-route.constant';
import { getNormalizedPath } from './locale';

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

// Lookup function with locale support
export function getRouteNameFromPath(pathname: string): string | undefined {
  const normalizedPath = getNormalizedPath(pathname);

  const matchedRoute = ROUTE_MATCHERS.find(({ matchFn }) =>
    matchFn(normalizedPath)
  );

  return matchedRoute?.name;
}