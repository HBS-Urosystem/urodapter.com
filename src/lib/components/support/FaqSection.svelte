<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { faq, type Rich } from '$lib/content/support';
  import { contactAbout } from '$lib/content/site';

  // An unanswered question lands on the form with "General Question" chosen.
  const askHref = contactAbout('question');
</script>

{#snippet chevron()}
  <span aria-hidden="true" class="grid place-items-center size-9 shrink-0 rounded-full bg-mist/55 text-(--brand-ink) dark:bg-white/10">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
      class="size-[18px] transition-transform motion-reduce:transition-none group-open:rotate-180"><path d={faq.chevron} /></svg>
  </span>
{/snippet}

{#snippet rich(paragraph: Rich)}
  {#each paragraph as part, i (i)}
    {#if typeof part === 'string'}{part}{:else}<a href={part.href} target="_blank" rel="external noopener noreferrer" class="font-semibold text-(--brand-ink) underline underline-offset-2">{part.text}<span class="sr-only"> (opens in a new tab)</span></a>{/if}
  {/each}
{/snippet}

<!-- "Frequently Asked Questions" (canvas board 1/2): each question is a
     <details> with the short answer visible and the detailed answer one more
     <details> deep; the first is open. The aside sends unanswered questions
     to the contact form. -->
<section id="faq" aria-labelledby="faq-h" class="scroll-mt-6 bg-white dark:bg-navy-950">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h2 id="faq-h" class="display-light">{faq.heading}</h2>
      <p class="max-w-3xl text-lg leading-relaxed text-(--ink-soft)">{faq.intro}</p>
    </div>
    <div class="grid gap-x-12 gap-y-8 lg:grid-cols-3 items-start">
      <div use:reveal class="lg:col-span-2 flex flex-col gap-3">
        {#each faq.items as item, i (item.question)}
          <details open={i === 0} class="group rounded-2xl bg-white ring-1 ring-inset ring-mist dark:bg-white/5 dark:ring-white/10">
            <summary class="flex items-center justify-between gap-4 px-6 py-5 min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[19px] font-semibold leading-[1.35] text-(--ink) hover:text-(--brand-ink) rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)">
              {item.question}
              {@render chevron()}
            </summary>
            <div class="px-6 pb-6 flex flex-col gap-3.5">
              <p class="px-[18px] py-3.5 rounded-xl bg-mist/35 dark:bg-white/5 text-[17px] leading-[1.55] text-(--ink)"><strong class="block mb-1 text-xs tracking-[0.14em] uppercase text-(--brand-ink)">{faq.shortLabel}</strong>{item.short}</p>
              <details class="group/more">
                <summary class="inline-flex items-center gap-2 min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-(--brand-ink) rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)">
                  {faq.detailLabel}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4 transition-transform motion-reduce:transition-none group-open/more:rotate-180"><path d={faq.chevron} /></svg>
                </summary>
                <div class="pt-1.5 flex flex-col gap-3 leading-[1.65] text-(--ink-soft)">
                  {#each item.detail as paragraph, j (j)}<p>{@render rich(paragraph)}</p>{/each}
                </div>
              </details>
            </div>
          </details>
        {/each}
      </div>
      <aside class="lg:sticky lg:top-6 relative overflow-hidden rounded-2xl p-7 flex flex-col items-start gap-3 bg-navy-900 text-white dark:ring-1 dark:ring-white/10">
        <span aria-hidden="true" class="absolute -right-10 -top-10 size-[150px] rounded-full bg-navy-700"></span>
        <span aria-hidden="true" class="relative grid place-items-center size-12 rounded-[14px] bg-powder text-navy-950">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-6"><path d={faq.aside.icon} /></svg>
        </span>
        <h3 class="relative text-[22px] leading-tight font-semibold">{faq.aside.heading}</h3>
        <p class="relative leading-[1.55]">{faq.aside.body}</p>
        <a href={askHref} class="relative inline-flex items-center gap-2 min-h-12 py-2.5 leading-snug px-[22px] rounded-full font-bold bg-white text-navy-900 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua">
          {faq.aside.link} <span aria-hidden="true">→</span>
        </a>
      </aside>
    </div>
  </div>
</section>
