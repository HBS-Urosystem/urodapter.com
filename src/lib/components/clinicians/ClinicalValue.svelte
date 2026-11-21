<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { clinicalValue } from '$lib/content/clinicians';

  const groups = clinicalValue.groups;
  const uid = $props.id();

  // Below md the two cards share one cell and the side tabs pick which one
  // shows; from md both are simply visible. `compact` mirrors that breakpoint
  // for what CSS cannot express — the tab roles and `inert`. It starts false,
  // so the server render is the plain two-card version.
  let compact = $state(false);
  let active = $state(0);
  let paused = $state(false);
  // Fails open, like AutoAccordion's: the observer below only ever pauses.
  let inView = $state(true);
  let reduceMotion = $state(false);
  let root = $state<HTMLElement>();

  // The same timer as AutoAccordion (design system §6a): the open tab's rail
  // fill animates over the dwell and its `animationend` shows the next card.
  // Reduced motion → no animation → nothing advances. From md the tabs are
  // `display: none`, so no animation runs and nothing advances there either.
  const timed = $derived(!reduceMotion && !paused);

  $effect(() => {
    const narrow = window.matchMedia('(max-width: 47.98rem)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      compact = narrow.matches;
      reduceMotion = motion.matches;
    };
    sync();
    narrow.addEventListener('change', sync);
    motion.addEventListener('change', sync);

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
      narrow.removeEventListener('change', sync);
      motion.removeEventListener('change', sync);
      observer?.disconnect();
    };
  });

  // The reader picked a card — stop moving it under them (WCAG 2.2.2).
  function open(index: number) {
    active = index;
    paused = true;
  }

  function next() {
    active = (active + 1) % groups.length;
  }

  // Vertical tablist (ARIA APG): Up/Down/Home/End move focus and select.
  function onTabKeydown(event: KeyboardEvent, index: number) {
    const last = groups.length - 1;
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
    open(target);
    root?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[target]?.focus();
  }

  // The canvas marks every benefit with the same tick (heroicons: check).
  const checkIcon = 'm4.5 12.75 6 6 9-13.5';

  // heroicons outline — pause / play
  const pauseIcon = 'M15.75 5.25v13.5m-7.5-13.5v13.5';
  const playIcon =
    'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z';
</script>

<!-- Section 1 (0831 docx) — "Clinical Value for You and Your Patients": the
     two benefit groups as two boxes — the docx's own "1 box for the 3 patient
     benefit, 1 box for the clinician benefit". Canvas restyle 2026-11-18: the
     hero moved into ClinicianHero; square sun eyebrow, light display heading. -->
