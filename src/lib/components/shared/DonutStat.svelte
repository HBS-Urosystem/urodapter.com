<script lang="ts">
  // A single-value completion ring (0831 clinician docx: "a large 74%
  // continuation ring"). The arc is decoration — the figure and its caption are
  // real text, so the value is available to assistive tech and to search.
  // Canvas (2026-11-21): a 148px ring in lagoon on a mist-55 track, the figure
  // light 40px inside, the caption at 17px beside it (under it when narrow).
  let {
    value,
    caption,
  }: { value: number; caption: string } = $props();

  const RADIUS = 52;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const arc = $derived((Math.min(Math.max(value, 0), 100) / 100) * CIRCUMFERENCE);
</script>

<figure class="flex flex-wrap items-center gap-x-8 gap-y-6">
  <div class="relative size-37 shrink-0">
    <svg viewBox="0 0 120 120" class="block size-full -rotate-90" aria-hidden="true">
      <circle cx="60" cy="60" r={RADIUS} fill="none" stroke-width="12" class="stroke-mist/55 dark:stroke-white/15" />
      <circle
        cx="60"
        cy="60"
        r={RADIUS}
        fill="none"
        stroke-width="12"
        stroke-dasharray="{arc} {CIRCUMFERENCE}"
        class="stroke-lagoon"
      />
    </svg>
    <span class="absolute inset-0 grid place-items-center text-[40px] font-light tabular-nums text-(--ink)">
      {value}%
    </span>
  </div>
  <figcaption class="flex-[1_1_11.25rem] text-[17px] leading-normal text-(--ink) text-pretty">
    {caption}
  </figcaption>
</figure>
