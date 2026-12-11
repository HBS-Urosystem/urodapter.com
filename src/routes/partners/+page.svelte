<script lang="ts">
  import PartnerPage from "$lib/components/partners/PartnerPage.svelte";
  import PageMeta from "$lib/components/shared/PageMeta.svelte";
  import { partnersMeta, webPage } from "$lib/content/seo";

  const nodes = [
    webPage("/partners", {
      name: partnersMeta.name,
      description: partnersMeta.description,
      audience: partnersMeta.audience,
    }),
  ];
</script>

<PageMeta title={partnersMeta.title} description={partnersMeta.description} {nodes} />

<!-- Canvas "Partner oldal" board (2026-11-18); AudienceStub is parked. -->
<PartnerPage />
