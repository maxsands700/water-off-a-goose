// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Live domain — must match `public/CNAME`.
	site: 'https://wateroffagoose.com',
	vite: {
		plugins: [tailwindcss()],
	},
});
