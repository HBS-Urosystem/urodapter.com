<script lang="ts">
  import { hero } from '$lib/content/patients';
  import photo from '$lib/assets/patients/patient-hero.jpg?enhanced';
  import product from '$lib/assets/product/urodapter-on-syringe.png?enhanced';
</script>

<!-- Patient hero (canvas "Páciens oldal" board, 2026-11-18): eyebrow, the
     product name, the docx headline as the light display line and the docx
     intro; on the right the sofa photo with the product shot over it and a
     patient quote card overlapping its lower-left edge. -->
<section aria-labelledby="p-hero" class="max-w-7xl mx-auto px-5 sm:px-8 hero-top pb-[clamp(3rem,6vw,5.5rem)] flex flex-wrap items-start gap-[clamp(2.5rem,5vw,4.5rem)]">
  <div class="flex-[1_1_27.5rem] min-w-0 flex flex-col items-start gap-6">
    <span class="eyebrow">{hero.eyebrow}</span>
    <h1 class="display-title text-(--brand-ink)!">{hero.title}</h1>
    <h2 id="p-hero" class="display-light -mt-2">{hero.headline}</h2>
    <p class="max-w-[35rem] text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-relaxed text-(--ink-soft) text-pretty">{hero.body}</p>
  </div>
  <div class="flex-[1_1_25rem] min-w-0 max-w-[37.5rem] mx-auto">
    <!-- overflow-hidden + the photo's radius: the blob is cut off at the photo's
         rounded edge (owner direction 2026-11-30). Only the photo, the blob, the
         product and the label are inside; the quote card is a sibling. -->
    <div class="relative overflow-hidden rounded-[28px]">
      <enhanced:img
        src={photo}
        alt={hero.photoAlt}
        sizes="(min-width: 1024px) 600px, 100vw"
        fetchpriority="high"
        class="block w-full aspect-[3/2] object-cover object-[80%_50%] rounded-[28px]"
      />
      <!-- The patient page's blob (the NextSteps / closing-band shape) behind the
           product, so the pale product does not melt into the sofa. It runs off
           the photo's top-left corner and is cut off there by the frame's
           overflow-hidden (owner direction 2026-11-30). Shape as on ReadMoreCard
           (240 × 200px): unrotated, 1.2 : 1 (owner direction 2026-12-01). Large,
           so only part of its arc shows (≈ 61% of the blob is inside the
           photo): 190% × 193.75% of this box, centred at 24.5% / 44.25% —
           halfway between the first size, 152% × 155% at 38% / 58%, and the
           228% × 232.5% at 11% / 30.5% tried after it (owner direction
           2026-12-01). Then nudged right and up by 5% / 5% of this box, to
           29.5% / 39.25%, and squashed 25% along its bottom-left → top-right
           diagonal: rotate(−45°) scaleX(0.75) rotate(45°) — the other diagonal
           is unchanged (owner direction 2026-12-01; it was 0.8, i.e. 20%,
           before). Every product pixel (as shown: flipped, −6°) is ≥ 10%
           inside it. Re-measure if the product
           image changes. Colour: --brand-ink, the "UroDapter®" title's colour in
           both schemes (#096b6e light, aqua #6fc6ca dark), opaque (owner
           direction 2026-12-01). No drop shadow. The box is as wide as the
           clinician hero's product: 124.8px, shrinking in proportion below a
           560px viewport, i.e. 24% of (100vw − 2.5rem) (owner direction
           2026-12-02); the blob is sized from this box, so it follows. -->
      <div class="absolute left-[3%] top-[3%] w-[min(7.8rem,calc((100vw-2.5rem)*0.24))]">
        <div aria-hidden="true" class="absolute left-[29.5%] top-[39.25%] w-[190%] h-[193.75%] -translate-1/2 [transform:rotate(-45deg)_scaleX(0.75)_rotate(45deg)] rounded-[52%_48%_44%_56%/56%_44%_56%_44%] bg-(--brand-ink)"></div>
        <enhanced:img
          src={product}
          alt={hero.productAlt}
          sizes="125px"
          class="relative w-full h-auto -scale-y-100 -rotate-6"
        />
      </div>
      <!-- Disclosure label, turned 90° (vertical-rl reads top to bottom) along the
           photo's right edge, bottom corner. Below sm the quote card covers the
           photo's whole bottom 4.5rem, so the label sits just above it there.
           Fixed colours in both schemes, because it sits on the photo. Background
           at the lowest opacity that keeps white 11px text at 4.5:1 on the lightest
           photo pixel behind it, 375–1600px: 43% needed (375/480px, the sweater),
           45% used. Re-measure if the photo, its crop or the label position changes. -->
      <p class="absolute right-2 bottom-[5rem] sm:right-4 sm:bottom-4 [writing-mode:vertical-rl] rounded-full bg-navy-950/45 px-2.5 py-1 text-[11px] font-semibold leading-none text-white">
        {hero.photoNote}
      </p>
    </div>
    <figure class="relative -mt-18 ml-4 max-w-[25rem] rounded-[26px] px-6 py-5.5 flex flex-col gap-2.5 bg-white shadow-[0_20px_44px_rgba(11,59,84,0.14)] dark:bg-navy-900 dark:ring-1 dark:ring-white/10 dark:shadow-none">
      <div aria-hidden="true" class="h-6 text-[54px] leading-[0.6] font-bold text-steel dark:text-powder">“</div>
      <blockquote class="text-lg leading-snug italic font-light text-(--ink)">{hero.quote.text}</blockquote>
      <figcaption class="text-sm font-semibold text-(--ink-soft)">{hero.quote.author}</figcaption>
    </figure>
  </div>
</section>
