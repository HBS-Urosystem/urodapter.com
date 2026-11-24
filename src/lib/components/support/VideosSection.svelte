<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { videos } from '$lib/content/support';
  import type { Attachment } from 'svelte/attachments';
  import type { ExplicitGate } from './explicit-gate.svelte';

  let { gate }: { gate: ExplicitGate } = $props();

  // The 45-minute instruction video (explicit, client-hosted MP4) plays in
  // place: its button asks the 18+ question first, and on "yes" the player
  // opens under the item and starts — the accept click is the user gesture
  // that lets it play with sound.
  let instructionOpen = $state(false);
  // Focus stays on the play button (the closing dialog returns it there);
  // the player's controls are the next Tab stop.
  const startPlayer: Attachment<HTMLVideoElement> = (video) => {
    video.scrollIntoView({ block: 'nearest' });
    video.play().catch(() => {
      // Autoplay refused (no user activation left): the controls are there.
    });
  };

  const { feature, howTo, webinar, icons } = videos;
  // Canvas (2026-11-21): the feature video as a navy-950 card with a white
  // play disc in its corner and aqua link; white cards for the overview video
  // and the webinar (presenter portrait, a still per part); the other videos
  // as a plain list under hairlines.
  const pill =
    'inline-flex items-center h-6 px-2.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase whitespace-nowrap';
  const tagClass = `${pill} bg-mist/55 text-navy-900 dark:bg-white/10 dark:text-mist`;
  const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)';
  const playClass =
    `grid place-items-center shrink-0 rounded-full bg-navy-900 text-white transition-transform hover:scale-105 motion-reduce:transition-none dark:bg-white dark:text-navy-950 ${focusRing}`;
  const cardClass = 'rounded-2xl bg-white ring-1 ring-inset ring-mist dark:bg-navy-900 dark:ring-white/10';
</script>

