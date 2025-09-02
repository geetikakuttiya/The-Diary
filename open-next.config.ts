

// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare/config";
// import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

// export default defineCloudflareConfig({
// 	incrementalCache: r2IncrementalCache,
// });

export default defineCloudflareConfig({
  incrementalCache: undefined,
  tagCache: undefined,
  queue: "direct",
  cachePurge: undefined,
  enableCacheInterception: false,
  routePreloadingBehavior: "none",
  
});