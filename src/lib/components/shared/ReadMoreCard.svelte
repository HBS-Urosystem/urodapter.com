<script lang="ts">
  import type { ResolvedPathname } from '$app/types';

  let {
    heading,
    body,
    linkLabel,
    href,
    tone = 'light',
    round = false,
  }: {
    heading: string;
    body: string;
    linkLabel: string;
    href: ResolvedPathname;
    /** `light`: white card, pine button. `pine`: pine card, white button. */
    tone?: 'light' | 'pine';
    /** The patient page's warm shape (30px corners, pill button, a blob);
     *  otherwise the clinician page's square one (a corner triangle). */
    round?: boolean;
  } = $props();

  const pine = $derived(tone === 'pine');
</script>

<!-- "Read more" link card (canvas, 2026-11-21): the text and one button side
     by side, wrapping under each other when narrow. Pine in both colour
     schemes; the light card turns navy in dark mode. -->
<div
  class="relative overflow-hidden flex flex-wrap items-center justify-between
         {round ? 'rounded-[30px] p-[clamp(1.5rem,3vw,2.25rem)] gap-x-10 gap-y-5' : 'rounded-[2px] px-[26px] py-[22px] gap-x-8 gap-y-4'}
         {pine ? 'bg-pine text-white' : 'bg-white ring-1 ring-inset ring-mist dark:bg-navy-900 dark:ring-white/10'}"
>
  {#if pine}
    <div
      aria-hidden="true"
      class="absolute bg-lagoon opacity-30
             {round
        ? '-right-[50px] -bottom-20 w-60 h-[200px] rounded-[52%_48%_44%_56%/56%_44%_56%_44%]'
        : 'right-0 bottom-0 w-2/5 h-3/5 [clip-path:polygon(100%_0,100%_100%,0_100%)]'}"
    ></div>
  {/if}
  <div class="relative flex flex-col max-w-160 {round ? 'gap-1.5' : 'gap-1'}">
    <h3 class="{round ? 'text-2xl leading-tight font-semibold' : 'text-lg font-bold'} {pine ? '' : 'text-(--ink)'}">{heading}</h3>
    <p class="{round ? 'leading-[1.55]' : 'text-[15px] leading-normal'} {pine ? 'text-white' : 'text-(--ink-soft)'}">{body}</p>
  </div>
  <a
    {href}
    class="group relative inline-flex items-center gap-2 min-h-12 py-2.5 leading-snug transition-colors
           focus-visible:outline-2 focus-visible:outline-offset-2
           {round ? 'px-[22px] rounded-full font-semibold' : 'px-5 rounded-[3px] text-[15px] font-bold'}
           {pine
      ? 'bg-white text-pine hover:bg-mist focus-visible:outline-white'
      : 'bg-pine text-white hover:bg-[#125857] focus-visible:outline-(--brand-ink)'}"
  >
    {linkLabel}
    <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
  </a>
</div>
