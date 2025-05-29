import { convertUCT } from "~/helpers/time";
import { useSecureCookie } from "~/helpers/cookies";

const reqSingle = ["page", "limit", "q", "range", "action", "sort"];
const reqVarious = ["status", "category"];
const reqEcoVarious = ["isEnable", "status", "true", "false"];
const reqDate = ["startDate", "endDate"];
const reqEconomics = ["status", false, true];

export function queryParams(url: string, query?: Object) {
  const locale = useSecureCookie<string | null>("lang", null);
  const params = new URLSearchParams();

  params.append("lang", `${locale.value}`);
  if (query)
    Object.entries(query).forEach(([key, value]) => {
      if (reqSingle.includes(key) && value)
        params.append(key, value.toString());
      if (reqEconomics.includes(key) && reqEconomics.includes(value))
        params.append(key, value.toString());
      else if (reqDate.includes(key) && value)
        params.append(key == "startDate" ? "from" : "to", convertUCT(value));
      else if (reqVarious.includes(key) && !reqEcoVarious.includes(value[0]))
        value.map((e: string) => {
          if (e != "all") params.append(key, e);
        });
      else if (reqEcoVarious.includes(key) && value.length == 1)
        params.append(key, value[0]);
    });

  return `${useRuntimeConfig().public.api}${url}?${params.toString()}`;
}
