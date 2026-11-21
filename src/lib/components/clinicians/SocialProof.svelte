<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { socialProof, socialProofItems } from '$lib/content/clinicians';
  import AutoAccordion from '$lib/components/shared/AutoAccordion.svelte';
  import ReadMoreCard from '$lib/components/shared/ReadMoreCard.svelte';

  // The accordion flattens both quote sets into one list, in the same order
  // `socialProofItems` is built; the pane looks its quote up by item id rather
  // than by position.
  const allQuotes = [...socialProof.clinicians.items, ...socialProof.patients.items];
  const quoteById = new Map(socialProofItems.map((item, i) => [item.id, allQuotes[i]]));
</script>

<!-- Section 3 (0831 docx) — social proof, in the docx's own order: clinician
     testimonials, then the "Trusted Worldwide" numbers, then patient
     testimonials. The adoption block's title and sentence serve as the section
     header so the docx wording appears once.

     The two quote grids are one AutoAccordion (design system §6a) since
     2026-09-13. This reverses §6's earlier "a grid beats a carousel, the
     quotes stay visible" call for *this* section — see §6a. What kept the old
     objection honest: the quote is the pane, which is always on screen rather
     than collapsed, and the clinician/patient split survives as the
     accordion's two labelled groups. The numbers row stays outside the
     accordion: it is the glanceable trust signal and only costs ~150px. -->
<!-- Canvas restyle 2026-11-18: mist-15 band. -->
<section id="c-social" aria-labelledby="social-proof-heading" class="scroll-mt-6 bg-mist/15 border-t border-mist dark:bg-[#062536] dark:border-white/10">
<div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)]">
  <p class="eyebrow rounded-[2px]!">{socialProof.eyebrow}</p>
  <h2
    id="social-proof-heading"
    class="mt-4 display-light"
  >
    {socialProof.heading}
  </h2>
  <p class="mt-4 text-lg leading-relaxed text-(--ink-soft) max-w-3xl text-pretty">
    {socialProof.intro}
  </p>

  <!-- "Trusted Worldwide" figures (canvas, 2026-11-21): one band under a
       navy rule — light 48px figures over their label, hairline dividers —
       not cards. The middle figure takes the pine accent, as on the canvas. -->
  <!-- Stacked below lg (a 48px "1,000,000+" needs a third of a wide row), with
       hairlines between the rows instead of beside the columns. -->
  <dl use:reveal class="mt-10 grid lg:grid-cols-3 border-t-2 border-navy-950 border-b border-b-mist dark:border-white/60 dark:border-b-white/10">
    {#each socialProof.stats as stat, i (stat.label)}
      <div class="flex flex-col-reverse gap-1.5 py-6 pb-7 lg:pr-6 {i === 0 ? '' : 'border-t border-mist lg:border-t-0 lg:pl-6 lg:shadow-[inset_1px_0_0_var(--color-mist)] dark:border-white/10 dark:lg:shadow-[inset_1px_0_0_rgb(255_255_255/0.1)]'}">
        <dt class="text-sm text-(--ink-soft)">{stat.label}{#if stat.source}&nbsp;· {stat.source}{/if}</dt>
        <dd class="text-5xl leading-none font-light tabular-nums {i === 1 ? 'text-(--accent-ink)' : 'text-(--ink)'}">{stat.value}</dd>
      </div>
    {/each}
  </dl>

  <div use:reveal class="mt-10 flex flex-col gap-6">
    <AutoAccordion items={socialProofItems} controlLabel="the testimonials" caps listClass="border-t-2 border-(--accent-ink)">
      {#snippet panel(item)}
        {@const quote = quoteById.get(item.id)}
        {#if quote}
        <!-- Canvas: the quote mark in a 44px sun circle, the quote at 17–19px,
             the attribution under a mist rule. On a phone the list is an icon
             rail, so the card names its theme first. -->
        <figure class="rounded-[2px] bg-white ring-1 ring-inset ring-mist dark:bg-navy-900 dark:ring-white/10 p-[clamp(1.375rem,3vw,2.25rem)] h-full flex flex-col justify-center gap-3.5">
          <p class="min-[600px]:hidden text-xs font-bold tracking-[0.14em] uppercase text-(--accent-ink)">{item.title}</p>
          <span aria-hidden="true" class="grid place-items-center size-11 shrink-0 rounded-full bg-sun pt-3.5 text-[36px] leading-none font-semibold text-navy-950">&ldquo;</span>
          <blockquote class="text-[clamp(1.0625rem,1.5vw,1.1875rem)] leading-[1.55] text-(--ink) text-pretty">
            {quote.quote}
          </blockquote>
          <figcaption class="mt-1.5 pt-4 border-t border-mist dark:border-white/10 flex flex-col gap-0.5 text-sm text-(--ink-soft)">
            <strong class="text-[15px] text-(--ink)">{quote.author}</strong>{quote.meta}
          </figcaption>
        </figure>
        {/if}
      {/snippet}
    </AutoAccordion>

    <p class="text-[13px] text-(--ink-soft)">{socialProof.clinicians.disclaimer}</p>

    <!-- Both "read more" destinations, side by side (canvas): the clinician
         collection as a white card with a pine button, the patient stories as
         a pine card with a white button. -->
    <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,26.25rem),1fr))] gap-4 items-stretch">
      <ReadMoreCard
        heading={socialProof.clinicians.more.heading}
        body={socialProof.clinicians.more.body}
        linkLabel={socialProof.clinicians.more.linkLabel}
        href={socialProof.clinicians.more.href}
      />
      <ReadMoreCard
        tone="pine"
        heading={socialProof.patients.more.heading}
        body={socialProof.patients.more.body}
        linkLabel={socialProof.patients.more.linkLabel}
        href={socialProof.patients.more.href}
      />
    </div>
  </div>
</div>
</section>
