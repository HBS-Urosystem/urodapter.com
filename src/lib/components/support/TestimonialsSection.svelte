<script lang="ts">
  import { tick } from 'svelte';
  import { page } from '$app/state';
  import { testimonials } from '$lib/content/support';

  type TabKey = 'patients' | 'professionals';
  const tabs: TabKey[] = ['patients', 'professionals'];

  // Links can open a tab, expanded: `?testimonials=professionals&all=1#experience`
  // (the patient and clinician pages' "read all …" links). The URL sets the
  // starting state; the visitor's own clicks override it (writable $derived)
  // until the query itself changes. A hash-only move on this page (the topic
  // links) leaves the strings unchanged, so it does not reset the tab.
  const urlTab = $derived<TabKey>(
    page.url.searchParams.get('testimonials') === 'professionals' ? 'professionals' : 'patients'
  );
  const urlAll = $derived(page.url.searchParams.get('all') === '1');
  let active = $derived<TabKey>(urlTab);
  let expanded = $derived(urlAll);
  const group = $derived(testimonials[active]);

  function select(key: TabKey) {
    active = key;
    expanded = false;
  }

  // "Show fewer" takes the reader back up to the end of the collapsed block
  // (owner direction 2026-11-25): without it the page stays where the long
  // list ended, far below the now-short block. The toggle button sits right
  // under the block, so it is brought to the middle of the viewport, with the
  // faded last cards above it. Focus stays on the button.
  async function toggle(event: MouseEvent) {
    const button = event.currentTarget as HTMLElement;
    expanded = !expanded;
    if (expanded) return;
    await tick();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    button.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' });
  }

  // Arrow keys move between the two tabs (WAI-ARIA tabs pattern).
  function onKeydown(event: KeyboardEvent) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = tabs[(tabs.indexOf(active) + 1) % tabs.length];
    select(next);
    document.getElementById(`tab-${next}`)?.focus();
  }
</script>

<!-- "Testimonials" (canvas board 1/2): patients and professionals as two tabs
     (patients navy, professionals pine). Each tab opens collapsed — about
     1000px of quotes, faded — with a show-all toggle. -->
<section id="experience" aria-labelledby="experience-h" class="scroll-mt-6 bg-white dark:bg-navy-950">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h2 id="experience-h" class="display-light">{testimonials.heading}</h2>
      <p class="max-w-3xl text-lg leading-relaxed text-(--ink-soft) text-pretty">{testimonials.intro}</p>
    </div>

    <div role="tablist" aria-label={testimonials.tabsLabel} tabindex="-1" onkeydown={onKeydown} class="self-start inline-flex flex-wrap gap-1.5 p-1.5 rounded-[28px] bg-mist/15 ring-1 ring-inset ring-mist dark:bg-white/5 dark:ring-white/15">
      {#each tabs as key (key)}
        {@const selected = active === key}
        <button
          type="button"
          role="tab"
          id="tab-{key}"
          aria-controls="panel-{key}"
          aria-selected={selected}
          tabindex={selected ? 0 : -1}
          onclick={() => select(key)}
          class="inline-flex items-center gap-2 min-h-11 py-2 leading-snug px-5 rounded-full font-semibold transition-colors
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)
                 {selected
            ? key === 'patients' ? 'bg-navy-900 text-white dark:bg-cerulean dark:text-navy-950' : 'bg-pine text-white dark:bg-aqua dark:text-navy-950'
            : 'text-(--ink) hover:bg-mist/35 dark:hover:bg-white/10'}"
        >
          {testimonials[key].tab}
          <span class="text-[13px] font-bold opacity-75 tabular-nums">{testimonials[key].items.length}</span>
        </button>
      {/each}
    </div>

    <div>
      <div id="clip-{active}" class="relative {expanded ? '' : 'max-h-[1000px] overflow-hidden'}">
        <div role="tabpanel" id="panel-{active}" aria-labelledby="tab-{active}" class="columns-[3_20rem] gap-5">
          {#each group.items as item (item.name + item.details.join())}
            <!-- Canvas (2026-11-21): mist-45 (patients) / aqua-20 (professionals)
                 cards, the quote mark in a 44px sun circle, the quote at 17px in
                 full ink, the name in navy (patients) or pine (professionals). -->
            <figure
              class="mb-5 break-inside-avoid rounded-2xl p-7 flex flex-col gap-4
                     {active === 'patients'
                ? 'bg-[color-mix(in_srgb,var(--color-mist)_45%,white)] dark:bg-white/5'
                : 'bg-[color-mix(in_srgb,var(--color-aqua)_20%,white)] dark:bg-aqua/10'}"
            >
              <span aria-hidden="true" class="grid place-items-center size-11 shrink-0 rounded-full bg-sun pt-3.5 text-[36px] leading-none font-semibold text-navy-950">&ldquo;</span>
              <blockquote class="flex flex-col gap-3 text-[17px] leading-[1.6] text-(--ink)">
                {#each item.paras as para, i (i)}<p>{para}</p>{/each}
              </blockquote>
              <figcaption class="flex flex-col gap-0.5 text-sm leading-[1.45] text-(--ink-mute)">
                <span class="text-base font-bold {active === 'patients' ? 'text-(--ink)' : 'text-pine dark:text-aqua'}">{item.name}</span>
                {#each item.details as detail (detail)}<span>{detail}</span>{/each}
              </figcaption>
            </figure>
          {/each}
        </div>
        {#if !expanded}
          <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 bottom-0 h-45 bg-linear-to-b from-transparent to-white dark:to-navy-950"></div>
        {/if}
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="clip-{active}"
        onclick={toggle}
        class="mt-2 inline-flex items-center gap-2 min-h-11 font-bold text-(--brand-ink) rounded-sm cursor-pointer hover:underline underline-offset-4
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)"
      >
        {expanded ? testimonials.showFewer : group.showAll}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
          class="size-4 transition-transform motion-reduce:transition-none {expanded ? 'rotate-180' : ''}"><path d={testimonials.chevron} /></svg>
      </button>
    </div>
  </div>
</section>
