import { apiRoutes } from '~/api/routes';
import type { ApiResponses } from '~/api/types';

type FetchOptions<T> = Parameters<typeof useFetch<T>>[1];
type RouteParams<T> = T extends (...args: infer P) => unknown ? P[0] : undefined;

type RouteDef<Params = unknown> = string | ((params?: Params) => string);

function isRouteFunction<Params>(fn: RouteDef<Params>): fn is (params?: Params) => string {
  return typeof fn === 'function';
}

export default function<K extends keyof typeof apiRoutes & keyof ApiResponses>(
  route: K,
  ...args: RouteParams<typeof apiRoutes[K]> extends undefined
    ? [options?: FetchOptions<ApiResponses[K]>]
    : [params: RouteParams<typeof apiRoutes[K]>, options?: FetchOptions<ApiResponses[K]>]
) {
  const config = useRuntimeConfig();
  const headers = import.meta.server ? useRequestHeaders(['cookie']) : undefined;

  const routeDef = apiRoutes[route] as RouteDef<RouteParams<typeof apiRoutes[K]>>;

  let params: RouteParams<typeof apiRoutes[K]> | undefined;
  let options: FetchOptions<ApiResponses[K]> = {};

  if (args.length === 1) {
    if (isRouteFunction(routeDef)) {
      params = args[0] as RouteParams<typeof apiRoutes[K]>;
    } else {
      options = args[0] as FetchOptions<ApiResponses[K]>;
    }
  } else if (args.length === 2) {
    params = args[0] as RouteParams<typeof apiRoutes[K]>;
    options = args[1] as FetchOptions<ApiResponses[K]>;
  }

  const url: string = isRouteFunction(routeDef) ? routeDef(params) : routeDef;

  return useFetch<ApiResponses[K]>(url, {
    baseURL: config.public.backendUrl,
    key: `api:${url}`,
    headers,
    credentials: 'include',
    deep: false,
    ...options,
  });
}
