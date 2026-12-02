<script lang="ts">
  import { resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';
  import { supportHero } from '$lib/content/support';
  import product from '$lib/assets/product/urodapter-on-syringe.png?enhanced';

  const topics = supportHero.topics.map((topic) => ({
    ...topic,
    href: (resolve('/support') + topic.hash) as ResolvedPathname,
  }));

  // The UroDapter mark's cross (UroDapterLogo), drawn large and faint in the
  // top-right corner, as on the canvas.
  const plus =
    'm569.37 223.06h-34.87v-37.27c0-18.86-15.29-34.16-34.16-34.16h-.71c-18.86 0-34.16 15.29-34.16 34.16v37.27h-34.87c-18.86 0-34.15 15.29-34.15 34.15v.71c0 18.86 15.29 34.15 34.15 34.15h34.87v32.48c0 18.86 15.29 34.15 34.16 34.15h.71c18.86 0 34.16-15.29 34.16-34.15v-32.48h34.87c18.86 0 34.15-15.29 34.15-34.15v-.71c0-18.86-15.29-34.15-34.15-34.15z';
</script>

<!-- Support Center hero (canvas board 1/2): title, display line, intro and the
     seven topic cards — in-page links to the sections below. -->
<section
  aria-labelledby="s-hero"
  class="relative overflow-hidden bg-linear-to-b from-mist/35 to-mist/15 dark:from-[#041c29] dark:to-navy-950"
>
  <!-- The plus and the product shot share one box, so the product stays centred
       where the plus's two bars cross: (500.35, 257.57) in the path's coordinates
       = 49.93% / 51.24% of the viewBox (owner direction 2026-12-02). Re-measure if
       the path or the viewBox changes. The product is as wide as on the clinician
       and patient heroes: 124.8px (24% of a 520px photo column), shrinking in
       proportion below a 560px viewport, i.e. 24% of (100vw − 2.5rem). The plus
       is 2.5× the product (312px, ≈ 200px at 375px), so the crossing stays clear
       of the headline at every width (owner direction 2026-12-02). -->
  <div class="absolute -right-8 -top-10 size-[min(19.5rem,calc((100vw-2.5rem)*0.6))] sm:-right-10 sm:-top-13">
    <svg viewBox="397 151.5 207 207" aria-hidden="true" class="size-full fill-mist/55 dark:fill-white/4"><path d={plus} /></svg>
    <enhanced:img
      src={product}
      alt={supportHero.productAlt}
      sizes="125px"
      class="absolute left-[49.93%] top-[51.24%] w-[min(7.8rem,calc((100vw-2.5rem)*0.24))] h-auto -translate-1/2 -scale-y-100 -rotate-6 drop-shadow-[0_12px_18px_rgba(11,59,84,0.3)]"
    />
  </div>
  <div class="relative max-w-7xl mx-auto px-5 sm:px-8 hero-top pb-12 sm:pb-20 flex flex-col gap-6">
    <span class="eyebrow self-start">{supportHero.eyebrow}</span>
    <h1 class="display-title text-(--brand-ink)!">{supportHero.title}</h1>
    <h2 id="s-hero" class="display-light -mt-2">{supportHero.heading}</h2>
    <p class="max-w-2xl text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-relaxed text-(--ink-soft) text-pretty">
      {supportHero.intro}
    </p>
    <nav aria-label={supportHero.navLabel} class="mt-3">
      <ul class="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,17.5rem),1fr))]">
        {#each topics as topic (topic.hash)}
          <li>
            <a
              href={topic.href}
              class="group h-full flex items-start gap-4 p-5 rounded-2xl transition-colors
                     bg-white ring-1 ring-inset ring-mist hover:ring-(--brand-ink)/40
                     dark:bg-white/5 dark:ring-white/10 dark:hover:ring-(--brand-ink)/50
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)"
            >
              <span aria-hidden="true" class="grid place-items-center size-12 shrink-0 rounded-[14px] bg-mist/55 text-(--brand-ink) dark:bg-white/10">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-6">
                  {#each [topic.icon].flat() as d (d)}<path {d} />{/each}
                </svg>
              </span>
              <span class="flex flex-col gap-1 min-w-0">
                <span class="text-lg font-semibold leading-tight text-(--ink)">
                  {topic.title}
                  <span aria-hidden="true" class="inline-block text-(--brand-ink) transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
                </span>
                <span class="text-[15px] leading-snug text-(--ink-soft)">{topic.body}</span>
              </span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  </div>
</section>
