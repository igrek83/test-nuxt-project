import type { UseFetchOptions } from '#app';

export default function<T>(
  request: string,
  options?: UseFetchOptions<T>
) {
  const url: string = `${useRuntimeConfig().public.backendUrl}${request}`;

  let headers: { cookie?: string } | Headers = new Headers();
  if (import.meta.server) {
    headers = useRequestHeaders(['cookie']);
  }
  return useFetch(url, { headers, credentials: 'include', ...options});
}
