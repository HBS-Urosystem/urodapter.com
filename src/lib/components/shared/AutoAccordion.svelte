<script lang="ts" module>
  export type AutoAccordionItem = {
    /** Stable key; also seeds the header/pane id pair. */
    id: string;
    /** The header line — one short line. */
    title: string;
    /** heroicons outline `d` string, drawn before the title (and alone on a phone). */
    icon?: string;
    /**
     * Optional label for a run of consecutive items ("What clinicians say").
     * Rendered once above the run, and the run is wrapped in a `role="group"`
     * so the split survives for screen readers too.
     */
    group?: string;
    /**
     * An `.accent-*` class for this item's header and pane — a persona's
     * content on another persona's page (the clinician page's patient quotes).
     * Omit to inherit.
     */
    accentClass?: string;
    /** Dwell override in seconds. */
    seconds?: number;
  };
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    items,
    autoplay = true,
    controlLabel,
    seconds = 9,
    caps = false,
    tone = 'mist',
    round = false,
    listClass = '',
    panel,
  }: {
    items: AutoAccordionItem[];
    /** Auto-advance. Ignored under reduced motion, which is always manual. */
    autoplay?: boolean;
    /** Names the pause control, e.g. "clinical evidence" → "Pause clinical evidence". */
    controlLabel: string;
    /** How long an item holds before the next opens, unless the item says otherwise. */
    seconds?: number;
    /** Small bold caps headers (the clinician quote list) instead of 17px semibold. */
    caps?: boolean;
    /** Hairline and rail track colour: mist (most lists) or blush (patient cards). */
    tone?: 'mist' | 'blush';
    /** The warm (patient) look: rounded rail ends and a round pause control. */
    round?: boolean;
    /** The list's own box, e.g. a top rule or a white card. */
    listClass?: string;
    /**
     * The detail pane, re-rendered for whichever item is open. Below 600px the
     * header labels are visually hidden (an icon rail), so a pane shows its own
     * title there: give it `min-[600px]:hidden`.
     */
    panel: Snippet<[AutoAccordionItem, number]>;
  } = $props();

  const uid = $props.id();

  let active = $state(0);
  let paused = $state(false);
  // Fails open: the observer below only ever *pauses* this. If
  // IntersectionObserver is missing — or never delivers, as in a hidden tab —
  // the accordion still runs rather than sitting frozen on item 1.
  let inView = $state(true);
  let reduceMotion = $state(false);
  let root = $state<HTMLElement>();

  // The progress rail *is* the timer: when its animation ends, the next item
  // opens. Pause/resume is one `animation-play-state`, and reduced motion (no
  // animation → no `animationend`) degrades to a plain manual accordion.
  const timed = $derived(autoplay && !reduceMotion && !paused);

  // Consecutive items sharing a `group` render under one label. Items keep
  // their original index — it drives `active`, the ids and the pane.
  const runs = $derived.by(() => {
    const out: { group?: string; entries: { item: AutoAccordionItem; index: number }[] }[] = [];
    items.forEach((item, index) => {
      const last = out[out.length - 1];
      if (last && last.group === item.group) last.entries.push({ item, index });
      else out.push({ group: item.group, entries: [{ item, index }] });
    });
    return out;
  });

  $effect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => (reduceMotion = query.matches);
    sync();
    query.addEventListener('change', sync);

    // Nothing advances while the section is off screen, so a reader who
    // scrolls back finds the item they left rather than item 1.
    let observer: IntersectionObserver | undefined;
    if (root && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
        },
        { threshold: 0.3 }
      );
      observer.observe(root);
    }

    return () => {
      query.removeEventListener('change', sync);
      observer?.disconnect();
    };
  });

  function open(index: number) {
    active = index;
    // The reader picked an item — stop moving the page under them. The control
    // flips to "Play", so auto-advance stays one click away (WCAG 2.2.2).
    paused = true;
  }

  function next() {
    active = (active + 1) % items.length;
  }

  // Arrow/Home/End between headers — the ARIA APG accordion pattern.
  function onHeaderKeydown(event: KeyboardEvent, index: number) {
    const last = items.length - 1;
    const target =
      event.key === 'ArrowDown'
        ? index === last
          ? 0
          : index + 1
        : event.key === 'ArrowUp'
          ? index === 0
            ? last
            : index - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : -1;
    if (target < 0) return;
    event.preventDefault();
    root?.querySelectorAll<HTMLButtonElement>('.ac-header')[target]?.focus();
  }

  // heroicons outline — pause / play
  const pauseIcon = 'M15.75 5.25v13.5m-7.5-13.5v13.5';
  const playIcon =
    'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z';
</script>

