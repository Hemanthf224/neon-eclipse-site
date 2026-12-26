import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "warm-opening-assets",
      apply: "build",
      transformIndexHtml(_html, context) {
        // Vite resolves each fingerprint. The self-contained HTML has no external assets.
        return Object.keys(context.bundle ?? {})
          .filter((name) =>
            /\/(facade|road|store|v12-grand-coupe|hypercar|worn_asphaltDiffuse|worn_asphaltnor_gl|concrete_wall_004Diffuse)-/.test(
              name,
            ),
          )
          .map((name) => ({
            tag: "link",
            attrs: {
              rel: "preload",
              crossorigin: "anonymous",
              as: name.endsWith(".glb") ? "fetch" : "image",
              href: "./" + name,
            },
            injectTo: "head" as const,
          }));
      },
    },
  ],
  build: {
    target: "es2022",
    assetsInlineLimit: process.env.WEB_BUILD ? 4096 : 18000000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  esbuild: { jsx: "automatic" },
});
