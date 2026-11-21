<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import favicon from '$lib/assets/favicon.svg';
	import SiteFooter from '$lib/components/SiteFooter.svelte';

	let { children } = $props();

	// html scrolls smoothly (layout.css) so in-page anchors glide. A move to
	// another page must not: SvelteKit's jump to the top (or to the new page's
	// #fragment, or the restored position on back/forward) would animate as a
	// visible scroll. So smooth scrolling is off for the duration of a
	// navigation that changes the page, and back on once it has landed.
	const root = () => document.documentElement;
	beforeNavigate(({ from, to, type, willUnload }) => {
		if (willUnload) return;
		if (type === 'popstate' || from?.url.pathname !== to?.url.pathname) {
			root().style.scrollBehavior = 'auto';
		}
	});
	afterNavigate(() => {
		requestAnimationFrame(() => root().style.removeProperty('scroll-behavior'));
	});

	// A full page load with a #fragment (e.g. /contact → /support#contact)
	// scrolls before Source Sans 3 has loaded; with the fallback font the text
	// above wraps differently (on /support the contact form sat 260px off).
	// After a redirect the browser's own fragment scroll can even come late.
	// So once the fonts and the page are in, land on the target again —
	// unless the visitor has scrolled, tapped or typed in the meantime.
	onMount(() => {
		const id = decodeURIComponent(location.hash.slice(1));
		const target = id ? document.getElementById(id) : null;
		if (!target) return;
		let interacted = false;
		const mark = () => (interacted = true);
		const kinds = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
		for (const kind of kinds) addEventListener(kind, mark, { passive: true });
		const loaded =
			document.readyState === 'complete'
				? Promise.resolve()
				: new Promise((done) => addEventListener('load', done, { once: true }));
		Promise.all([document.fonts?.ready, loaded]).then(() =>
			requestAnimationFrame(() => {
				for (const kind of kinds) removeEventListener(kind, mark);
				// Instant: a small correction, not a journey (html scrolls smoothly).
				if (!interacted) target.scrollIntoView({ block: 'start', behavior: 'instant' });
			})
		);
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
<SiteFooter />
