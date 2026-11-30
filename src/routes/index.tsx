import { createFileRoute } from "@tanstack/react-router";

import { MarketApp } from "@/components/market-app";
import { getMarket } from "@/lib/market.functions";

export const Route = createFileRoute("/")({
  loader: () => getMarket(),
  staleTime: 30_000,
  component: Home,
  pendingComponent: Pending,
  head: () => ({
    meta: [
      { title: "TekurGebeya — Real market rates" },
      {
        name: "description",
        content:
          "Live Ethiopian parallel USD/ETB rates, other currencies, and gold prices in birr.",
      },
    ],
  }),
});

function Home() {
  const initial = Route.useLoaderData();
  return <MarketApp initial={initial} />;
}

function Pending() {
  return (
    <main className="min-h-screen bg-bg px-4 py-6 text-fg">
      <div className="mx-auto max-w-6xl">
        <div className="h-8 w-40 animate-pulse rounded-full bg-surface" />
        <div className="mt-6 h-64 animate-pulse rounded-3xl bg-surface" />
      </div>
    </main>
  );
}
