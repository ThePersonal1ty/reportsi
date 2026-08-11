// Lovable TanStack Start configuration for Vercel.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Explicitly point TanStack Start to the router entry in src/router.tsx.
    router: {
      entry: "router.tsx",
    },
    // Use the custom SSR server entry in src/server.ts.
    server: {
      entry: "server",
    },
  },
  // Vercel needs the Vercel Nitro preset instead of the default Cloudflare target.
  nitro: process.env.VERCEL ? { preset: "vercel" } : undefined,
});
