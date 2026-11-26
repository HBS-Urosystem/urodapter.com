<script lang="ts">
  import { tick } from 'svelte';
  import { page } from '$app/state';
  import { reveal } from '$lib/actions/reveal';
  import { using, videos } from '$lib/content/support';
  import type { ExplicitGate } from './explicit-gate.svelte';
  import type { VideoPlayer } from './video-player.svelte';

  let { gate, videoPlayer }: { gate: ExplicitGate; videoPlayer: VideoPlayer } = $props();

  const { webApp, realVideos, ifu, tips, icons } = using;
  let tipsOpen = $state(false);

  // /support#tips-inside is a shareable link to the "What's inside" panel. The
  // panel starts hidden, and a hidden element can't be scrolled to, so when the
  // URL carries this fragment (on load or after an in-page hash change) open
  // the panel first, then bring it into view. The layout's post-font scroll
  // correction then lands on the open panel as well. On the first run (a page
  // load) the jump is instant — html scrolls smoothly and would otherwise glide
  // down the whole page; later in-page hash changes keep the smooth glide.
  const insideId = 'tips-inside';
  let firstRun = true;
  $effect(() => {
    const behavior: ScrollBehavior = firstRun ? 'instant' : 'auto';
    firstRun = false;
    if (page.url.hash !== `#${insideId}`) return;
    tipsOpen = true;
    tick().then(() => document.getElementById(insideId)?.scrollIntoView({ block: 'start', behavior }));
  });

  // Canvas (2026-11-21): the Web App and the videos as navy cards with a soft
  // radial highlight and aqua pill buttons; the PDFs as white cards with text
  // links. Navy stays navy in dark mode.
  const darkCard =
    'relative overflow-hidden rounded-[20px] text-white p-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap items-center gap-x-7 gap-y-6 ' +
    'bg-[radial-gradient(circle_at_78%_42%,#22506a_0%,#0b3b54_68%)] dark:ring-1 dark:ring-white/10';
  const pill =
    'inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase whitespace-nowrap text-navy-950';
  const aquaButton =
    'self-start mt-1.5 inline-flex items-center gap-2.5 h-[52px] px-[26px] rounded-full whitespace-nowrap text-[17px] font-bold ' +
    'bg-aqua text-navy-950 transition-colors hover:bg-[#8fd4d7] cursor-pointer ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
  const lightCard =
    'rounded-2xl bg-white ring-1 ring-inset ring-mist px-6 py-[22px] flex items-start gap-[18px] dark:bg-navy-900 dark:ring-white/10';
  const textLink =
    'inline-flex items-center gap-2 min-h-11 font-bold text-(--brand-ink) rounded-sm cursor-pointer ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)';
</script>

