<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { implementation, implementationItems } from '$lib/content/clinicians';
  import AutoAccordion from '$lib/components/shared/AutoAccordion.svelte';

  const { indications, workflow, learning } = implementation;

  // check (heroicons outline) — the docx's ✓ list marker
  const checkIcon = 'm4.5 12.75 6 6 9-13.5';
</script>

<!-- Section 4 (0831 docx) — implementation. The docx's three blocks (the
     indications the reader already treats, the workflow checklist and the
     learning path) are the three accordion items: each block title already
     reads as a claim, and the pane beside it is the answer. -->
<section id="c-impl" aria-labelledby="implementation-heading" class="scroll-mt-6">
<div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)]">
  <p class="eyebrow rounded-[2px]!">{implementation.eyebrow}</p>
  <h2
    id="implementation-heading"
    class="mt-4 display-light"
  >
    {implementation.heading}
  </h2>
  <p class="mt-4 text-lg leading-relaxed text-(--ink-soft) max-w-3xl text-pretty">
    {implementation.intro}
  </p>

  <!-- Canvas (2026-11-21): the three blocks as a list under a navy rule; each
       pane is plain content, no card — a ✓ list with hairlines, a ✓ checklist,
       and the learning path with its resources as mist tiles. -->
  <div use:reveal class="mt-10">
    <AutoAccordion items={implementationItems} controlLabel="the implementation steps" listClass="border-t-2 border-navy-950 dark:border-white/60">
      {#snippet panel(item)}
        <div class="flex flex-col gap-3.5 pt-1">
          <p class="min-[600px]:hidden text-[19px] font-semibold text-(--ink)">{item.title}</p>
          {#if item.id === 'indications'}
            <p class="text-[15px] leading-normal text-(--ink-soft)">{indications.intro}</p>
            <ul class="flex flex-col">
              {#each indications.items as indication, i (indication.label)}
                <li class="flex gap-3.5 py-2.5 text-(--ink) {i < indications.items.length - 1 ? 'border-b border-mist dark:border-white/10' : ''}">
                  <span aria-hidden="true" class="w-6 shrink-0 flex items-center text-(--accent-ink)">
                    <svg class="size-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d={checkIcon} /></svg>
                  </span>
                  {indication.label}
                </li>
              {/each}
            </ul>
          {:else if item.id === 'workflow'}
            <ul class="flex flex-col gap-2.5">
              {#each workflow.items as workflowItem (workflowItem)}
                <li class="flex items-center gap-2.5 text-(--ink)">
                  <svg class="size-[18px] shrink-0 text-(--accent-ink)" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d={checkIcon} /></svg>
                  {workflowItem}
                </li>
              {/each}
            </ul>
          {:else}
            <ol class="flex flex-col gap-2.5">
              {#each learning.steps as step (step.label)}
                <li class="flex items-center gap-3 text-(--ink)">
                  <span aria-hidden="true" class="grid place-items-center size-[34px] shrink-0 rounded-[3px] bg-white ring-1 ring-inset ring-mist text-(--accent-ink) dark:bg-white/10 dark:ring-white/15">
                    <svg class="size-[18px]" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d={step.icon} /></svg>
                  </span>
                  {step.label}
                </li>
              {/each}
            </ol>
            <ul class="grid grid-cols-2 gap-2">
              {#each learning.resources as resource (resource)}
                <li class="px-3 py-2.5 rounded-[2px] bg-mist/35 dark:bg-white/10 text-[15px] text-(--ink)">{resource}</li>
              {/each}
            </ul>
          {/if}
        </div>
      {/snippet}
    </AutoAccordion>
  </div>
</div>
</section>
