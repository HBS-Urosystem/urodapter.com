<script lang="ts">
  import { page } from '$app/state';
  import type { ResolvedPathname } from '$app/types';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import PageMeta from '$lib/components/shared/PageMeta.svelte';
  import { webPage } from '$lib/content/seo';
  import { legalChrome, legalDocs, type LegalBlock, type LegalDoc, type LegalText } from '$lib/content/legal';

  let { doc }: { doc: LegalDoc } = $props();

  // A plain WebPage (not about the device), published by UroSystem.
  const nodes = $derived([
    webPage(page.url.pathname, {
      type: 'WebPage',
      name: doc.metaTitle,
      description: doc.description,
      aboutDevice: false,
    }),
  ]);

  // Sections with a heading get an anchor and a line in "On this page"; the
  // Shipping Policy is one unheaded list, so it has none.
  const contents = $derived(
    doc.sections.filter((s): s is typeof s & { id: string; heading: string } => !!s.id && !!s.heading)
  );

  // The section being read, marked in "On this page": the last section whose
  // heading has passed a line a quarter of the way down the window. Before
  // the first heading gets there, none. At the bottom of the page the short
  // last sections' headings never reach the line, so there the section in the
  // address (#id, set by an "On this page" link) counts if its heading is in
  // view — a click on "Miscellaneous" marks "Miscellaneous" — and otherwise
  // the last section does.
  // Browsers fire `scroll` at most once per frame, so it needs no throttling.
  let activeId = $state<string | null>(null);

  function updateActive() {
    let id: string | null = null;
    const line = innerHeight / 4;
    for (const section of contents) {
      const heading = document.getElementById(section.id);
      if (heading && heading.getBoundingClientRect().top <= line) id = section.id;
    }
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom && id !== null) {
      const hashId = decodeURIComponent(location.hash.slice(1));
      const target = contents.some((s) => s.id === hashId) ? document.getElementById(hashId) : null;
      const top = target?.getBoundingClientRect().top;
      id = top !== undefined && top >= 0 && top < innerHeight ? hashId : contents[contents.length - 1].id;
    }
    activeId = id;
  }

  // On load, and again when another document is opened (the section list
  // changes; the page is not remounted).
  $effect(() => {
    void contents;
    updateActive();
  });

  const isCurrent = (href: string) => page.url.pathname === href;
  const isExternal = (href: string) => /^https?:/.test(href);

  const linkClass =
    'font-semibold text-(--brand-ink) underline underline-offset-2 decoration-(--brand-ink)/40 hover:decoration-(--brand-ink) ' +
    'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)';
  const pillClass =
    'inline-flex items-center min-h-11 px-4 rounded-full text-[15px] font-semibold ring-1 ring-inset transition-colors ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)';
</script>