{#snippet icon(d: string, size = 'size-5')}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="{size} shrink-0">
    <path {d} />
  </svg>
{/snippet}

<!-- "Using UroDapter" (canvas board 1/2): the Web App and the real-life videos
     (behind the 18+ gate), then the IFU and Tips & Tricks PDFs, with the
     "What's inside" summary of the Tips & Tricks on demand. -->
<section id="use" aria-labelledby="use-h" class="scroll-mt-6 bg-white dark:bg-navy-950">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h2 id="use-h" class="display-light">{using.heading}</h2>
      <p class="max-w-3xl text-lg leading-relaxed text-(--ink-soft) text-pretty">{using.intro}</p>
    </div>

    <div use:reveal class="grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(100%,28.75rem),1fr))]">
      <article class={darkCard}>
        <div class="flex-[1_1_15rem] min-w-0 flex flex-col items-start gap-3.5">
          <span class="{pill} bg-powder">{webApp.tag}</span>
          <h3 class="text-[clamp(1.75rem,2.6vw,2.125rem)] leading-[1.15] font-light tracking-[-0.01em]">{webApp.heading}</h3>
          <p class="text-[17px] leading-[1.6] text-[#e1eff7]">{webApp.body}</p>
          <a href={webApp.href} target="_blank" rel="external noopener noreferrer" class={aquaButton}>
            {webApp.link}<span class="sr-only">{webApp.srSuffix}</span>
            {@render icon(icons.external, 'size-[18px]')}
          </a>
          <span class="text-sm text-mist">{webApp.domain}</span>
        </div>
        <enhanced:img
          src={webApp.image}
          alt={webApp.imageAlt}
          sizes="200px"
          loading="lazy"
          class="flex-[0_1_12.5rem] w-50 max-w-full aspect-[540/560] object-cover rounded-2xl shadow-[0_18px_40px_rgba(4,24,36,0.45)]"
        />
      </article>

      <article class={darkCard}>
        <div class="flex-[1_1_15rem] min-w-0 flex flex-col items-start gap-3.5">
          <div class="flex flex-wrap gap-2">
            <span class="{pill} bg-powder">{realVideos.tag}</span>
            <span class="{pill} bg-sun">{realVideos.warning}</span>
          </div>
          <h3 class="text-[clamp(1.75rem,2.6vw,2.125rem)] leading-[1.15] font-light tracking-[-0.01em]">{realVideos.heading}</h3>
          <p class="text-[17px] leading-[1.6] text-[#e1eff7]">{realVideos.body}</p>
          <span class="text-[15px] text-mist">{realVideos.meta}</span>
          <button type="button" class={aquaButton} onclick={() => gate.request('real-videos')}>
            {realVideos.button} <span aria-hidden="true">→</span>
          </button>
        </div>
        <span aria-hidden="true" class="max-[600px]:hidden flex-[0_1_12.5rem] w-50 max-w-full aspect-[540/560] rounded-2xl bg-mist/12 ring-1 ring-inset ring-mist/25 grid place-items-center">
          <span class="grid place-items-center size-24 rounded-full bg-white/80 text-navy-900">
            {@render icon(realVideos.icon, 'size-10')}
          </span>
        </span>
      </article>
    </div>

    {#if gate.unlocked}
      <div class="flex flex-col gap-4">
        <p role="status" class="flex items-center gap-2.5 text-(--brand-ink)">
          {@render icon(realVideos.statusIcon)}
          {realVideos.unlocked}
        </p>
        <div id="real-videos" tabindex="-1" class="scroll-mt-6 rounded-2xl bg-navy-900 text-white p-[clamp(1.5rem,3vw,2.25rem)] flex flex-col gap-5 outline-none dark:ring-1 dark:ring-white/10">
          <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 class="text-[22px] font-semibold leading-tight">{realVideos.heading}</h3>
            <span class="text-sm text-mist">{realVideos.body}</span>
          </div>
          <div class="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]">
            <!-- Each poster opens the page's modal player (owner direction
                 2026-11-25); the footage has no audio track. -->
            {#each realVideos.videos as video (video.base)}
              {@const title = `${realVideos.heading}: ${video.label}`}
              <button
                type="button"
                onclick={(event) =>
                  videoPlayer.open(
                    { title, href: `${video.base}.mp4`, embed: null, file: { mp4: `${video.base}.mp4`, webm: `${video.base}.webm`, poster: `${video.base}-poster.jpg` } },
                    event.currentTarget,
                  )}
                aria-haspopup="dialog"
                aria-label="{videos.player.open(title)}, {video.duration}"
                class="group flex flex-col gap-2.5 text-left rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span class="relative block">
                  <img src="{video.base}-poster.jpg" alt="" loading="lazy" class="block w-full aspect-video object-cover rounded-xl bg-black" />
                  <span aria-hidden="true" class="absolute inset-0 m-auto grid place-items-center size-12 rounded-full bg-navy-900/80 text-white ring-1 ring-white/50 dark:bg-white/80 dark:text-navy-950 dark:ring-0 transition-transform group-hover:scale-110 motion-reduce:transition-none">
                    {@render icon(videos.icons.play, 'size-5 ml-0.5')}
                  </span>
                </span>
                <span class="flex justify-between gap-3 text-sm">
                  <span class="font-semibold">{video.label}</span>
                  <span class="text-mist tabular-nums">{video.duration}</span>
                </span>
              </button>
            {/each}
          </div>
        </div>
      </div>
    {/if}

    <div use:reveal class="grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(100%,21.25rem),1fr))]">
      {#each [ifu, tips] as doc (doc.heading)}
        <article class={lightCard}>
          <span aria-hidden="true" class="grid place-items-center size-12 shrink-0 rounded-[14px] bg-mist/55 text-(--brand-ink) dark:bg-white/10">
            {@render icon(icons.document, 'size-6')}
          </span>
          <div class="flex-1 min-w-0 flex flex-col gap-1.5">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h3 class="text-[19px] leading-[1.3] font-semibold text-(--ink)">{doc.heading}</h3>
              <span class="{pill} bg-mist/55 text-navy-900! dark:bg-white/10 dark:text-mist!">{doc.tag}</span>
            </div>
            <p class="text-[15px] leading-[1.55] text-(--ink-soft)">{doc.body}</p>
            <div class="flex flex-wrap items-center gap-x-6">
              <a href={doc.href} download rel="external" class={textLink}>
                {doc.link}
                {@render icon(icons.download, 'size-[18px]')}
              </a>
              {#if doc === tips}
                <button
                  type="button"
                  aria-expanded={tipsOpen}
                  aria-controls={insideId}
                  onclick={() => (tipsOpen = !tipsOpen)}
                  class={textLink}
                >
                  {tips.toggle}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
                    class="size-4 transition-transform motion-reduce:transition-none {tipsOpen ? 'rotate-180' : ''}"><path d={icons.chevron} /></svg>
                </button>
              {/if}
            </div>
          </div>
        </article>
      {/each}
    </div>

    <div
      id={insideId}
      hidden={!tipsOpen}
      class="-mt-2 scroll-mt-6 rounded-2xl bg-white ring-1 ring-inset ring-mist p-[clamp(1.5rem,3vw,2.25rem)] grid gap-x-12 gap-y-7 grid-cols-[repeat(auto-fit,minmax(min(100%,18.75rem),1fr))] dark:bg-navy-900 dark:ring-white/10"
    >
      {#each tips.groups as group, g (group.heading)}
        <div class="flex flex-col gap-2.5">
          {#if g === 0}
            <span class="text-xs font-bold tracking-[0.14em] uppercase text-(--brand-ink)">{tips.insideLabel}</span>
          {:else}
            <span aria-hidden="true" class="hidden sm:block h-[18px]"></span>
          {/if}
          <h3 class="text-[22px] leading-tight font-semibold text-(--ink)">{group.heading}</h3>
          {#if group.intro}
            <p class="text-[15px] leading-[1.55] text-(--ink-mute)">{group.intro}</p>
          {/if}
          <svelte:element this={group.numbered ? 'ol' : 'ul'} class="leading-[1.4] text-(--ink-soft)">
            {#each group.items as item, i (item)}
              <li class="flex items-baseline gap-3 py-2.5 shadow-[inset_0_-1px_0_var(--color-mist)] dark:shadow-[inset_0_-1px_0_rgb(255_255_255/0.1)]">
                {#if group.numbered}
                  <!-- Preflight removes the ol's own marker, so this span is the number
                       for sighted and screen-reader users alike (not aria-hidden). -->
                  <span class="w-5 shrink-0 text-right text-sm font-bold tabular-nums text-(--brand-ink)">{i + 1}.</span>
                {:else}
                  <span aria-hidden="true" class="mt-0.5 size-2 shrink-0 rounded-full bg-brand"></span>
                {/if}{item}
              </li>
            {/each}
          </svelte:element>
          {#if g === tips.groups.length - 1}
            <p class="mt-2 text-[15px] leading-[1.55] text-(--ink-mute)">{tips.note}</p>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>
