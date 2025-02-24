import { menuMap } from "~/utils/constants/menu-route";

export const findMenuTitleByRoutePath = (routePath: string) => menuMap.get(routePath) || '';