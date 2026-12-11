<script lang="ts">
  import { page } from '$app/state';
  import { absoluteUrl, jsonLdScript, shareImage, siteName } from '$lib/content/seo';

  // The <head> of every page: title, meta description, canonical URL, Open
  // Graph / Twitter tags for link previews, and the page's JSON-LD graph
  // (content/seo.ts adds the shared organization, website and device nodes).
  // The canonical URL is the path alone, so `?country=` and other query strings
  // never become separate pages. Plan: docs/ai-search-plan.md, Phase 1.
  let {
    title,
    description,
    nodes = []
  }: { title: string; description: string; nodes?: Record<string, unknown>[] } = $props();

  const canonical = $derived(absoluteUrl(page.url.pathname));
  const image = absoluteUrl(shareImage.path);
  const script = $derived(jsonLdScript(nodes));
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={siteName} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content={String(shareImage.width)} />
  <meta property="og:image:height" content={String(shareImage.height)} />
  <meta property="og:image:alt" content={shareImage.alt} />
  <meta name="twitter:card" content="summary_large_image" />

  <!-- eslint-disable-next-line svelte/no-at-html-tags -- locally built JSON-LD; `<` is escaped in jsonLdScript -->
  {@html script}
</svelte:head>
