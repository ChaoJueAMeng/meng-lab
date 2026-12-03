// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const githubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
	site: githubPages ? 'https://chaojueameng.github.io' : 'https://icue.fyi',
	base: githubPages ? '/meng-lab' : '/',
	integrations: [
		sitemap({
			filter: (page) => !/\/go\/?$/.test(page),
		}),
		react(),
	],
	markdown: {
		shikiConfig: {
			themes: {
				light: 'github-light',
				dark: 'github-dark-dimmed',
			},
		},
	},
});
