
export function LS_get(key: string) {
    if (localStorage.getItem(key) == null) return null
    return JSON.parse(localStorage.getItem(key) as string)
  }
export function LS_set<T>(key: string, value: T) {
    localStorage.setItem(key, JSON.stringify(value));
  }
export function LS_remove(key: string) {
    localStorage.removeItem(key);
}
