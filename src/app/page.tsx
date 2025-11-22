'use client';

import TokenTable from "@/components/organisms/TokenTable";
import TableFilters from "@/components/molecules/TableFilters";

export default function Home() {
  return (
    <main className="container mx-auto py-10 px-4">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Token Discovery</h1>
          <p className="text-muted-foreground">
            Real-time updates of the hottest tokens across the network.
          </p>
        </div>

        <TableFilters />
        <TokenTable />
      </div>
    </main>
  );
}
