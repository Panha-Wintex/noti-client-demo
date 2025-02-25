import { ROUTES_MAP } from "~/utils/constants/menu-route";

export const findMenuTitleByRoutePath = (routePath: string) => ROUTES_MAP.get(routePath) || '';