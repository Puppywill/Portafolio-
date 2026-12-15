/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Onest Variable"', 'system-ui', 'sans-serif'],
				mono: ['ui-monospace', '"Cascadia Code"', '"SF Mono"', 'Consolas', 'monospace'],
			},
			// Mirrors the tokens in src/styles/global.css
			colors: {
				void: 'var(--wr-void)',
				night: 'var(--wr-night)',
				lilac: 'var(--wr-lilac)',
				paper: 'var(--wr-paper)',
				live: 'var(--wr-live)',
			},
			maxWidth: {
				wr: 'var(--wr-max)',
			},
			borderRadius: {
				chip: 'var(--wr-r-chip)',
				card: 'var(--wr-r-card)',
				stage: 'var(--wr-r-stage)',
			},
			transitionTimingFunction: {
				wr: 'cubic-bezier(0.22, 1, 0.36, 1)',
			},
		},
	},
	plugins: [],
};