{#snippet icon(d: string, size = 'size-4')}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="{size} shrink-0"><path {d} /></svg>
{/snippet}

{#snippet meta(tag: string, duration: string)}
  <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
    <span class={tagClass}>{tag}</span>
    <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-(--ink-mute) tabular-nums">{@render icon(icons.clock)}{duration}</span>
  </div>
{/snippet}

<!-- "Videos and Learning" (canvas board 1/2). Every video opens on YouTube in
     a new tab (links, not embeds — nothing loads from YouTube until a click);
     the 45-minute instruction video is self-hosted by the client and sits
     behind the 18+ gate. -->
<section id="videos" aria-labelledby="videos-h" class="scroll-mt-6 bg-mist/15 dark:bg-[#062536]">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h2 id="videos-h" class="display-light">{videos.heading}</h2>
      <p class="max-w-3xl text-lg leading-relaxed text-(--ink-soft) text-pretty">{videos.intro}</p>
    </div>

    <!-- Two columns (11:12) from 1100px (2026-11-24): the feature video and the
         short overview stacked on the left, the webinar on the right, so the
         feature card is no longer stretched to the height of the webinar list. -->
    <div use:reveal class="grid gap-5 items-stretch min-[1100px]:grid-cols-[minmax(0,11fr)_minmax(0,12fr)]">
      <div class="flex flex-col gap-5">
        <article class="grow relative overflow-hidden rounded-2xl bg-navy-950 text-white flex flex-col dark:ring-1 dark:ring-white/10">
          <div class="relative">
            <enhanced:img src={feature.image} alt={feature.imageAlt} sizes="(min-width: 1100px) 600px, 100vw" loading="lazy" class="block w-full aspect-video object-cover" />
            <a
              href={feature.href}
              target="_blank"
              rel="external noopener noreferrer"
              aria-label="{feature.play} (opens in a new tab)"
              class="absolute right-4 bottom-4 grid place-items-center size-14 rounded-full bg-white text-navy-900 shadow-[0_12px_30px_rgba(7,44,63,0.35)]
                     transition-transform hover:scale-105 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {@render icon(icons.play, 'size-6 ml-0.5')}
            </a>
          </div>
          <div class="grow px-6 pt-5 pb-6 flex flex-col justify-center items-start gap-2.5">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span class="{pill} bg-powder text-navy-950">{feature.tag}</span>
              <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-mist tabular-nums">{@render icon(icons.clock)}{feature.duration}</span>
            </div>
            <h3 class="text-xl leading-snug font-light text-pretty">{feature.heading}</h3>
            <a href={feature.href} target="_blank" rel="external noopener noreferrer" class="inline-flex items-center gap-2 min-h-11 font-bold text-aqua underline-offset-4 hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {feature.link}<span class="sr-only"> (opens on YouTube in a new tab)</span> {@render icon(icons.external)}
            </a>
          </div>
        </article>

        <article class="{cardClass} p-6 flex items-center gap-[18px]">
          <a
            href={howTo.href}
            target="_blank"
            rel="external noopener noreferrer"
            aria-label="Play on YouTube: {howTo.heading} (opens in a new tab)"
            class="grid place-items-center size-14 shrink-0 rounded-full bg-(--brand-ink) text-white dark:text-navy-950 transition-transform hover:scale-105 motion-reduce:transition-none {focusRing}"
          >
            {@render icon(icons.play, 'size-6 ml-0.5')}
          </a>
          <div class="flex flex-col gap-1.5">
            {@render meta(howTo.tag, howTo.duration)}
            <h3 class="text-lg leading-[1.35] font-semibold text-(--ink) text-pretty">{howTo.heading}</h3>
          </div>
        </article>
      </div>

      <article class="{cardClass} px-6 sm:px-7 py-6 flex flex-col gap-1.5">
        {@render meta(webinar.tag, webinar.count)}
        <h3 class="mt-1.5 text-lg leading-[1.35] font-semibold text-(--ink) text-pretty">{webinar.heading}</h3>
        <div class="mt-2 flex items-center gap-3.5">
          <enhanced:img src={webinar.presenter.image} alt="" sizes="56px" loading="lazy" class="size-14 shrink-0 rounded-full object-cover" />
          <p class="flex flex-col">
            <span class="font-bold text-(--ink)">{webinar.presenter.name}</span>
            <span class="text-sm text-(--ink-soft)">{webinar.presenter.role}</span>
          </p>
        </div>
        <ol class="mt-2">
          {#each webinar.parts as part (part.href)}
            <li class="py-3.5 shadow-[inset_0_-1px_0_var(--color-mist)] last:shadow-none dark:shadow-[inset_0_-1px_0_rgb(255_255_255/0.1)]">
              <a href={part.href} target="_blank" rel="external noopener noreferrer" class="group flex items-start sm:items-center gap-4 rounded-[10px] {focusRing}">
                <span class="relative shrink-0 w-24 min-[480px]:w-32">
                  <enhanced:img src={part.thumb} alt="" sizes="128px" loading="lazy" class="block w-full aspect-video object-cover rounded-[10px] ring-1 ring-inset ring-mist dark:ring-white/10" />
                  <span aria-hidden="true" class="absolute inset-0 m-auto grid place-items-center size-9 rounded-full bg-navy-900/85 text-white transition-transform group-hover:scale-110 motion-reduce:transition-none dark:bg-white/90 dark:text-navy-950">{@render icon(icons.play, 'size-4 ml-0.5')}</span>
                </span>
                <span class="min-w-0 flex flex-col gap-0.5">
                  <span class="flex items-baseline gap-2.5 text-sm font-bold text-(--brand-ink)">
                    Part {part.part}<span class="sr-only">:</span>
                    <span class="text-[13px] font-semibold text-(--ink-mute) tabular-nums">{part.duration}</span>
                  </span>
                  <span class="font-semibold text-(--ink)">{part.title}<span class="sr-only"> (opens on YouTube in a new tab)</span></span>
                  <span class="text-[15px] leading-normal text-(--ink-soft)">{part.body}</span>
                </span>
              </a>
            </li>
          {/each}
        </ol>
      </article>
    </div>

    <div class="flex flex-col gap-1">
      <h3 class="text-[13px] font-bold tracking-[0.14em] uppercase text-(--brand-ink)">{videos.moreHeading}</h3>
      <ul use:reveal>
        {#each videos.more as item (item.title)}
          <li class="py-[18px] flex flex-col gap-4 shadow-[inset_0_-1px_0_var(--color-mist)] dark:shadow-[inset_0_-1px_0_rgb(255_255_255/0.1)]">
            <div class="flex items-center gap-[18px]">
              <enhanced:img src={item.thumb} alt="" sizes="128px" loading="lazy" class="hidden min-[600px]:block w-32 shrink-0 aspect-video object-cover rounded-[10px]" />
              <div class="flex-1 min-w-0 flex flex-col gap-1.5">
                <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span class={tagClass}>{item.tag}</span>
                  <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-(--ink-mute) tabular-nums">{@render icon(icons.clock)}{item.duration}</span>
                  {#if item.explicit}
                    <span class="{pill} bg-sun text-navy-950">{videos.explicitLabel}</span>
                  {/if}
                </div>
                <span class="text-[17px] leading-[1.45] text-(--ink)">{item.title}</span>
              </div>
              {#if item.explicit}
                <button
                  type="button"
                  onclick={() => gate.request(null, () => (instructionOpen = true))}
                  aria-expanded={instructionOpen}
                  aria-controls="instruction-video"
                  aria-label="Play: {item.title}{gate.unlocked ? '' : ' (explicit medical content: confirm first)'}"
                  class="{playClass} size-12 cursor-pointer"
                >
                  {@render icon(icons.play, 'size-5 ml-0.5')}
                </button>
              {:else}
                <a href={item.href} target="_blank" rel="external noopener noreferrer" aria-label="Play: {item.title} (opens in a new tab)" class="{playClass} size-12">
                  {@render icon(icons.play, 'size-5 ml-0.5')}
                </a>
              {/if}
            </div>
            {#if item.explicit && instructionOpen && gate.unlocked}
              <div class="flex flex-col gap-2">
                <!-- Recorded talk with sound, no captions file from the client yet. -->
                <!-- svelte-ignore a11y_media_has_caption -->
                <video
                  id="instruction-video"
                  {@attach startPlayer}
                  src={item.href}
                  controls
                  playsinline
                  preload="metadata"
                  aria-label={videos.instructionVideoLabel}
                  class="w-full aspect-video rounded-xl bg-black"
                ></video>
                <a href={item.href} target="_blank" rel="external noopener noreferrer" class="self-start inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-(--brand-ink) underline-offset-4 hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)">
                  {videos.newTab} {@render icon(icons.external)}
                </a>
              </div>
            {/if}
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
