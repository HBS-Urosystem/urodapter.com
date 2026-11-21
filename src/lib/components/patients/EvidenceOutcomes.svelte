<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { evidence, evidenceItems } from '$lib/content/patients';
  import AutoAccordion from '$lib/components/shared/AutoAccordion.svelte';
  import OutcomesChart from '$lib/components/shared/OutcomesChart.svelte';
  import researchImage from '$lib/assets/patients/research-urologist.jpg?enhanced';
  import StatCard from '$lib/components/shared/StatCard.svelte';
</script>

<!-- Canvas restyle 2026-11-18: light display heading, and the urologist photo
     in the arch crop beside it. -->
<section id="evidence" aria-labelledby="evidence-heading" class="max-w-7xl mx-auto px-5 sm:px-8 pt-[clamp(1.5rem,3vw,2.5rem)] pb-[clamp(3.5rem,6vw,6rem)] scroll-mt-6">
  <div class="flex flex-wrap items-center gap-x-14 gap-y-8">
    <div class="flex-[1_1_26rem] min-w-0">
      <p class="eyebrow">{evidence.eyebrow}</p>
      <h2
        id="evidence-heading"
        class="mt-4 display-light"
      >
        {evidence.heading}
      </h2>
      <p class="mt-4 text-lg leading-relaxed text-(--ink-soft) max-w-3xl text-pretty">
        {evidence.intro}
      </p>
    </div>
    <enhanced:img
      src={researchImage}
      alt={evidence.imageAlt}
      sizes="(min-width: 1024px) 520px, 100vw"
      loading="lazy"
      class="flex-[1_1_22.5rem] min-w-0 max-w-[32.5rem] mx-auto w-full aspect-[16/10] object-cover object-[62%_0%] rounded-[999px_999px_2rem_2rem/60%_60%_2rem_2rem]"
    />
  </div>

  <!-- Stat snippets: first word highlighted (docx spec) -->
  <div use:reveal class="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
    {#each evidence.stats as stat (stat.highlight)}
      <StatCard highlight={stat.highlight} rest={stat.rest} source={stat.source} icon={stat.icon} />
    {/each}
  </div>

  <!-- Chart, expert consensus and clinician quotes are three parallel answers
       to the section's question, so they are an AutoAccordion (design system
       §6a) rather than three stacked blocks. Canvas (2026-11-21): the list in
       a white rounded card; the chart on a white card, the consensus on a
       blush card with a blob, the clinicians' quotes on a near-square white
       card, all three visible, each under a hairline (the first under pine). -->
  <div use:reveal class="mt-6">
    <AutoAccordion
      items={evidenceItems}
      controlLabel="the research findings"
      seconds={12}
      round
      listClass="rounded-[28px] bg-white ring-1 ring-inset ring-mist px-1.5 pt-1 pb-2 min-[600px]:px-5 min-[600px]:pt-2 min-[600px]:pb-3.5 dark:bg-navy-900 dark:ring-white/10"
    >
      {#snippet panel(item)}
        {#if item.id === 'chart'}
          <article class="h-full rounded-[28px] bg-white ring-1 ring-inset ring-mist p-[clamp(1.25rem,2.5vw,2rem)] flex flex-col gap-5 dark:bg-navy-900 dark:ring-white/10">
            <p class="min-[600px]:hidden text-[22px] font-semibold text-(--ink)">{item.title}</p>
            <OutcomesChart intro={evidence.chart.intro} columns={evidence.chart.columns} source={evidence.chart.source} />
          </article>
        {:else if item.id === 'consensus'}
          <article class="relative overflow-hidden h-full rounded-[28px] bg-[color-mix(in_srgb,var(--color-blush)_40%,white)] p-[clamp(1.25rem,2.5vw,2rem)] flex flex-col gap-4.5 dark:bg-navy-900 dark:ring-1 dark:ring-blush/20">
            <div aria-hidden="true" class="absolute -right-15 -bottom-[70px] w-55 h-50 rounded-[58%_42%_55%_45%/52%_60%_40%_48%] bg-blush dark:bg-blush/15"></div>
            <span aria-hidden="true" class="relative grid place-items-center size-13 rounded-full bg-white text-navy-900 dark:bg-white/10 dark:text-white">
              <svg class="size-[26px]" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d={evidence.consensus.icon} /></svg>
            </span>
            <p class="relative min-[600px]:hidden text-[22px] font-semibold text-(--ink)">{item.title}</p>
            <p class="relative text-[17px] leading-[1.6] text-(--ink) text-pretty">{evidence.consensus.body}</p>
            <p class="relative mt-auto text-[13px] leading-normal text-(--ink-soft)">{evidence.consensus.source}</p>
          </article>
        {:else}
          <article class="h-full rounded-[4px] bg-white ring-1 ring-inset ring-mist p-[clamp(1.25rem,2.5vw,2rem)] flex flex-col gap-5 dark:bg-navy-900 dark:ring-white/10">
            <p class="min-[600px]:hidden text-[22px] font-semibold text-(--ink)">{item.title}</p>
            {#each evidence.clinicians.quotes as quote, i (quote.author)}
              <figure class="pt-4 flex flex-col gap-2 {i === 0 ? 'border-t-2 border-pine dark:border-aqua' : 'border-t border-mist dark:border-white/10'}">
                <blockquote class="leading-[1.55] text-(--ink) text-pretty">“{quote.quote}”</blockquote>
                <figcaption class="text-sm text-(--ink-soft)"><strong class="text-(--ink)">{quote.author}</strong> · {quote.org}</figcaption>
              </figure>
            {/each}
            <p class="mt-auto text-[13px] text-(--ink-soft)">{evidence.clinicians.disclaimer}</p>
          </article>
        {/if}
      {/snippet}
    </AutoAccordion>
  </div>
</section>
