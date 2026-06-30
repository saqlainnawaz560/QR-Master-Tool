import type { QRHistoryItem } from "../types/qr";

const HISTORY_KEY = "qr-generator-history";
const MAX_ITEMS = 20;

export function getHistory(): QRHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as QRHistoryItem[];
  } catch {
    return [];
  }
}

export function addToHistory(item: QRHistoryItem): void {
  try {
    const history = getHistory();
    const filtered = history.filter((h) => h.content !== item.content || h.type !== item.type);
    const updated = [item, ...filtered].slice(0, MAX_ITEMS);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export function removeFromHistory(id: string): void {
  try {
    const history = getHistory().filter((h) => h.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // ignore
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}
