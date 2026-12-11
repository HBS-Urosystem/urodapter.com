<script lang="ts">
  import PageMeta from '$lib/components/shared/PageMeta.svelte';
  import { absoluteUrl, supportMeta, webPage } from '$lib/content/seo';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import SupportHero from '$lib/components/support/SupportHero.svelte';
  import UsingSection from '$lib/components/support/UsingSection.svelte';
  import EvidenceSection from '$lib/components/support/EvidenceSection.svelte';
  import TestimonialsSection from '$lib/components/support/TestimonialsSection.svelte';
  import VideosSection from '$lib/components/support/VideosSection.svelte';
  import FaqSection from '$lib/components/support/FaqSection.svelte';
  import ContactSection from '$lib/components/support/ContactSection.svelte';
  import PartnersSection from '$lib/components/support/PartnersSection.svelte';
  import ExplicitGateDialog from '$lib/components/support/ExplicitGateDialog.svelte';
  import { ExplicitGate } from '$lib/components/support/explicit-gate.svelte';
  import VideoPlayerDialog from '$lib/components/support/VideoPlayerDialog.svelte';
  import { VideoPlayer } from '$lib/components/support/video-player.svelte';
  import { explicitGates, faq } from '$lib/content/support';

  // Two 18+ gates (decision 2026-12-12): the four real-life videos and the
  // 45-minute instruction video each ask separately, and accepting one does not
  // unlock the other. Each unlocks for this visit only; nothing is stored.
  const realVideosGate = new ExplicitGate();
  const instructionGate = new ExplicitGate();
  // One modal video player for every video on the page (2026-11-25).
  const videoPlayer = new VideoPlayer();

  // MedicalWebPage + FAQPage: the questions and short answers are
  // machine-readable. The gated videos get no VideoObject (it would show them
  // past the 18+ warning); their descriptions are in the warning dialogs.
  const nodes = [
    webPage('/support', { name: supportMeta.name, description: supportMeta.description }),
    {
      '@type': 'FAQPage',
      '@id': `${absoluteUrl('/support')}#faq`,
      mainEntity: faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.short },
      })),
    },
  ];
</script>

<PageMeta title={supportMeta.title} description={supportMeta.description} {nodes} />

<div class="bg-white dark:bg-navy-950 text-(--ink)">
  <SiteHeader variant="page" />
  <main>
    <SupportHero />
    <UsingSection gate={realVideosGate} {videoPlayer} />
    <EvidenceSection />
    <TestimonialsSection />
    <VideosSection gate={instructionGate} {videoPlayer} />
    <FaqSection />
    <ContactSection />
    <PartnersSection />
  </main>
  <ExplicitGateDialog gate={realVideosGate} copy={explicitGates.realVideos} />
  <ExplicitGateDialog gate={instructionGate} copy={explicitGates.instruction} />
  <VideoPlayerDialog player={videoPlayer} />
</div>
