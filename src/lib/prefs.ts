import type { Lang, MarketOk } from "@/lib/market";

const CACHE_KEY = "tekur.snapshot.v1";
const PREF_KEY = "tekur.prefs.v1";
const ALERT_KEY = "tekur.alerts.v1";

export type AlertDirection = "above" | "below";

export type PriceAlert = {
  id: string;
  code: string;
  direction: AlertDirection;
  value: number;
  lastFiredAt: number | null;
};

export type Prefs = { lang: Lang; auto: boolean };

export function readPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (!raw) return { lang: "en", auto: true };
    const parsed = JSON.parse(raw) as { lang?: unknown; auto?: unknown };
    return {
      lang: parsed.lang === "am" ? "am" : "en",
      auto: parsed.auto !== false,
    };
  } catch {
    return { lang: "en", auto: true };
  }
}

export function writePrefs(prefs: Prefs): void {
  localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
}

export function readCache(): MarketOk | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MarketOk;
    if (!parsed || parsed.ok !== true || typeof parsed.usd?.rate !== "number" || !Array.isArray(parsed.rates)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function writeCache(snap: MarketOk): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(snap));
  } catch {
    /* private mode or a full disk — the live view still works */
  }
}

export function readAlerts(): PriceAlert[] {
  try {
    const raw = localStorage.getItem(ALERT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PriceAlert[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (alert) =>
        alert &&
        typeof alert.id === "string" &&
        typeof alert.code === "string" &&
        (alert.direction === "above" || alert.direction === "below") &&
        typeof alert.value === "number",
    );
  } catch {
    return [];
  }
}

export function writeAlerts(alerts: PriceAlert[]): void {
  localStorage.setItem(ALERT_KEY, JSON.stringify(alerts));
}
