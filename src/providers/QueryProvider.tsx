"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { get, set, del } from "idb-keyval";
import { useState } from "react";

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // staleTime: 1000 * 60 * 60 * 24,
            // gcTime: 1000 * 60 * 60 * 24 * 7,
            // networkMode: "offlineFirst",
            // staleTime: 0,
            // gcTime: 0,
            // networkMode: "always",
            refetchOnReconnect: true,
          },
        },
      }),
  );

  const [persister] = useState(() => {
    if (typeof window !== "undefined") {
      return createAsyncStoragePersister({
        storage: {
          getItem: (key) => get(key),
          setItem: (key, value) => set(key, value),
          removeItem: (key) => del(key),
        },
        key: "POKEMON_INDEXEDDB_CACHE",
      });
    }
    return undefined;
  });

  if (!persister) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister }}
    >
      {children}
    </PersistQueryClientProvider>
    // <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
