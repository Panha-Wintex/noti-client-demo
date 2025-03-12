import { ROUTES_MAP } from "~/utils/constants/menu-route.constant";

export const findMenuTitleByRoutePath = (routePath: string) => ROUTES_MAP.get(routePath) || '';