<!-- Autonomous accordion (canvas "acc" pattern, 2026-11-21): a titled list
     beside the pane from 600px (1 : 2), a 60px icon rail on a phone, where the
     labels are visually hidden and each pane shows its own title. Each header
     carries a 3px rail whose fill is the timer. Every pane stays in the DOM
     (faded, not removed), so nothing is hidden from crawlers. -->
{#if items.length}
  <div
    bind:this={root}
    class="ac-tone-{tone} grid items-start grid-cols-[60px_minmax(0,1fr)] gap-3.5
           min-[600px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] min-[600px]:gap-7"
    class:ac-round={round}
    class:ac-suspended={!inView}
  >
    <div>
      <div class="flex flex-col {listClass}">
        {#each runs as run (run.group ?? '_')}
          <!-- The visible label is a <p>, so role="group" + aria-label is what
               carries the split to assistive tech. -->
          <div role={run.group ? 'group' : undefined} aria-label={run.group}>
            {#if run.group}
              <p class="hidden min-[600px]:block pt-4 pb-1.5 pl-[18px] text-xs font-bold tracking-[0.1em] uppercase text-(--ink-soft)">
                {run.group}
              </p>
            {/if}
            {#each run.entries as { item, index: i } (item.id)}
              <h3 class={item.accentClass ?? ''}>
                <button
                  type="button"
                  class="ac-header relative w-full flex items-center gap-2.5 py-2.5 pl-[18px] text-left cursor-pointer transition-colors
                         focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--brand-ink)
                         {caps
                    ? 'min-h-[52px] text-[13px] font-bold tracking-[0.14em] uppercase'
                    : 'min-h-14 text-[17px] leading-[1.3] font-semibold'}
                         {i < items.length - 1 ? 'border-b border-(--ac-line)' : ''}
                         {i === active ? 'text-(--ink)' : 'text-(--ink-mute) hover:text-(--ink)'}"
                  id="{uid}-h{i}"
                  aria-expanded={i === active}
                  aria-controls="{uid}-p{i}"
                  onclick={() => open(i)}
                  onkeydown={(event) => onHeaderKeydown(event, i)}
                >
                  <span class="ac-track" aria-hidden="true">
                    {#if i === active}
                      <span
                        class="ac-fill"
                        class:ac-fill--timed={timed}
                        style="--ac-dwell: {(item.seconds ?? seconds) * 1000}ms"
                        onanimationend={next}
                      ></span>
                    {/if}
                  </span>
                  {#if item.icon}
                    <svg class="size-[22px] shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true"
                      ><path stroke-linecap="round" stroke-linejoin="round" d={item.icon} /></svg
                    >
                  {/if}
                  <span class="text-pretty {item.icon ? 'max-[600px]:sr-only' : ''}">{item.title}</span>
                </button>
              </h3>
            {/each}
          </div>
        {/each}
      </div>

      {#if autoplay && !reduceMotion}
        <div class="flex justify-end pt-2">
          <button
            type="button"
            class="size-11 grid place-items-center cursor-pointer text-(--brand-ink) transition-colors
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)
                   {round
              ? 'rounded-full bg-mist/35 hover:bg-mist/60 dark:bg-white/10 dark:hover:bg-white/15'
              : 'rounded-[3px] bg-white ring-1 ring-inset ring-mist hover:bg-mist/20 dark:bg-navy-900 dark:ring-white/15 dark:hover:bg-white/10'}"
            aria-label={paused ? `Play ${controlLabel}` : `Pause ${controlLabel}`}
            onclick={() => (paused = !paused)}
          >
            <svg class="size-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"
              ><path stroke-linecap="round" stroke-linejoin="round" d={paused ? playIcon : pauseIcon} /></svg
            >
          </button>
        </div>
      {/if}
    </div>

    <!-- Every pane is rendered, stacked in one grid cell, so the box is as tall
         as the tallest and nothing below the section moves as items advance —
         the design system's slider rule (§6). -->
    <div class="grid">
      {#each items as item, i (item.id)}
        <div
          id="{uid}-p{i}"
          role="region"
          aria-labelledby="{uid}-h{i}"
          class="ac-pane col-start-1 row-start-1 {item.accentClass ?? ''}"
          class:ac-pane--on={i === active}
          inert={i !== active}
        >
          {@render panel(item, i)}
        </div>
      {/each}
    </div>
  </div>
{/if}

<style>
  /* Hairline under each header and the rail's track, per tone; dark mode
     takes faint white for both. */
  .ac-tone-mist {
    --ac-line: var(--color-mist);
    --ac-track: color-mix(in srgb, var(--color-mist) 55%, white);
  }
  .ac-tone-blush {
    --ac-line: var(--color-blush);
    --ac-track: var(--color-blush);
  }
  @media (prefers-color-scheme: dark) {
    .ac-tone-mist,
    .ac-tone-blush {
      --ac-line: rgb(255 255 255 / 0.1);
      --ac-track: rgb(255 255 255 / 0.15);
    }
  }

  /* The rail: a 3px track at the header's left edge, the open item's fill
     growing down it over its dwell. */
  .ac-track {
    position: absolute;
    inset-inline-start: 0;
    inset-block: 10px;
    width: 3px;
    overflow: hidden;
    background: var(--ac-track);
  }
  .ac-round .ac-track {
    inset-block: 12px;
    border-radius: 3px;
  }
  .ac-fill {
    position: absolute;
    inset: 0;
    /* Progress rail is an interaction affordance, so it carries the brand
       highlight rather than the persona accent (design system §1). */
    background: var(--brand-ink);
    transform-origin: top;
  }

  /* Untimed (paused, autoplay off, reduced motion) the fill simply stands at
     full height, marking the open item. Timed, it grows and its `animationend`
     is what opens the next item. */
  @keyframes ac-bar {
    from {
      transform: scaleY(0);
    }
    to {
      transform: scaleY(1);
    }
  }
  .ac-fill--timed {
    animation: ac-bar var(--ac-dwell, 9000ms) linear forwards;
  }
  .ac-suspended .ac-fill--timed {
    animation-play-state: paused;
  }

  /* Pane crossfade — opacity only, the one treatment the design system allows
     for a slide change (§6). `visibility` keeps the hidden panes out of the
     a11y tree and out of the tab order without removing them from the DOM. */
  .ac-pane {
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.4s ease,
      visibility 0.4s;
  }
  .ac-pane--on {
    opacity: 1;
    visibility: visible;
  }

  @media (prefers-reduced-motion: reduce) {
    .ac-pane {
      transition: none;
    }
    /* No animation → no `animationend` → nothing auto-advances. This guard
       also covers the pre-hydration window, where `timed` is still true. */
    .ac-fill--timed {
      animation: none;
    }
  }
</style>
