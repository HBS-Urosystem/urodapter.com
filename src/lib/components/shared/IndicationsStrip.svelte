<script lang="ts">
  let {
    text,
    items,
  }: { text: string; items: { label: string; icon?: string }[] } = $props();

  // Canvas (patient board, 2026-11-21): each condition a white pill with a
  // small dot — aqua, aqua, cerulean, steel, in that order.
  const dots = ['bg-aqua', 'bg-aqua', 'bg-cerulean', 'bg-steel'];
</script>

<!-- The indications line beside the conditions it names, straight on the
     band (no panel), the pills wrapping under the sentence when narrow. -->
<div class="flex flex-wrap items-center gap-x-10 gap-y-5 pt-2">
  <p class="flex-[1_1_30rem] text-[17px] leading-[1.6] text-(--ink-soft) text-pretty">{text}</p>
  <ul class="flex flex-wrap gap-2.5">
    {#each items as item, i (item.label)}
      <li class="inline-flex items-center gap-2 min-h-10 py-1.5 leading-snug px-4 rounded-full bg-white dark:bg-navy-900 text-[15px] font-semibold text-(--ink)">
        <span aria-hidden="true" class="size-2 rounded-full {dots[i % dots.length]}"></span>
        {item.label}
      </li>
    {/each}
  </ul>
</div>
