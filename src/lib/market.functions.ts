import { createServerFn } from "@tanstack/react-start";

import type { MarketResult } from "@/lib/market";

export const getMarket = createServerFn({ method: "GET" }).handler(async (): Promise<MarketResult> => {
  const { loadMarket } = await import("./market.server");
  return loadMarket();
});
