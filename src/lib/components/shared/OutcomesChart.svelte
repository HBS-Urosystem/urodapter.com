<script lang="ts">
  type Row = { label: string; value: number };
  type Column = { title: string; series: 'trying' | 'continuing'; rows: Row[] };

  let {
    intro = undefined,
    columns,
    source,
  }: { intro?: string; columns: Column[]; source: string } = $props();
</script>

<!-- Two single-series labelled-bar lists on a shared 0–100% scale (canvas,
     2026-11-21): a legend swatch on each column title — steel for trying,
     pine for continuing — and per row the label over a 10px rounded bar with
     its value beside it. Every label and value is real text; the bars are
     decoration over an accessible list. -->
<div class="flex flex-col gap-5">
  {#if intro}
    <p class="leading-[1.55] text-(--ink-soft) text-pretty">{intro}</p>
  {/if}

  <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-x-10 gap-y-6">
    {#each columns as column (column.title)}
      {@const fill = column.series === 'trying' ? 'bg-steel' : 'bg-pine dark:bg-aqua'}
      <div class="flex flex-col gap-3">
        <h4 class="flex items-center gap-2 text-sm font-bold text-(--ink)">
          <span aria-hidden="true" class="size-3 rounded-[3px] {fill}"></span>{column.title}
        </h4>
        <ul class="flex flex-col gap-3">
          {#each column.rows as row (row.label)}
            <li class="grid grid-cols-[minmax(0,1fr)_40px] items-center gap-x-2.5 gap-y-1 text-sm text-(--ink-soft)">
              <span class="col-span-full">{row.label}</span>
              <span class="h-2.5 rounded-[5px] bg-mist/35 dark:bg-white/10" aria-hidden="true">
                <span class="block h-full rounded-[5px] {fill}" style="width: {row.value}%"></span>
              </span>
              <span class="text-right tabular-nums text-(--ink)">{row.value}%</span>
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>

  <p class="mt-auto text-[13px] text-(--ink-soft)">{source}</p>
</div>
