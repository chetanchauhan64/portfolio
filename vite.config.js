import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            output: {
                manualChunks: function (id) {
                    if (id.indexOf("node_modules/three-stdlib") !== -1) {
                        return "three-loaders";
                    }
                    if (id.indexOf("node_modules/three/") !== -1) {
                        return "three-core";
                    }
                    if (id.indexOf("node_modules/gsap") !== -1) {
                        return "gsap-vendor";
                    }
                    if (id.indexOf("node_modules/react/") !== -1 ||
                        id.indexOf("node_modules/react-dom/") !== -1 ||
                        id.indexOf("node_modules/scheduler/") !== -1) {
                        return "react-vendor";
                    }
                },
            },
        },
    },
});