<!-- Rich text: plain runs, bold runs and links. Web addresses and e-mail
     addresses break anywhere, so a long one can't push the page sideways at
     375px. -->
{#snippet rich(text: LegalText)}
  {#if typeof text === 'string'}{text}{:else}{#each text as part, i (i)}{#if typeof part === 'string'}{part}{:else if 'href' in part}{#if isExternal(part.href)}<a
            href={part.href}
            target="_blank"
            rel="external noopener noreferrer"
            class="{linkClass} [overflow-wrap:anywhere]">{part.text}<span class="sr-only"> (opens in a new tab)</span></a
          >{:else if part.href.startsWith('mailto:')}<a href={part.href} rel="external" class="{linkClass} [overflow-wrap:anywhere]">{part.text}</a
          >{:else}<a href={part.href as ResolvedPathname} class={linkClass}>{part.text}</a>{/if}{:else}<strong
          class="font-semibold text-(--ink)">{part.text}</strong
        >{/if}{/each}{/if}
{/snippet}

{#snippet blocks(list: LegalBlock[])}
  {#each list as block, i (i)}
    {#if block.type === 'p'}
      <p>{@render rich(block.text)}</p>
    {:else if block.type === 'h3'}
      <h3 class="pt-3 text-lg leading-snug font-semibold text-(--ink)">{block.text}</h3>
    {:else if block.type === 'terms'}
      <dl class="flex flex-col gap-4">
        {#each block.items as item (item.term)}
          <div>
            <dt class="font-semibold text-(--ink)">{item.term}</dt>
            <dd>{@render rich(item.text)}</dd>
          </div>
        {/each}
      </dl>
    {:else}
      <svelte:element
        this={block.ordered ? 'ol' : 'ul'}
        start={block.start}
        class="flex flex-col gap-2.5 pl-6 marker:text-(--ink-mute) {block.ordered ? 'list-decimal marker:font-semibold' : 'list-disc'}"
      >
        {#each block.items as item, j (j)}
          <li class="pl-1.5">
            {@render rich(item.text)}
            {#if item.blocks}
              <div class="mt-2.5 flex flex-col gap-2.5">{@render blocks(item.blocks)}</div>
            {/if}
          </li>
        {/each}
      </svelte:element>
    {/if}
  {/each}
{/snippet}

<svelte:window onscroll={updateActive} onresize={updateActive} />

<PageMeta title={doc.metaTitle} description={doc.description} {nodes} />

<!-- A legal document (Privacy Policy, Terms of Service, Shipping Policy):
     canvas page rhythm (design system §15) — the mist hero band with the
     title and the links between the three documents, then the text on white.
     The text column is held to a reading width; on wide screens "On this page"
     sits beside it and stays in view. No reveal motion: this is reference
     text, read top to bottom.
     Printed (and so in the Terms' PDF, scripts/terms-pdf.sh), only the title,
     the date and the text remain: the header, the links between the
     documents, "On this page" and the PDF link are `print:hidden`, and the
     site footer is too. -->
<div class="bg-white dark:bg-navy-950 text-(--ink)">
  <div class="bg-linear-to-b from-mist/35 to-mist/15 dark:from-[#041c29] dark:to-navy-950">
    <div class="print:hidden"><SiteHeader variant="page" /></div>
    <div
      class="max-w-7xl mx-auto px-5 sm:px-8 pt-8 sm:pt-14 pb-10 sm:pb-14 flex flex-col gap-6 print:px-0 print:pt-0 print:pb-6"
    >
      <span class="eyebrow self-start print:hidden">{legalChrome.eyebrow}</span>
      <div class="flex flex-col gap-3">
        <h1 class="display-light text-balance">{doc.title}</h1>
        <!-- When the document took effect (legal evaluation sheet, rows P18, T04, S11). -->
        <p class="text-[15px] leading-normal text-(--ink-soft)">{doc.effective}</p>
        <!-- The dated PDF copy (confirmation e-mails sheet, row V08). A static
             file, not a route: `rel="external"` hands it to the browser. -->
        {#if doc.pdf}
          <p class="text-[15px] leading-normal print:hidden">
            <a href={doc.pdf.href} download rel="external" class={linkClass}>{doc.pdf.label}</a>
            <span class="text-(--ink-soft)">({doc.pdf.note})</span>
          </p>
        {/if}
      </div>
      <nav aria-label={legalChrome.docsLabel} class="print:hidden">
        <ul class="flex flex-wrap gap-2.5">
          {#each legalDocs as other (other.href)}
            {@const current = isCurrent(other.href)}
            <li>
              <a
                href={other.href}
                aria-current={current ? 'page' : undefined}
                class="{pillClass} {current
                  ? 'bg-navy-900 text-white ring-navy-900 dark:bg-white dark:text-navy-950 dark:ring-white'
                  : 'text-(--ink) ring-mist hover:bg-mist/30 dark:ring-white/25 dark:hover:bg-white/10'}">{other.title}</a
              >
            </li>
          {/each}
        </ul>
      </nav>
    </div>
  </div>

  <main class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(2.5rem,5vw,4.5rem)] print:p-0">
    <div class="grid gap-10 lg:grid-cols-[15rem_minmax(0,48rem)] lg:gap-16 print:block">
      {#if contents.length > 1}
        <nav aria-labelledby="legal-contents-h" class="lg:sticky lg:top-6 lg:self-start print:hidden">
          <h2 id="legal-contents-h" class="text-xs font-semibold uppercase tracking-[0.16em] text-(--ink-mute)">
            {legalChrome.contentsLabel}
          </h2>
          <ul class="mt-3 flex flex-col border-l border-mist dark:border-white/15">
            {#each contents as section (section.id)}
              {@const active = section.id === activeId}
              <li>
                <!-- The section being read: `aria-current="location"`, the
                     brand-teal rail and full ink, semibold. -->
                <a
                  href="#{section.id}"
                  aria-current={active ? 'location' : undefined}
                  class="flex items-center min-h-10 -ml-px pl-4 border-l-2 leading-snug rounded-r-sm
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)
                         {active
                    ? 'border-(--brand-ink) text-(--ink) font-semibold'
                    : 'border-transparent text-(--ink-soft) hover:text-(--ink) hover:border-(--brand-ink)/40'}">{section.heading}</a
                >
              </li>
            {/each}
          </ul>
        </nav>
      {/if}

      <article
        class="flex flex-col gap-12 text-[17px] leading-relaxed text-(--ink-soft) text-pretty {contents.length > 1 ? '' : 'lg:col-start-2'}"
      >
        {#each doc.sections as section, i (section.id ?? i)}
          <section aria-labelledby={section.heading ? section.id : undefined} class="flex flex-col gap-4">
            {#if section.id && section.heading}
              <h2 id={section.id} class="scroll-mt-6 text-[clamp(1.5rem,2.4vw,1.875rem)] leading-tight font-semibold text-(--ink)">
                {section.heading}
              </h2>
            {/if}
            {@render blocks(section.blocks)}
          </section>
        {/each}
      </article>
    </div>
  </main>
</div>
