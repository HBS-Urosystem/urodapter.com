<script lang="ts">
  import PageMeta from '$lib/components/shared/PageMeta.svelte';
  import { absoluteUrl, graphIds, ref, shareImage, shopMeta, shopOfferDetails, webPage } from '$lib/content/seo';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import ShopHero from '$lib/components/shop/ShopHero.svelte';
  import ShopInfo from '$lib/components/shop/ShopInfo.svelte';
  import { shop, shownPrice } from '$lib/content/shop';

  let { data } = $props();

  // EU visitors see (and get, in the structured data) the pack price with VAT.
  const price = $derived(shownPrice(shop.buy.pricePerPack, data.eu));
  const euroShort = (value: number) =>
    new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(value);

  // Product + Offer, so the pack price is machine-readable. The price is the
  // one this visitor sees: with 27% VAT for EU visitors, net for everyone else
  // (crawlers mostly come from outside the EU), and `valueAddedTaxIncluded`
  // says which of the two it is. Stock, shipping and returns: `shopOfferDetails`.
  const nodes = $derived([
    webPage('/shop', {
      type: 'ItemPage',
      name: shopMeta.name,
      description: shop.intro,
      extra: { mainEntity: ref(shopMeta.productId) },
    }),
    {
      '@type': 'Product',
      '@id': shopMeta.productId,
      name: shopMeta.productName,
      description: shop.intro,
      image: absoluteUrl(shareImage.path),
      brand: { '@type': 'Brand', name: 'UroDapter' },
      manufacturer: ref(graphIds.organization),
      isRelatedTo: ref(graphIds.device),
      offers: {
        '@type': 'Offer',
        url: absoluteUrl('/shop'),
        price,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: data.eu,
        },
        seller: ref(graphIds.organization),
        ...shopOfferDetails(data.eu),
      },
    },
  ]);
</script>

<PageMeta title={shopMeta.title} description={shopMeta.description(euroShort(price))} {nodes} />

<div class="bg-white dark:bg-navy-950 text-(--ink)">
  <SiteHeader variant="page" />
  <main>
    <ShopHero eu={data.eu} us={data.us} />
    <ShopInfo eu={data.eu} />
  </main>
</div>
