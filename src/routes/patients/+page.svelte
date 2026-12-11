<script lang="ts">
  import PageMeta from '$lib/components/shared/PageMeta.svelte';
  import { patientsMeta, webPage } from '$lib/content/seo';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import WaveBridge from '$lib/components/shared/WaveBridge.svelte';
  import PatientHero from '$lib/components/patients/PatientHero.svelte';
  import WhyChoose from '$lib/components/patients/WhyChoose.svelte';
  import PatientStories from '$lib/components/patients/PatientStories.svelte';
  import EvidenceOutcomes from '$lib/components/patients/EvidenceOutcomes.svelte';
  import NextSteps from '$lib/components/patients/NextSteps.svelte';
  import { bridgeStories, bridgeEvidence, bridgeNextSteps } from '$lib/content/patients';

  const nodes = [
    webPage('/patients', {
      name: patientsMeta.name,
      description: patientsMeta.summary,
      audience: patientsMeta.audience,
    }),
  ];
</script>

<PageMeta title={patientsMeta.title} description={patientsMeta.description} {nodes} />

<!-- Canvas "Páciens oldal" board (2026-11-18), on white and mist bands with
     blush wave bridges (design system §15): PatientHero → the benefits (mist)
     → wave → stories → wave → evidence → wave → next steps and the closing
     band. The 0831 order is unchanged: the page opens at journey Step 4. -->
<div class="accent-patient bg-white dark:bg-navy-950 text-(--ink)">
  <SiteHeader variant="page" />

  <main>
    <PatientHero />

    <!-- Section 1: why patients choose UroDapter -->
    <WhyChoose />

    <WaveBridge
      lead={bridgeStories.lead}
      emphasis={bridgeStories.emphasis}
      next="stories"
      above="fill-[color-mix(in_srgb,var(--color-mist)_35%,white)] dark:fill-[#062536]"
    />

    <!-- Section 2: patient experiences -->
    <PatientStories />

    <WaveBridge lead={bridgeEvidence.lead} emphasis={bridgeEvidence.emphasis} next="evidence" />

    <!-- Section 3: evidence and outcomes -->
    <EvidenceOutcomes />

    <WaveBridge lead={bridgeNextSteps.lead} emphasis={bridgeNextSteps.emphasis} next="next-steps" />

    <!-- Section 4: what happens next (includes the closing band) -->
    <NextSteps />
  </main>
</div>
