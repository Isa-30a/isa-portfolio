import { bindings, defineConfig, defineWorker } from "cf/config"

export default defineConfig({
  worker: defineWorker({
    name: "isa-portfolio",
    entrypoint: "vinext/server/fetch-handler",
    domains: ["ialvarados.dev", "www.ialvarados.dev"],
    compatibilityDate: "2026-12-04",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
})
