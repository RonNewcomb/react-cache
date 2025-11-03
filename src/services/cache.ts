const originalFetch = window.fetch;

let cache: Record<string, Promise<Response>> = {};

export const clearCache = () => (cache = {});

const neverCache = ["OPTIONS", "HEAD"];
const bypassCache = ["no-cache", "no-store", "reload"];

const cachedFetch: typeof window.fetch = async (input: URL | RequestInfo, init?: RequestInit): Promise<Response> => {
  const inputIsString = typeof input === "string";
  const url = inputIsString ? input : "url" in input ? input.url : input.toString();
  const method = (inputIsString ? init?.method || "GET" : "method" in input ? input.method : "GET").toUpperCase();
  const cacheInstruction = init?.cache || "";

  if (neverCache.includes(method)) return originalFetch(input, init);
  if (method === "GET") {
    if (!cache[url] || bypassCache.includes(cacheInstruction)) cache[url] = originalFetch(input, init);
    return cache[url].then(x => x.clone());
  }
  clearCache();
  return originalFetch(input, init);
};

window.fetch = cachedFetch;

let autoclearHours = 4;

setInterval(clearCache, 1000 * 60 * 60 * autoclearHours);

export const setAutoclear = (hours: number) => (autoclearHours = hours ?? 4);
