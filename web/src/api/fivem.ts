const isNui = typeof (window as any).GetParentResourceName === "function";
const resourceName = isNui ? (window as any).GetParentResourceName() : null;

export const fetchNui = async <T = any>(eventName: string, data?: any): Promise<T> => {
  if (!isNui || !resourceName) {
    return Promise.reject(new Error("fetchNui unavailable in this environment"));
  }

  const resp = await fetch(`https://${resourceName}/${eventName}`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(data || {}),
  });

  return await resp.json();
};

type Listener = (payload: any) => void;
const listeners: Record<string, Listener[]> = {};

if (isNui) {
  window.addEventListener("message", (event: MessageEvent) => {
    const data = event.data;
    if (!data || !data.eventName) return;

    const evListeners = listeners[data.eventName];
    if (evListeners) {
      evListeners.forEach(fn => fn(data.payload));
    }
  });
}

export const api = {
  fetch: <T = any>(eventName: string, data?: any) => fetchNui<T>(eventName, data),

  message: <T = any>(eventName: string, cb: (payload: T) => void) => {
    if (!isNui) {
      return;
    }

    if (!listeners[eventName]) listeners[eventName] = [];
    listeners[eventName].push(cb);
  }
};
