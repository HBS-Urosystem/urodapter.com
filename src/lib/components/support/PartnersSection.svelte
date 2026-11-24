<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { partners, type Partner } from '$lib/content/support';

  const { strategic, icons } = partners;
  // Canvas (2026-11-21): bold teal text links (aqua on the navy card).
  const linkClass =
    'inline-flex items-center gap-2 min-h-11 font-bold underline-offset-4 hover:underline rounded-sm ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)';
  const groupLabel = 'text-[13px] font-bold tracking-[0.14em] uppercase text-(--brand-ink)';
</script>

{#snippet icon(d: string)}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4 shrink-0">
    {#each d.split(' M') as part, i (i)}<path d={i ? `M${part}` : part} />{/each}
  </svg>
{/snippet}

{#snippet partnerCard(p: Partner)}
  <article class="h-full rounded-2xl p-6 flex flex-col gap-3.5 bg-white ring-1 ring-inset ring-mist dark:bg-navy-900 dark:ring-white/10">
    <!-- Logo tile as on the canvas: full card width, 72px, each logo at its own
         height. Logos on white sit on a light mist tile with multiply blending
         (their white ground disappears, in dark mode too — the tile stays
         light); Apex, drawn on black, sits on a navy tile with screen
         blending, so its black ground disappears instead. -->
    <span
      class="flex items-center justify-center w-full h-[72px] rounded-xl px-5 py-3
             {p.logoOnDark
        ? 'bg-navy-900 dark:ring-1 dark:ring-inset dark:ring-white/10'
        : 'bg-[color-mix(in_srgb,var(--color-mist)_35%,white)] dark:bg-[color-mix(in_srgb,var(--color-mist)_85%,white)]'}"
    >
      <enhanced:img
        src={p.logo}
        alt={p.logoAlt}
        sizes="240px"
        loading="lazy"
        class="block max-w-full w-auto h-auto object-contain {p.logoFit} {p.logoOnDark ? 'mix-blend-screen' : 'mix-blend-multiply'}"
      />
    </span>
    <div class="flex flex-col gap-1">
      <h4 class="text-[19px] font-semibold leading-[1.3] text-(--ink)">{p.name}</h4>
      <span class="inline-flex items-center gap-1.5 text-[15px] text-(--ink-soft)">{@render icon(icons.pin)}{p.country}</span>
      {#if p.href}
        <a href={p.href} target="_blank" rel="external noopener noreferrer" class="{linkClass} self-start text-(--brand-ink)">
          {partners.visitWebsite}<span class="sr-only">: {p.name} (opens in a new tab)</span> {@render icon(icons.external)}
        </a>
      {/if}
    </div>
    {#if p.contact}
      <!-- Contact details pinned to the card's foot so the rows line up across a
           grid row. A narrow card breaks the email before the @ (<wbr>). -->
      <dl class="mt-auto grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 pt-3 border-t border-mist/70 dark:border-white/10 text-sm">
        <dt class="text-(--ink-mute)">{partners.contactLabels.person}</dt>
        <dd class="text-(--ink)">{p.contact.person}</dd>
        <dt class="text-(--ink-mute)">{partners.contactLabels.email}</dt>
        <dd class="min-w-0"><a href="mailto:{p.contact.email}" rel="external" class="[overflow-wrap:anywhere] font-semibold text-(--brand-ink) underline-offset-4 hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)">{p.contact.email.split('@')[0]}<wbr />@{p.contact.email.split('@')[1]}</a></dd>
        <dt class="text-(--ink-mute)">{partners.contactLabels.phone}</dt>
        <dd><a href="tel:{p.contact.tel}" rel="external" class="font-semibold text-(--brand-ink) tabular-nums underline-offset-4 hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)">{p.contact.phone}</a></dd>
      </dl>
    {/if}
  </article>
{/snippet}

<!-- "Partners" (canvas board 2/2): the strategic partner (IBSA), the clinical
     partner and the distributors; the closing link goes to the distributor
     journey (lilac — the distributor's colour). -->
<section id="partners" aria-labelledby="partners-h" class="scroll-mt-6 bg-white dark:bg-navy-950">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h2 id="partners-h" class="display-light">{partners.heading}</h2>
      <p class="max-w-3xl text-lg leading-relaxed text-(--ink-soft)">{partners.intro}</p>
    </div>

    <!-- The strategic partner on a navy card, the product shot tipped over
         its bottom-right corner (canvas). Navy in both colour schemes. -->
    <article use:reveal class="relative overflow-hidden rounded-2xl p-[clamp(1.5rem,3vw,2.5rem)] grid gap-x-10 gap-y-5 items-center grid-cols-[repeat(auto-fit,minmax(min(100%,18.75rem),1fr))] bg-navy-900 text-white dark:ring-1 dark:ring-white/10">
      <!-- Wrapped: <enhanced:img> renders a <picture>, which would otherwise
           take the grid's first cell. -->
      <div aria-hidden="true" class="absolute right-6 -bottom-2.5 w-[110px] -scale-y-100 rotate-6 opacity-90 drop-shadow-[0_12px_16px_rgba(0,0,0,0.3)]">
        <enhanced:img src={strategic.image} alt="" sizes="110px" loading="lazy" class="block w-full h-auto" />
      </div>
      <div class="relative flex flex-col items-start gap-2.5">
        <span class="inline-flex items-center h-6 px-2.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase whitespace-nowrap bg-powder text-navy-950">{strategic.tag}</span>
        <h3 class="mt-1">
          <span class="sr-only">{strategic.logoAlt}</span>
          <span aria-hidden="true" class="flex px-[18px] py-3 rounded-xl bg-white">
            <enhanced:img src={strategic.logo} alt="" sizes="160px" loading="lazy" class="block h-12 w-auto" />
          </span>
        </h3>
        <a href={strategic.href} target="_blank" rel="external noopener noreferrer" class="{linkClass} text-aqua focus-visible:outline-white!">
          {partners.visitWebsite}<span class="sr-only">: IBSA (opens in a new tab)</span> {@render icon(icons.external)}
        </a>
      </div>
      <p class="relative mr-[clamp(0px,8vw,120px)] text-[17px] leading-[1.6]">{strategic.body}</p>
    </article>
    <h3 class={groupLabel}>{partners.clinicalHeading}</h3>
    <ul use:reveal class="-mt-4 grid gap-5 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]">
      {#each partners.clinical as p (p.name)}<li>{@render partnerCard(p)}</li>{/each}
    </ul>
    <h3 class={groupLabel}>{partners.distributorsHeading}</h3>
    <ul use:reveal class="-mt-4 grid gap-5 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]">
      {#each partners.distributors as p (p.name)}<li>{@render partnerCard(p)}</li>{/each}
    </ul>
    <div class="accent-distributor flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl px-7 py-6 bg-[color-mix(in_srgb,var(--color-lilac)_20%,white)] dark:bg-lilac/10">
      <span class="text-lg leading-[1.45] text-(--ink)">{partners.cta.text}</span>
      <a href={partners.cta.href} class="group inline-flex items-center gap-2 min-h-12 py-2.5 leading-snug px-[22px] rounded-full font-bold bg-[#695e82] text-white hover:bg-[#5a5070] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent-ink)">
        {partners.cta.link} <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
      </a>
    </div>
  </div>
</section>