<section aria-labelledby="c-value" class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)]">
  <div class="flex flex-col items-start gap-4 max-w-3xl">
    <p class="eyebrow rounded-[2px]!">{clinicalValue.eyebrow}</p>
    <h2 id="c-value" class="display-light">{clinicalValue.heading}</h2>
  </div>

  <!-- Owner direction 2026-09-29: from md the two boxes sit side by side,
       always visible; the accordion is phone-only, and there the handle sits
       BESIDE the card — a narrow column of two side tabs (icon + vertical
       label + progress rail). Both cards share one grid cell, so the box is as
       tall as the taller card and nothing below moves when they swap (§6a). -->
  <div
    bind:this={root}
    use:reveal
    class="mt-10 grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 md:block"
    class:cv-suspended={!inView}
  >
    <!-- Canvas (2026-11-21): 44px side tabs — the group name in bold caps,
         turned vertical, with the 3px rail on the tab's inner edge — and a
         square pause control under them. -->
    <div class="md:hidden flex flex-col gap-2" role={compact ? 'tablist' : undefined} aria-orientation={compact ? 'vertical' : undefined} aria-label={compact ? clinicalValue.heading : undefined}>
      {#each groups as group, i (group.title)}
        <div class="{group.accentClass} relative flex-1 flex min-h-[190px]" style="--cv-dwell: {group.seconds * 1000}ms">
          <span class="cv-track" aria-hidden="true">
            {#if i === active}
              <span class="cv-fill" class:cv-fill--timed={timed} onanimationend={next}></span>
            {/if}
          </span>
          <button
            type="button"
            id="{uid}-tab{i}"
            role={compact ? 'tab' : undefined}
            aria-selected={compact ? i === active : undefined}
            aria-controls={compact ? `${uid}-panel${i}` : undefined}
            tabindex={compact && i !== active ? -1 : undefined}
            class="flex-1 grid place-items-center py-3 pr-1.5 cursor-pointer transition-colors
                   text-[13px] font-bold tracking-[0.12em] uppercase
                   focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--brand-ink)
                   {i === active ? 'text-(--ink)' : 'text-(--ink-mute) hover:text-(--ink)'}"
            onclick={() => open(i)}
            onkeydown={(event) => onTabKeydown(event, i)}
          >
            <span class="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap">{group.title}</span>
          </button>
        </div>
      {/each}

      {#if !reduceMotion}
        <button
          type="button"
          class="size-11 grid place-items-center rounded-[3px] bg-white ring-1 ring-inset ring-mist text-(--brand-ink) cursor-pointer transition-colors
                 hover:bg-mist/20 dark:bg-navy-900 dark:ring-white/15 dark:hover:bg-white/10
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)"
          aria-label={paused ? 'Play the clinical benefits' : 'Pause the clinical benefits'}
          onclick={() => (paused = !paused)}
        >
          <svg class="size-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"
            ><path stroke-linecap="round" stroke-linejoin="round" d={paused ? playIcon : pauseIcon} /></svg
          >
        </button>
      {/if}
    </div>

    <div class="cv-panes">
      {#each groups as group, i (group.title)}
        <div
          id="{uid}-panel{i}"
          class="cv-pane {group.accentClass}"
          class:cv-pane--on={i === active}
          role={compact ? 'tabpanel' : undefined}
          aria-labelledby={compact ? `${uid}-tab${i}` : undefined}
          inert={compact && i !== active}
        >
          <article aria-labelledby="{uid}-title{i}" class="h-full flex flex-col rounded-[2px] bg-white ring-1 ring-inset ring-mist p-[clamp(1.25rem,2.5vw,2rem)] dark:bg-navy-900 dark:ring-white/10">
            <!-- Canvas (2026-11-18): the group name as a caps label over a pine
                 rule, then each benefit as a row under a mist hairline. -->
            <h3 id="{uid}-title{i}" class="pb-3.5 border-b-2 border-(--accent-ink) text-sm font-bold tracking-[0.14em] uppercase text-(--accent-ink)">{group.title}</h3>
            <ul class="flex-1">
              {#each group.items as benefit (benefit.title)}
                <!-- Chip + title on one row; on a phone the body runs full
                     width under both, from md it aligns under the title. -->
                <li class="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 items-start py-5 border-b border-mist dark:border-white/10">
                  <span
                    class="grid place-items-center size-7 shrink-0 rounded-[3px] bg-white ring-1 ring-inset ring-mist text-(--accent-ink) dark:bg-white/10 dark:ring-white/15 row-span-2"
                    aria-hidden="true"
                  >
                    <svg class="size-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
                      ><path stroke-linecap="round" stroke-linejoin="round" d={checkIcon} /></svg
                    >
                  </span>
                  <h4 class="text-lg font-bold leading-snug text-(--ink) text-pretty">{benefit.title}</h4>
                  <p class="col-start-2 leading-[1.55] text-(--ink-soft) text-pretty">
                    {benefit.body}
                  </p>
                </li>
              {/each}
            </ul>
          </article>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  /* Phone: both cards in one cell, the open one visible — the box is as tall
     as the taller card, so nothing below moves. Crossfade opacity only (§6). */
  .cv-panes {
    display: grid;
  }
  .cv-pane {
    grid-area: 1 / 1;
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.4s ease,
      visibility 0.4s;
  }
  .cv-pane--on {
    opacity: 1;
    visibility: visible;
  }

  /* md and up: the two boxes side by side, both always visible. */
  @media (min-width: 48rem) {
    .cv-panes {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2rem 3rem;
    }
    .cv-pane {
      grid-area: auto;
      opacity: 1;
      visibility: visible;
      transition: none;
    }
  }

  /* The rail — AutoAccordion's 3px track, on the tab's inner edge. The fill
     is the timer: its `animationend` shows the next card. */
  .cv-track {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: 3px;
    overflow: hidden;
    background: color-mix(in srgb, var(--color-mist) 55%, white);
  }
  @media (prefers-color-scheme: dark) {
    .cv-track {
      background: rgb(255 255 255 / 0.15);
    }
  }
  .cv-fill {
    position: absolute;
    inset: 0;
    background: var(--brand-ink);
    transform-origin: top;
  }
  @keyframes cv-bar {
    from {
      transform: scaleY(0);
    }
    to {
      transform: scaleY(1);
    }
  }
  .cv-fill--timed {
    animation: cv-bar var(--cv-dwell, 12000ms) linear forwards;
  }
  .cv-suspended .cv-fill--timed {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .cv-pane {
      transition: none;
    }
    /* No animation → no `animationend` → nothing auto-advances; also covers
       the pre-hydration window. */
    .cv-fill--timed {
      animation: none;
    }
  }
</style>
