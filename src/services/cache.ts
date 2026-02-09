const originalFetch = window.fetch;

let cache: Record<string, Promise<Response>> = {};

export const clearCache = () => (cache = {});

const neverCache = ["OPTIONS", "HEAD"];
const bypassCache = ["no-cache", "no-store", "reload"];

const cachedFetch: typeof window.fetch = async (input: URL | RequestInfo, init?: RequestInit): Promise<Response> => {
  const inputIsString = typeof input === "string";
  const method = (inputIsString ? init?.method || "GET" : "method" in input ? input.method : "GET").toUpperCase();

  if (neverCache.includes(method)) return originalFetch(input, init);
  if (method !== "GET") {
    clearCache();
    return originalFetch(input, init);
  }
  const url = inputIsString ? input : "url" in input ? input.url : input.toString();
  const cacheInstruction = init?.cache || "";
  if (!cache[url] || bypassCache.includes(cacheInstruction)) cache[url] = originalFetch(input, init);
  return cache[url].then(x => x.clone());
};

window.fetch = cachedFetch;

let interval: ReturnType<typeof setInterval> | undefined = undefined;

export function setAutoclear(hours: number) {
  clearInterval(interval);
  interval = setInterval(clearCache, 1000 * 60 * 60 * (hours ?? 4));
}

setAutoclear(4);
