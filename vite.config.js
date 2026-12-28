export default {
  base: "./",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith("/three/build/three.core.js")) return "three-core";
          if (id.includes("/node_modules/three/")) return "three-renderer";
        },
      },
    },
  },
};
