<script lang="ts">
  import PageMeta from '$lib/components/shared/PageMeta.svelte';
  import { cliniciansMeta, webPage } from '$lib/content/seo';
  import ClinicianHero from '$lib/components/clinicians/ClinicianHero.svelte';
  import DarkBridge from '$lib/components/shared/DarkBridge.svelte';
  import ClinicalValue from '$lib/components/clinicians/ClinicalValue.svelte';
  import ClinicalEvidence from '$lib/components/clinicians/ClinicalEvidence.svelte';
  import SocialProof from '$lib/components/clinicians/SocialProof.svelte';
  import Implementation from '$lib/components/clinicians/Implementation.svelte';
  import NextSteps from '$lib/components/clinicians/NextSteps.svelte';
  import SupportClosing from '$lib/components/clinicians/SupportClosing.svelte';
  import {
    bridgeEvidence,
    bridgeSocialProof,
    bridgeImplementation,
    bridgeNextSteps,
  } from '$lib/content/clinicians';

  const nodes = [
    webPage('/clinicians', {
      name: cliniciansMeta.name,
      description: cliniciansMeta.summary,
      audience: cliniciansMeta.audience,
    }),
  ];
</script>

<PageMeta title={cliniciansMeta.title} description={cliniciansMeta.description} {nodes} />

<!-- Canvas "Klinikus oldal" board (2026-11-18), the "cool" direction (design
     system §15): the header on the pine hero band, white / mist / graph-paper
     section bands, dark navy bridges and the pine closing band. The 0831 order
     is unchanged: Step 4 (clinical value) to Step 9 (Support Center). -->
<div class="accent-clinician bg-white dark:bg-navy-950 text-(--ink)">
  <ClinicianHero />

  <main>
    <!-- Section 1: clinical value for you and your patients -->
    <ClinicalValue />

    <DarkBridge lead={bridgeEvidence.lead} emphasis={bridgeEvidence.emphasis} next="c-evidence" />

    <!-- Section 2: what the clinical evidence shows -->
    <ClinicalEvidence />

    <DarkBridge lead={bridgeSocialProof.lead} emphasis={bridgeSocialProof.emphasis} next="c-social" />

    <!-- Section 3: social proof -->
    <SocialProof />

    <DarkBridge emphasis={bridgeImplementation.emphasis} next="c-impl" />

    <!-- Section 4: implementation -->
    <Implementation />

    <DarkBridge emphasis={bridgeNextSteps.emphasis} next="c-next" />

    <!-- Section 5: next steps, then Section 6 as the closing band -->
    <NextSteps />
    <SupportClosing />
  </main>
</div>
