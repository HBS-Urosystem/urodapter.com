<script lang="ts">
  import PageMeta from '$lib/components/shared/PageMeta.svelte';
  import { homeMeta, ref, webPage } from '$lib/content/seo';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import HomeHero from '$lib/components/home/HomeHero.svelte';
  import HomeWhyItMatters from '$lib/components/home/HomeWhyItMatters.svelte';
  import HowItWorks from '$lib/components/home/HowItWorks.svelte';
  import HomeJourney from '$lib/components/home/HomeJourney.svelte';

  // Home serves all three audiences, so — unlike /patients — the page node
  // carries no `audience`. The animation is declared as a VideoObject so the
  // 30-second explainer is discoverable.
  const nodes = [
    webPage('/', {
      name: homeMeta.name,
      description: homeMeta.summary,
      extra: { video: ref(homeMeta.video['@id']) },
    }),
    homeMeta.video,
  ];
</script>

<PageMeta title={homeMeta.title} description={homeMeta.description} {nodes} />

<!-- Canvas "Főoldal" board (2026-11-18), on white bands instead of the page
     gradient (design system §15): hero + credibility strip → "Why it matters"
     band (the audience problems and the idea) → How It Works → Choose Your
     Journey band, the three journey cards and the Support Center band. The
     0831 journey-step order is unchanged. Parked by this rebuild:
     UroDapterHero (with QuoteRotator and HeroAudienceCards) and ChooseJourney. -->
<div class="bg-white dark:bg-navy-950 text-(--ink)">
  <SiteHeader variant="page" />

  <main>
    <HomeHero />
    <HomeWhyItMatters />
    <HowItWorks />
    <HomeJourney />
  </main>
</div>
