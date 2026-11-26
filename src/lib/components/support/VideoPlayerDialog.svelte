<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import { videos } from '$lib/content/support';
  import type { VideoPlayer } from './video-player.svelte';

  let { player }: { player: VideoPlayer } = $props();
  const video = $derived(player.current);

  // A native modal <dialog>: focus is trapped inside it, Escape closes it, and
  // the player only exists while it is open, so closing stops playback. Every
  // way of closing (button, Escape, backdrop click) ends in the `close` event.
  const syncOpen: Attachment<HTMLDialogElement> = (dialog) => {
    if (video && !dialog.open) dialog.showModal();
    if (!video && dialog.open) dialog.close();
  };

  const { player: labels, icons } = videos;
</script>

<!-- A click on the backdrop lands on the <dialog> itself (its content box is
     filled by the panel), so it closes; Escape is the keyboard equivalent. -->
<dialog
  {@attach syncOpen}
  aria-labelledby="player-h"
  onclose={() => player.closed()}
  onclick={(event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }}
  class="m-auto p-0 w-[min(72rem,calc(100%-2rem),calc((100dvh-11rem)*16/9))] min-w-[min(20rem,calc(100%-2rem))]
         overflow-hidden rounded-2xl bg-navy-950 text-white ring-1 ring-white/10 shadow-2xl backdrop:bg-navy-950/90"
>
  {#if video}
    <div class="flex items-start justify-between gap-4 px-5 pt-4 pb-3">
      <h2 id="player-h" class="pt-2 text-lg leading-snug font-semibold text-pretty">{video.title}</h2>
      <button
        type="button"
        onclick={(event) => event.currentTarget.closest('dialog')?.close()}
        aria-label={labels.close}
        class="grid place-items-center size-11 shrink-0 rounded-full cursor-pointer transition-colors hover:bg-white/10
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-6"><path d={icons.close} /></svg>
      </button>
    </div>
    <div class="relative aspect-video bg-black">
      {#if video.embed}
        <iframe
          src={video.embed}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
          class="absolute inset-0 w-full h-full"
        ></iframe>
      {:else if video.file}
        <!-- The instruction video is a recorded talk with no captions file from
             the client yet; the real-life videos have no audio track. -->
        <video controls autoplay playsinline preload="metadata" poster={video.file.poster} aria-label={video.title} class="absolute inset-0 w-full h-full">
          {#if video.file.webm}<source src={video.file.webm} type="video/webm" />{/if}
          <source src={video.file.mp4} type="video/mp4" />
        </video>
      {/if}
    </div>
    <div class="px-5 py-2">
      <a
        href={video.href}
        target="_blank"
        rel="external noopener noreferrer"
        class="inline-flex items-center gap-2 min-h-11 text-sm font-bold text-aqua underline-offset-4 hover:underline rounded-sm
               focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {video.embed ? labels.youtube : videos.newTab}<span class="sr-only"> (opens in a new tab)</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4 shrink-0"><path d={icons.external} /></svg>
      </a>
    </div>
  {/if}
</dialog>
