<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { evidence, using } from '$lib/content/support';
  import { contactAbout } from '$lib/content/site';

  // The publication request lands on the form with "Medical Question" chosen.
  const publicationHref = contactAbout('medical');

  type Publication = (typeof evidence.studies)[number] | (typeof evidence.guidelines)[number];
  const linkClass =
    'inline-flex items-center gap-2 min-h-11 font-bold rounded-sm hover:underline underline-offset-4 ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)';
  const pill =
    'self-start inline-flex items-center h-6 px-2.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase whitespace-nowrap';
</script>

{#snippet icon(d: string)}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-[18px] shrink-0"><path {d} /></svg>
{/snippet}

<!-- Canvas (2026-11-21): studies on white cards, the two guideline documents
     on navy cards with a corner disc; teal text links (aqua on navy). Navy
     stays navy in dark mode. -->
{#snippet card(p: Publication, guideline: boolean)}
  <article
    class="relative overflow-hidden h-full rounded-2xl p-7 flex flex-col gap-3
           {guideline ? 'bg-navy-900 text-white dark:ring-1 dark:ring-white/10' : 'bg-white ring-1 ring-inset ring-mist dark:bg-navy-900 dark:ring-white/10'}"
  >
    {#if guideline}<span aria-hidden="true" class="absolute -right-9 -top-9 size-35 rounded-full bg-navy-700"></span>{/if}
    <span class="relative {pill} {guideline ? 'bg-powder text-navy-950' : 'bg-mist/55 text-navy-900 dark:bg-white/10 dark:text-mist'}">{p.type}</span>
    <h4 class="relative mt-1 text-[22px] leading-tight font-semibold {guideline ? '' : 'text-(--ink)'}">{p.title}</h4>
    {#if guideline}
      <p class="relative text-sm text-mist">{'source' in p && p.source ? p.source : 'citation' in p ? p.citation : ''}</p>
    {/if}
    <p class="relative grow leading-[1.6] text-pretty {guideline ? 'text-white' : 'text-(--ink-soft)'}">{p.body}</p>
    {#if !guideline && 'citation' in p}<p class="text-sm leading-normal text-(--ink-mute)">{p.citation}</p>{/if}
    <div class="relative flex flex-wrap gap-x-6 {guideline ? 'text-aqua' : 'text-(--brand-ink)'}">
      <a href={p.online.href} target="_blank" rel="external noopener noreferrer" class={linkClass}>
        {p.online.label}<span class="sr-only"> (opens in a new tab)</span> {@render icon(using.icons.external)}
      </a>
      {#if 'pdf' in p && p.pdf}
        <a href={p.pdf.href} download rel="external" class={linkClass}>
          {p.pdf.label}<span class="sr-only">, {p.title}</span>
          <span class="font-normal opacity-80">({p.pdf.size})</span> {@render icon(using.icons.download)}
        </a>
      {:else if 'contact' in p && p.contact}
        <a href={publicationHref} class={linkClass}>{p.contact.label} <span aria-hidden="true">→</span></a>
      {/if}
    </div>
  </article>
{/snippet}

<!-- "Clinical Evidence" (canvas board 1/2): three published studies, then the
     two guideline / consensus documents, each group under a small caps label. -->
<section id="evidence" aria-labelledby="evidence-h" class="scroll-mt-6 bg-mist/15 dark:bg-[#062536]">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h2 id="evidence-h" class="display-light">{evidence.heading}</h2>
      <p class="max-w-3xl text-lg leading-relaxed text-(--ink-soft) text-pretty">{evidence.intro}</p>
    </div>
    <h3 class="text-[13px] font-bold tracking-[0.14em] uppercase text-(--brand-ink)">{evidence.studiesHeading}</h3>
    <ul use:reveal class="-mt-4 grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))]">
      {#each evidence.studies as study (study.title)}<li>{@render card(study, false)}</li>{/each}
    </ul>
    <h3 class="text-[13px] font-bold tracking-[0.14em] uppercase text-(--brand-ink)">{evidence.guidelinesHeading}</h3>
    <ul use:reveal class="-mt-4 grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(100%,26.25rem),1fr))]">
      {#each evidence.guidelines as guideline (guideline.title)}<li>{@render card(guideline, true)}</li>{/each}
    </ul>
  </div>
</section>
