import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "path";
import { coursePreviewPlugin } from './preview/vite-plugin';

export default defineConfig(({ mode }) => ({
	plugins: [react(), tailwind(), ...(mode === 'courses2027' ? [coursePreviewPlugin()] : [])],
	define: { 'import.meta.env.PONTAREA_PREVIEW': JSON.stringify(mode === 'courses2027' || process.env.VERCEL_ENV === 'preview') },
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src/web"),
		},
	},
	server: {
		allowedHosts: true,
		proxy: {
			// При `vercel dev` API доступен на том же порту — proxy не нужен.
			// При `vite dev` (без vercel) — используется dev-fallback во фронтенде.
		},
	},
	build: {
		outDir: "dist/client",
		rollupOptions: {
			input: path.resolve(__dirname, "index.html"),
		},
	},
}));
