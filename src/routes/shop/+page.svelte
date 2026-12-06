<script lang="ts">
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import ShopHero from '$lib/components/shop/ShopHero.svelte';
  import ShopInfo from '$lib/components/shop/ShopInfo.svelte';
  import { shop, shownPrice } from '$lib/content/shop';

  let { data } = $props();

  // EU visitors see (and get, in the structured data) the pack price with VAT.
  const price = $derived(shownPrice(shop.buy.pricePerPack, data.eu));
  const euroShort = (value: number) =>
    new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(value);

  // Product + Offer, so the pack price is machine-readable. Locally built,
  // static JSON-LD (the same pattern as the journey pages).
  const jsonLd = $derived(
    '<script type="application/ld+json">' +
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'UroDapter® · pack of 10',
      description: shop.intro,
      brand: { '@type': 'Brand', name: 'UroDapter' },
      manufacturer: { '@type': 'Organization', name: 'UroSystem Zrt.', url: 'https://www.urosystem.com' },
      offers: {
        '@type': 'Offer',
        price,
        priceCurrency: 'EUR',
        seller: { '@type': 'Organization', name: 'UroSystem Zrt.' },
      },
    }) +
    '<' +
    '/script>'
  );
</script>

<svelte:head>
  <title>Webshop — Buy UroDapter® | UroDapter®</title>
  <meta
    name="description"
    content="Buy UroDapter® directly from UroSystem: packs of 10 sterile, single-use syringe adapters, {euroShort(price)} per pack, sent by registered priority mail. Shipping, delivery times and your right of withdrawal."
  />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static, locally built JSON-LD -->
  {@html jsonLd}
</svelte:head>

<div class="bg-white dark:bg-navy-950 text-(--ink)">
  <SiteHeader variant="page" />
  <main>
    <ShopHero eu={data.eu} us={data.us} />
    <ShopInfo eu={data.eu} />
  </main>
</div>
