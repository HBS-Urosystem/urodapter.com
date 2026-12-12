<script lang="ts">
  import PageMeta from '$lib/components/shared/PageMeta.svelte';
  import { absoluteUrl, supportMeta, webPage, youtubeVideo } from '$lib/content/seo';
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
  import { explicitGates, faq, videos } from '$lib/content/support';

  // Two 18+ gates (decision 2026-12-12): the four real-life videos and the
  // 45-minute instruction video each ask separately, and accepting one does not
  // unlock the other. Each unlocks for this visit only; nothing is stored.
  const realVideosGate = new ExplicitGate();
  const instructionGate = new ExplicitGate();
  // One modal video player for every video on the page (2026-11-25).
  const videoPlayer = new VideoPlayer();

  // The YouTube videos of the Videos section, each named and described with the
  // words the page shows for it. The 45-minute instruction video is not on
  // YouTube and is behind the 18+ warning, so it gets none.
  const youtube = [
    { href: videos.feature.href, name: videos.feature.title, description: videos.feature.heading },
    { href: videos.howTo.href, name: videos.howTo.heading, description: videos.howTo.heading },
    ...videos.webinar.parts.map((p) => ({
      href: p.href,
      name: `UroDapter webinar, part ${p.part}: ${p.title}`,
      description: p.body,
    })),
    ...videos.more
      .filter((v) => !v.explicit)
      .map((v) => ({ href: v.href, name: v.title, description: v.title })),
  ].map((v) => {
    const id = new URL(v.href).searchParams.get('v') ?? '';
    const facts = videos.youtubeFacts[id];
    if (!facts) throw new Error(`content/support.ts: no youtubeFacts for ${v.href}`);
    return youtubeVideo({ ...v, facts });
  });

  // MedicalWebPage + FAQPage + the YouTube videos: the questions, short
  // answers and videos are machine-readable. The gated videos get no
  // VideoObject (it would show them past the 18+ warning); their descriptions
  // are in the warning dialogs.
  const nodes = [
    webPage('/support', {
      name: supportMeta.name,
      description: supportMeta.description,
      extra: { video: youtube.map((v) => ({ '@id': v['@id'] })) },
    }),
    ...youtube,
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
