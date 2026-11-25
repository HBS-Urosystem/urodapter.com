// Kept out of the .svelte.ts module: a plain helper, not reactive state.

/** YouTube watch URL → youtube-nocookie embed (keeps a `t=…s` start time); null otherwise. */
export const youtubeEmbed = (href: string) => {
	const url = new URL(href);
	const id = url.searchParams.get('v');
	if (url.hostname.replace(/^www\./, '') !== 'youtube.com' || !id) return null;
	const start = Number.parseInt(url.searchParams.get('t') ?? '', 10);
	return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start > 0 ? `&start=${start}` : ''}`;
};
