<script lang="ts">
  let {
    highlight,
    rest,
    source,
    icon,
  }: { highlight: string; rest: string; source?: string; icon: string } = $props();
</script>

<!-- Stat snippet (canvas patient board, 2026-11-21): a mist-35 card with the
     page's corner radius, a white 48px icon circle beside the highlight in the
     light display weight, the sentence, and the citation at the foot. -->
<article class="h-full rounded-[28px] bg-mist/35 dark:bg-white/5 p-[26px] flex flex-col gap-2.5">
  <div class="flex items-center gap-3.5">
    <span aria-hidden="true" class="grid place-items-center size-12 shrink-0 rounded-full bg-white text-navy-900 dark:bg-navy-900 dark:text-white">
      <svg class="size-6" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d={icon} /></svg>
    </span>
    <strong class="text-[30px] leading-[1.1] font-light text-(--ink)">{highlight}</strong>
  </div>
  <p class="text-[17px] leading-normal text-(--ink-soft) text-pretty">{rest}</p>
  {#if source}
    <p class="mt-auto text-[13px] text-(--ink-soft)">{source}</p>
  {/if}
</article>
