# Terv a mesterséges intelligencián alapuló kereséshez — GEO, AEO, LLMO, AIO

> Készült: 2026-12-11. Állapot: **terv, még semmi sincs megépítve.** A 0. fázishoz a
> tulajdonos és az ügyfél döntései kellenek, mielőtt az 1. fázis elindul.

## 1. Mit jelent a négy fogalom, és miért egy terv szól mindegyikről

A négy elnevezés egymással átfedő munkát takar. A szakmai szóhasználat nem egységes; ez a
dokumentum így használja őket:

| Fogalom | Jelentése itt | Mit kér a weboldaltól |
|---|---|---|
| **GEO** — Generative Engine Optimization (generatív keresőkre optimalizálás) | Forrásként szerepelni azokban a válaszokban, amelyeket egy keresőmotor *maga fogalmaz meg* (Google AI Overviews és AI Mode, Bing Copilot, Perplexity, ChatGPT keresés). | Olyan oldalak, amelyeket a robotok elérnek, megbízhatónak tartanak, és amelyekben rövid, linkkel idézhető szövegrészek vannak. |
| **AEO** — Answer Engine Optimization (válaszmotorokra optimalizálás) | Egy kérdésre adott közvetlen válasz lenni (kiemelt találat, hangalapú asszisztensek, „Kapcsolódó kérdések”, MI-válaszok). | Kérdés formájú címsorok, alattuk az első egy-két mondatban önállóan is érthető válasz. |
| **LLMO** — Large Language Model Optimization (nagy nyelvi modellekre optimalizálás) | Hogy egy csevegőrobot **helyesen** írja le a terméket abból, amit a tanítása során megtanult, vagy amit élőben kikeres. | Egységes tények a termékről, a gyártóról és a termék más neveiről — ezen az oldalon *és* külső forrásokban is. |
| **AIO** — Artificial Intelligence Optimization (MI-optimalizálás) | Gyűjtőfogalom az összes fentire. | — |

Mind a négy három eredményre vezethető vissza; ezek a terv céljai:

1. **Megtalálható** — az MI-rendszerek minden oldalt elérnek és el tudnak olvasni (robotok hozzáférése, szerveroldalon előállított HTML, oldaltérkép).
2. **Érthető** — meg tudják állapítani, mi a UroDapter, ki gyártja, mire való és mire *nem* (strukturált adatok, egyetlen egységes ténykészlet, a termék más nevei).
3. **Helyesen idézik és hivatkoznak rá** — amikor ezen a területen kérdésre válaszolnak, az oldal megfogalmazását ismétlik anélkül, hogy az állításokat felerősítenék, és a urodapter.com-ra hivatkoznak.

A 3. eredmény itt különösen súlyos: a UroDapter szabályozott orvostechnikai eszköz. Ha egy
MI-válasz azt írja, hogy „FDA által jóváhagyott”, „fájdalommentes” vagy „gyerekeknek is
alkalmas”, az szabályozási és betegbiztonsági probléma, akkor is, ha az oldal ezt soha nem
állította. **Az említések pontossága fontosabb, mint az említések száma.**

## 2. Háttér (a feltételezéseket jelölöm)

**Ki kérdez az MI-től erről, és mit.** *Feltételezés, nem kutatás eredménye — az ügyfél
ügyfélszolgálati postafiókja és a kapcsolatfelvételi űrlap kérdései alapján ellenőrizendő:*

- **Betegek**, akik intersticiális cisztitiszben / hólyagfájdalom-szindrómában (IC/BPS) vagy
  visszatérő húgyúti fertőzésben szenvednek, ismételt hólyaginstillációt kapnak, és fájdalmasnak
  találják a katéterezést. Jellemző kérdések (angolul): „bladder instillation without a
  catheter”, „how to make bladder instillations less painful”, „alternative to catheter for
  intravesical treatment”, „is UroDapter safe”, „can I do bladder instillation at home”. Gyakran
  megterhelő helyzetben kérdeznek, és a válasz alapján cselekedhetnek.
- **Klinikusok** (urológusok, uroginekológusok, inkontinencia- és urológiai szakápolók).
  Kérdések: „catheter-free intravesical instillation device”, „UroDapter evidence”, „UroDapter vs
  catheter leakage”, „Luer adapter bladder instillation”, „is iAluadapter the same as UroDapter”.
- **Forgalmazók.** Kérdések: „UroDapter distributor”, „who makes UroDapter”, „UroSystem Zrt”.

**A termékről szóló tények, amelyeket egy válasznak pontosan kell visszaadnia** (mind szerepel
már az oldalon, a `src/lib/content/` fájlokban): steril, egyszer használatos fecskendőadapter;
Luer lock és Luer slip csatlakozású fecskendőkkel használható; szakemberek használatára, illetve
szakember által betanított személyek használatára; a beteg legalább 15 éves; vizelet
leengedésére nem alkalmas; férfi és női betegeknél is; CE-jelöléssel rendelkezik, **az FDA
nyilvántartásában szerepel** („FDA listed” — nem „approved”, nem „registered”, lásd
`home.ts:150`), ISO 13485 szerint tanúsított minőségirányítási rendszer; több mint 1 000 000
beavatkozás; gyártója a magyarországi UroSystem Zrt.; **iAluadapter®** és **MID-ii** néven is
forgalmazzák (`support.ts:655`).

**Kemény korlátok.**

- Az állításokat soha nem erősítjük fel (CLAUDE.md). Ez minden „az MI-nek” írt mondatra is vonatkozik.
- Az EU MDR 7. cikke (az állítások nem lehetnek félrevezetők a rendeltetésre vagy a
  teljesítményre nézve) és az FDA eszközreklámra vonatkozó szabályai az oldal szövegére is
  vonatkoznak, azokra a szövegekre is, amelyek főleg gépeknek szólnak.
- A szövegek a `src/lib/content/*.ts` fájlokban vannak; a megfogalmazás forrása az ügyfél
  docx-e. Új, válasz formájú szöveg csak az ügyfél jóváhagyásával kerülhet ki.
- A látogatottságmérés a sütik nélküli Simple Analytics (`legal.ts:464`). Ehhez a munkához nem
  vezetünk be látogatónkénti követést.
- A tárhely Netlify, a SvelteKit szerveroldalon állítja elő az oldalakat. Ez jó az MI-robotoknak:
  a harmonikapanelek (a `shared/AutoAccordion.svelte` minden panelt megjelenít) és a GYIK
  (`<details>` a `support/FaqSection.svelte`-ben) JavaScript nélkül is benne vannak a HTML-ben.

**Etikai álláspont (alapértelmezés: a felhasználó legteljesebb védelme).** Nincs csak
robotoknak mutatott szöveg, nincs rejtett szöveg, nincsenek MI-asszisztenseknek címzett
utasítások, nincsenek kitalált értékelések vagy fórumokra telepített bejegyzések, nincsenek
tömegesen generált oldalak. Ezek mindegyike vagy az olvasó megtévesztése (az anti-pattern
katalógusban: *Disguised Ads* — álcázott hirdetés, *Fake Social Proof* — hamis társadalmi
bizonyíték), vagy a keresőmotorok spamszabályainak megsértése, és orvostechnikai eszköz
esetében mindegyik szabályozási kockázatot is jelent.

## 3. Jelenlegi állapot (felmérve 2026-12-11-én)

**Ami már megvan**

- Egyedi `<title>` és meta description minden útvonal-oldalon (betegek, klinikusok), a webshopban és a Support Centerben.
- JSON-LD: `MedicalWebPage` + `MedicalDevice` a `/`, `/patients` és `/clinicians` oldalon;
  `VideoObject` a `/` oldalon; `Product` + `Offer` a `/shop` oldalon; `FAQPage` a rövid
  válaszokkal a `/support` oldalon.
- Szerveroldalon előállított HTML, `lang="en"`, értelmes címsorszerkezet.
- A `robots.txt` minden robotot enged.
- A klinikai publikációk PDF-ként a `static/docs/` mappában.

**Ami hiányzik vagy gyenge**

| # | Hiány | Miért számít az MI-alapú keresésnél |
|---|---|---|
| G1 | Nincs `sitemap.xml`, és a `robots.txt` sem hivatkozik ilyenre. | A robotok (köztük a Bing, amelynek indexéből a ChatGPT keresés és a Copilot is dolgozik) lassabban és hiányosabban találják meg az oldalakat. |
| G2 | Nincs `<link rel="canonical">`, nincsenek Open Graph / Twitter címkék. | Az ismétlődő URL-ek (`?` paraméterek, a `/contact` átirányítás) megosztják a jeleket; a csevegőalkalmazások linkelőnézetében nem látszik cím és kép. |
| G3 | Nincs `Organization` vagy `WebSite` entitás; a `MedicalDevice` minden oldalon külön, háromféle leírással szerepel, `@id`, `url`, `manufacturer` és `alternateName` nélkül. | A rendszerek nem tudják az oldalakat egyetlen entitássá összekapcsolni: „UroDapter, gyártója a UroSystem Zrt., más néven iAluadapter / MID-ii”. Ez az LLMO lényege. |
| G4 | A `VideoObject` `thumbnailUrl` és `contentUrl` mezője relatív útvonal, az `uploadDate` hiányzik. | A Google abszolút URL-t és feltöltési dátumot vár; enélkül a videó nem jelenhet meg a videós találatok között. |
| G5 | A `/partners` és a jogi oldalak nem tartalmaznak strukturált adatot; egyik oldal sem jelzi, mikor ellenőrizték utoljára. | Az aktualitás és a felelős személy olyan jel, amely alapján az MI-rendszerek egészségügyi témában forrást választanak. |
| G6 | A klinikai bizonyítékok csak PDF-ként és rövid kártyákként léteznek. | A keresők sokkal szívesebben idéznek HTML-szövegrészt, mint PDF-et; nincs tanulmányonként egy idézhető, egybekezdéses összefoglaló a DOI-val. |
| G7 | A `/support` oldalon kívül kevés a kérdés formájú szövegrész. A GYIK a vásárlás *utáni* klinikusi kérdésekre válaszol, nem azokra, amelyeket az emberek *azelőtt* tesznek fel, hogy tudnának a termékről („bladder instillation without a catheter?”). | Az AEO azon múlik, hogy a szöveg megfelel-e a ténylegesen begépelt kérdésnek. |
| G8 | A biztonsági korlátok (15 év feletti életkor, vizelet leengedésére nem alkalmas, szakember vagy betanított felhasználó) csak a GYIK-válaszok részletes szövegében szerepelnek. | Ezeket a tényeket kell egy MI-válasznak a leginkább megismételnie, és ezek maradnak ki a legvalószínűbben. |
| G9 | A `/shop` ára a látogató országától függ (az EU-ban 27% áfával); a robotok többnyire amerikai adatközpontokból jönnek. | Az MI-válaszok olyan árat idézhetnek, amely EU-s olvasónak nem érvényes. Az `Offer`-nek meg kell mondania, melyik árról van szó. |
| G10 | Nincs kifejezett szabály az MI-robotokra; a Netlify tűzfal- és robotbeállításait nem ellenőriztük. | Az alapértelmezett engedélyezés rendben van, de ez meg nem hozott döntés (lásd D1), és egy CDN-szabály csendben blokkolhatja is őket. |
| G11 | Az MI-láthatóságot semmi nem méri. | Nem lehet tudni, működik-e bármi ebből, és azt sem, hogy az MI-válaszok tévesen írják-e le a terméket. |

## 4. 0. fázis — az építés előtt szükséges döntések

| # | Döntés | Javaslat | Ki dönt |
|---|---|---|---|
| D1 | **MI-robotokra vonatkozó szabály.** A kereső- és válaszrobotok (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Bingbot, Googlebot) azért töltik le az oldalakat, hogy hivatkozzanak rájuk. A tanító robotok (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot) a jövőbeli modellekhez gyűjtenek szöveget. | Mindkettő engedélyezése. A keresőrobotok kitiltása kiveszi az oldalt az MI-válaszokból; a tanító robotok kitiltása azt jelenti, hogy a jövőbeli modellek csak harmadik féltől tanulnak a UroDapterről — így terjednek a téves állítások. Az oldalon nincs bizalmas tartalom. **Elfogadva 2026-12-12** (ügyfélfeladat #28): mindkettő engedélyezve, a `static/robots.txt` név szerint felsorolja őket. | Ügyfél |
| D2 | **Célkérdések listája** (§8, kb. 30 kérdés). | A §2-ből kiindulva, az ügyfélszolgálati postafiók és az űrlapok tárgysorai alapján pontosítva. | Tulajdonos + ügyfél |
| D3 | **Egységes ténylap**: minden §2-beli tényhez egy jóváhagyott megfogalmazás, a szabályozási státuszt leíró mondattal és a termék más neveivel együtt. | Egyszer megírni a `src/lib/content/site.ts`-ben, és innen használni a JSON-LD-ben és a szövegekben. | **Részben elfogadva 2026-12-12** (ügyfélfeladat #29): az eszközleírás a főoldal mondata („A sterile, single-use syringe adapter that allows medication to be delivered into the bladder without inserting a catheter.”), a szabályozási státusz a lábléc szövege („CE marked · FDA listed. The quality management system behind the production complies with ISO 13485. UroSystem is an ISO 13485-certified company, too.”, `siteFooter.regulatory`; az ISO 13485-ös mondatok a tulajdonos 2026-12-15-i megfogalmazása, a főoldal `heroRegulatory` sorában is). A többi §2-beli tény egységes megfogalmazása a 2. fázisban. |
| D4 | **Orvosszakmai lektor** megnevezése a beteg-, klinikusi és bizonyítéktartalmakon (név, szerep, ellenőrzés dátuma). | Egészségügyi témánál erősen ajánlott; meg kell kérdezni az ügyfelet, ki vállalhatja. | **Eldöntve 2026-12-15** (ügyfélfeladat #30): Béla Köves MD, PhD, urológus, Chief Medical Officer. Az összes oldalt átnézte 2026-12-15-én: minden oldal `reviewedBy` és `lastReviewed` mezőt kap, és a lábléc minden oldalon kiírja ugyanezt. Új dátum csak a teljes oldal újabb átnézése után kerülhet be. |
| D5 | A **weboldalon kívüli munka** (3. fázis) nem része a weboldal építésének. | Az ügyfél vagy a marketingcsapata viszi; ez a terv felsorolja a teendőket. | Ügyfél |

## 5. 1. fázis — műszaki alapok (kód az oldalon, kb. 1–2 nap)

Cél: az 1. és 2. eredmény. Új, látható szöveg csak ott kerül ki, ahol jelölve van, így kevés ügyféljóváhagyás kell.

> **Állapot (2026-12-12): megépítve, ami döntés nélkül megépíthető.** A kód:
> `src/lib/content/seo.ts` (kanonikus domain, oldalankénti cím- és leírásszövegek, az
> entitásgráf), `src/lib/components/shared/PageMeta.svelte` (minden oldal fejléce),
> `src/routes/sitemap.xml/+server.ts`, `static/robots.txt`, `static/og-image.jpg`.
>
> | Pont | Állapot |
> |---|---|
> | 1. Oldaltérkép | Kész. Kanonikus domain: `https://www.urodapter.com` (2026-12-21 óta; az új oldal indulása után az `urodapter.com` 301-gyel erre irányít át, előtte fordítva volt). `lastmod` **nincs**: a build dátuma nem a tartalom változásának dátuma, és a hamis dátum rosszabb, mint a semmilyen. Új nyilvános oldalnál a `sitemap.xml/+server.ts` listáját bővíteni kell. |
> | 2. Közös fejléc-komponens | Kész, minden oldalon (a jogi oldalakon is). Megosztási kép: a termékfotó a márka sötétkékjén, szöveg nélkül, 1200×630. Az „Introducing the UroDapter” kép **nem** került be, mert a rajta lévő szöveg („completely replaces the catheter”) erősebb állítás, mint amit az oldal tesz. |
> | 3. Entitásgráf | Kész: `Organization` (UroSystem Zrt., cím a Privacy Policyból), `WebSite`, `Product` + `MedicalDevice` (`alternateName`: iAluadapter, MID-ii), állandó `@id`-kkel; minden oldal erre hivatkozik. `sameAs` és logó kész (2026-12-12, ügyfélfeladat #31): a UroSystem YouTube-csatornája és LinkedIn-oldala, valamint a urosystem.com logója — pontosan azok, amelyeket a urosystem.com a saját strukturált adatában megad (`urosystem.kit1`, `src/routes/+layout.svelte`). A Facebook-, Instagram- és Twitter-link ott ki van kommentezve, ezért nem került be. Az eszközleírás jóváhagyva (D3, ügyfélfeladat #29): a főoldal meglévő mondata. A szabályozási státusz a lábléc szövegével, `additionalProperty` „Regulatory status” mezőként szerepel. Orvosszakmai lektor (D4, ügyfélfeladat #30): Köves Béla az összes oldalt átnézte 2026-12-15-én; minden oldal `reviewedBy` (`Person` csomópont, `#medical-reviewer`) és `lastReviewed` mezőt kap, és a láblécben minden oldalon látható ugyanez: „Medically reviewed by Béla Köves MD, PhD, urologist, Chief Medical Officer · Last reviewed 15 December 2026” (`siteFooter.medicalReview`). |
> | 4. `VideoObject` | A főoldali animációnál kész: abszolút URL-ek, `uploadDate` 2023-03-09 (a kliens fájlnevéből). A Support Center 10 YouTube-videójánál is kész (2026-12-12, ügyfélfeladat #35): `uploadDate` és pontos hossz a YouTube-ról (`videos.youtubeFacts`, `content/support.ts`), név és leírás az oldal saját szövegéből (`youtubeVideo`, `content/seo.ts`). A YouTube-leírásokat **nem** használjuk: a UroSystem-csatornán több is erősebb állítást tesz, mint az oldal („completely replaces the catheter”, „painless and complication-free”, „eliminate catheter complications”); ezeket a csatornán érdemes javítani (3. fázis). A 18+ kapu mögötti videók szándékosan nem kapnak. |
> | 5. `/shop` ajánlat | Kész (2026-12-12, ügyfélfeladat #33). Az ár az, amit a látogató lát, `valueAddedTaxIncluded` jelzi, hogy áfás-e; `url`, eladó (`seller`). `availability`: mindig készleten (`InStock`, az ügyfél szerint). `shippingDetails` a `/shop` adataiból: 1 csomag €10 minden országba, az EU-tagállamokba EU-s látogatónak áfával €12,70. Szállítási idő: európai országok 12 nap, USA 10 nap, a shop által név szerint felsorolt 10 ország 19 nap, a többi ország 15 nap. Az országlista a Shopify-admin szállítási piacaiból jön (2026-12-14): az európai piac 59 országa és a világ többi részére szóló piac 176 országa, a strukturált adatban ISO 3166-1 kódokkal (233 ország, az USA-val együtt; Ascension és Tristan da Cunha a SH kód alatt, Koszovónak nincs ISO kódja). Oroszországba a bolt nem szállít, ezért nem szerepel. `hasMerchantReturnPolicy` a Terms of Service „Returns and Right of Withdrawal” részéből: 30 nap, postán, a visszaküldés ingyenes (az eladó küld címkét), teljes visszatérítés, csak bontatlan csomag. Kód: `shopOfferDetails` a `content/seo.ts`-ben. |
> | 6. `/partners` | Kész (`MedicalWebPage`, forgalmazói célközönség). |
> | 7. robots.txt | Kész. `Sitemap:` sor; a D1 szerint (elfogadva 2026-12-12) az MI-kereső- és a tanító robotok név szerint, `Allow: /` szabállyal; minden más robot mindent olvashat. |
> | 8. Netlify / Cloudflare | **Nincs kész, nem kódfeladat.** A domain előtt Cloudflare áll (a válaszfejlécek szerint), és a Cloudflare-nek van MI-robotokat blokkoló beállítása (AI Crawl Control / Block AI bots, Bot Fight Mode). Ezt a Cloudflare- és a Netlify-felületen kell megnézni. A urodapter.com 2026-12-12-én még a régi oldalt szolgálja ki. |
> | 9. `llms.txt` | A 2. fázis bizonyítékoldalai után. |
> | 10. Ellenőrzés | A Schema.org validátor 0 hibát és 0 figyelmeztetést ad; minden oldalon pontosan egy cím, egy kanonikus link és egy JSON-LD van, kliensoldali navigáció után is. A Google Rich Results Testet élesítés után kell lefuttatni, mert az a localhostot nem éri el. |

1. **Oldaltérkép.** `src/routes/sitemap.xml/+server.ts`, előre legenerálva, minden nyilvános
   útvonallal és `lastmod` dátummal. A `static/robots.txt`-be bekerül a
   `Sitemap: https://www.urodapter.com/sitemap.xml` sor. Előbb el kell dönteni a kanonikus
   domaint (`www.` előtaggal vagy nélküle).
2. **Közös fejléc-komponens.** Egyetlen közös komponens (pl.
   `src/lib/components/shared/PageMeta.svelte`), amely kiírja a címet, a leírást, a kanonikus
   URL-t, az Open Graph és Twitter címkéket és az oldal JSON-LD-jét, és kiváltja a hat kézzel
   írt `<svelte:head>` blokkot. Az oldalankénti értékek a tartalomfájlokban maradnak.
   Alapértelmezett megosztási kép: `static/Introducing the UroDapter®.webp` (ellenőrizni kell,
   hogy 1200×630-as-e, vagy készíteni kell egyet).
3. **Egyetlen entitásgráf.** A `src/lib/content/site.ts`-ben definiálva, állandó `@id`-kkel, és
   minden oldalról erre hivatkozva:
   - `Organization` — UroSystem Zrt., `url`, logó, cím, `sameAs` (urosystem.com, YouTube,
     LinkedIn és az ügyfél által megerősített további hivatalos profilok).
   - `WebSite` — urodapter.com, `publisher` → a szervezet.
   - `MedicalDevice` / `Product` — UroDapter, egyetlen jóváhagyott `description` (D3),
     `alternateName` ["iAluadapter", "MID-ii"], `manufacturer` → a szervezet, `brand`, `url`, `image`.
   - Minden `MedicalWebPage` megtartja a saját `audience` mezőjét, az `about` az eszköz
     `@id`-jére mutat; bekerül a `lastReviewed` (és a D4 eldőlte után a `reviewedBy`).
4. **A `VideoObject` javítása**: abszolút URL-ek, `uploadDate`, `embedUrl`, ahol van YouTube-os
   példány. `VideoObject` a Support Center videóihoz is.
5. **A `/shop` ajánlata**: jelezze, melyik árat tartalmazza a jelölés (`priceSpecification` a
   `valueAddedTaxIncluded` és `eligibleRegion` mezőkkel), valamint `availability`,
   `shippingDetails` és `hasMerchantReturnPolicy` a `content/shop.ts` és a `content/legal.ts` alapján.
6. **`/partners`**: `MedicalWebPage` a forgalmazói célközönséggel.
7. **robots.txt**: az MI-robotok név szerinti felsorolása a D1 szerint, hogy a szabály kifejezett legyen.
8. **Netlify**: az oldal tűzfal- és robotvédelmi beállításainak, valamint a felhasználói
   ügynököket (user agent) blokkoló edge-szabályoknak az ellenőrzése; a szervernaplóban a D1
   robotjainak keresése az elmúlt 30 napra.
9. **`llms.txt`** (alacsony prioritás, kevés munka): Markdown-index a `/llms.txt` címen, amely a
   fő oldalakra és a bizonyíték-összefoglalókra mutat. *A haszna bizonytalan* — egyik nagy
   válaszmotor sem jelentette be, hogy használja; olcsó és ártalmatlan, ezért utoljára kerül sorra.
10. **Ellenőrzés**: a Google Rich Results Test és a Schema.org validátor minden útvonalon; ezek
    a JSON-LD-t tartalmazó oldalaknál bekerülnek a „kész” feltételei közé.

## 6. 2. fázis — idézhető tartalom (ügyféljóváhagyás kell)

Cél: a 3. eredmény. Minden új szöveg a `src/lib/content/*.ts` fájlokba kerül, követi a
docx-elsőbbség szabályát, megtart minden „may”, „designed to”, „many patients” fordulatot, és
az ügyfél (valamint a D4 szerinti lektor) jóváhagyja.

1. **Meghatározó bekezdés.** Egyetlen 40–60 szavas bekezdés, amely önmagában teljesen
   megválaszolja, mi a UroDapter (mi ez, kinek, hogyan működik, ki gyártja, mi a szabályozási
   státusza). Láthatóan a `/` oldal tetejéhez közel, és szó szerint ugyanez az eszköz
   `description` mezője. Az ismétlődő megfogalmazás itt szándékos: a modellek ezt tanulják meg.
2. **Biztonsági és rendeltetési blokk**, látható helyen a `/patients` és a `/support` oldalon, nem
   csak a GYIK-ban: ki használhatja, legalacsonyabb életkor, mire nem való, „beszéljen az
   orvosával”. Ezt a szövegrészt kell egy MI-válasznak magával vinnie.
3. **Szabályozási státusz egy mondatban**, egyszer és egyértelműen kimondva („listed with the
   FDA” — úgy, hogy ne lehessen „approved”-ra átfogalmazni), a CE- és ISO 13485-tényekkel együtt.
   Helye: `/clinicians`, `/partners` és a lábléc.
4. **Bizonyítékoldalak.** A `static/docs/` minden publikációjához HTML-összefoglaló
   (hivatkozás, DOI vagy folyóiratlink, a vizsgálat típusa, a betegek száma, a fő eredmény a
   szerzők saját, óvatos megfogalmazásában), `ScholarlyArticle` jelöléssel és a PDF linkjével.
   Vagy tanulmányonként egy szakasz a `/support` oldalon, vagy `/evidence/<slug>` oldalak — a
   Support Center információs szerkezetével együtt kell eldönteni.
5. **Vásárlás előtti kérdések.** A GYIK bővítése (vagy egy rövid „Questions about
   catheter-free instillation” szakasz a `/patients` és a `/clinicians` oldalon) a D2 azon
   kérdéseivel, amelyeket az emberek *azelőtt* tesznek fel, hogy ismernék a terméket. Minden
   válasz: az első mondatban a közvetlen válasz, utána a részletek. Csak olyan kérdések,
   amelyekre a használati útmutató és a publikációk választ adnak; a bizonyítékokkal nem
   alátámasztott összehasonlító állítás nem kerülhet ki.
6. **A termék más neveinek magyarázata** látható szövegben (a GYIK-ban már megvan; a
   `/partners` oldalra is), hogy az „iAluadapter” és „MID-ii” keresések ehhez az oldalhoz vezessenek.
7. **Videók szöveges változata.** A modellek nem tudják megnézni a videót, ezért mindegyikhez
   szöveg kell; ma egyikhez sincs. A három videócsoport más-más megoldást kap:
   - **A 30 másodperces animáció a főoldalon** (`home/HowItWorks.svelte`). Előbb ellenőrizni
     kell, van-e benne beszéd. Ha nincs, átirat helyett rövid, lépésenkénti leírás arról, amit az
     animáció mutat: a videó alatt egy alapból becsukott, „What the animation shows” feliratú
     `<details>` elem (ugyanaz a minta, mint a GYIK-ban, így a szöveg JavaScript nélkül is a
     HTML-ben van), és ugyanez a `VideoObject` `transcript` mezőjében. Ha a mellette lévő
     magyarázó szöveg már elmondja ugyanezt, elég a JSON-LD-be beírni, látható elem nem kell.
   - **A kapu mögötti videók: a négy rövid betegvideó és Dr. Lovász 45 perces oktatóvideója**
     (döntés 2026-12-12; **megépítve 2026-12-12**: két külön figyelmeztető ablak, külön
     elfogadással; a két leírást az ügyfél változtatás nélkül jóváhagyta 2026-12-15-én,
     ügyfélfeladat #36; szövegük a `content/support.ts` `explicitGates` objektumában). A négy rövid videó (`static/videos/real-life/`, három női és egy
     férfi beteg) a `/support#use` szakasz „Real-life Instillation Videos” kártyájáról nyílik; a
     45 perces oktatóvideó (külső tárhelyen, `holyagfajdalom.hu`) a Support Center „More
     videos” listájában van. Mindkettő előtt a 18+ figyelmeztető ablak („Explicit content
     warning”, `support/ExplicitGateDialog.svelte`) jelenik meg. A szöveges változat **ebbe a
     figyelmeztető ablakba** kerül:
     - A két videócsoport **külön figyelmeztetést** kap: a négy rövid videóé egy rövid,
       klinikai hangvételű, nem naturalisztikus bekezdést arról, mit mutat a négy videó; a
       45 perces videóé egy 2–3 mondatos összefoglalót (ki tartja, mit mutat be, milyen
       részletességgel). Ha beszéd van az oktatóvideóban és az ügyfél rendelkezik a
       szöveggel, a használati útmutatóval egyező részek átirata is szóba jöhet, de a
       figyelmeztető ablakba csak az összefoglaló fér; a hosszabb szöveg a 3. fázisban
       mérlegelendő.
     - A sorrend az ablakon belül: előbb a figyelmeztetés (cím, 18+), utána a leírás, végül a
       két gomb. A figyelmeztetés nem szorulhat a leírás mögé.
     - Miért itt is olvassák a robotok: az ablak natív `<dialog>` elem, amely zárt állapotban is
       benne van a szerver által küldött HTML-ben (nincs `{#if}` körülötte), ezért a szövege
       JavaScript és kattintás nélkül is olvasható. A videólista ezzel szemben csak elfogadás
       után jelenik meg (`{#if gate.unlocked}` a `support/UsingSection.svelte`-ben), így oda
       nem kerülhet a szöveg. A Google a rejtett elemek szövegét kisebb súllyal veheti
       figyelembe; ez elfogadható ár a figyelmeztetés megtartásáért.
     - Kódváltozás: a mostani egyetlen `explicitGate` tartalomobjektum (`content/support.ts`)
       kettéválik (a rövid videók és az oktatóvideó saját címmel, szöveggel és
       gombfelirattal), és a `/support` oldal két ablakot jelenít meg, mindegyik a saját
       szövegével. Ma egy elfogadás mindkét videócsoportot feloldja
       (`routes/support/+page.svelte`, „One gate for the page”). **Döntés (2026-12-12):** ez
       megszűnik, mindegyik figyelmeztetés külön kérdez, mert a két ablak más tartalomhoz kér
       beleegyezést. Az egyik elfogadása csak a saját videócsoportját oldja fel; a másik
       videócsoport megnyitásakor a saját figyelmeztetése jelenik meg. A feloldás továbbra is
       csak az adott látogatásra szól, semmi nem tárolódik. A kódban ehhez két külön
       `ExplicitGate` példány kell (`support/explicit-gate.svelte.ts`), és a
       `routes/support/+page.svelte` „One gate for the page” megjegyzése is módosul.
     - Ezekhez a videókhoz **nem** kerül `VideoObject` jelölés, mert akkor a keresők a
       figyelmeztetés megkerülésével, előnézeti képpel mutathatnák a videót.
   - **A hosszú YouTube-interjúk, a podcast és a webinárium a Support Centerben**
     (`content/support.ts`, videók listája). Teljes átirat **nem** kerül a urodapter.com-ra: túl
     hosszú, és az oldalon a gyártó saját szövegévé válna, így a szakértők szóbeli, esetleg az
     oldal szövegénél erősebb állításai a gyártó állításai lennének (EU MDR 7. cikk). Helyette
     videónként egy rövid, jóváhagyott összefoglaló (2–3 mondat: ki beszél, miről, milyen
     alkalomból) a videó kártyáján, a cím alatt (`support/VideosSection.svelte`), és a
     `VideoObject` `description` mezőjében. Nem a lejátszó ablakba (`VideoPlayerDialog`)
     kerül, mert az csak kattintásra nyílik meg. A teljes
     szöveget a YouTube feliratai adják, ezeket a Google már olvassa. A 3. fázisban meg kell
     kérni a csatornák tulajdonosait, hogy a videó leírása linkeljen a urodapter.com-ra.
     *Állapot 2026-12-12:* a `VideoObject`-ek elkészültek; a `description` egyelőre az oldal
     meglévő kártyaszövege. A kártyára kerülő 2–3 mondatos összefoglaló továbbra is jóváhagyásra
     vár; a YouTube-leírások erre nem alkalmasak (lásd az 1. fázis 4. pontját).
8. **Dátumok.** Látható „Last reviewed” (utoljára ellenőrizve) dátum az útvonal-, bizonyíték- és
   jogi oldalakon, a JSON-LD `lastReviewed` mezőjével egyezően. *Állapot 2026-12-15:* a lektor
   átnézése után a lábléc minden oldalon kiírja a lektort és a dátumot, és ez minden oldal
   `lastReviewed` mezője is; oldalanként külön dátum akkor kell, ha egy oldalt külön néznek át.

## 7. 3. fázis — az oldalon kívüli források (az ügyfél feladata)

Az MI-válaszok erősen támaszkodnak harmadik féltől származó forrásokra. Maga a weboldal nem tudja
egyedül rendbe tenni, hogyan írják le a modellek a terméket.

- **Wikidata-elem** a UroDapterhez és a UroSystem Zrt.-hez (név, más nevek, gyártó, weboldal,
  hivatalos azonosítók). Wikipédia-szócikk csak akkor, ha a független források megfelelnek a
  Wikipédia nevezetességi szabályainak — és soha nem a cég írja.
- **Szabályozói adatbázisok**: az FDA-nyilvántartás (és a GUDID-bejegyzés) és az EUDAMED
  ugyanazt a termék- és gyártónevet használja, mint az oldal.
- **Publikációk**: a PubMed- és DOI-rekordok, ahol a folyóirat engedi, linkeljenek a urodapter.com-ra.
- **Forgalmazók és a más márkanevek** (iAluadapter, MID-ii): kérjük meg őket, hogy oldalaikon
  nevezzék meg a UroDaptert, linkeljenek a urodapter.com-ra, és ugyanazt a jóváhagyott leírást használják.
- **Betegszervezetek és konferenciák**, amelyek már szerepelnek az oldalon (ICA-webinárium,
  SUNA, Pelvic Health Support Canada): kérjünk tőlük linket és a jóváhagyott leírás használatát.
- **YouTube**: címek, leírások és feliratok a jóváhagyott megfogalmazással és linkkel.
- **Tilos**: betegtapasztalatnak álcázott fizetett vagy telepített bejegyzések a Redditen vagy
  fórumokon, ösztönzött értékelések, kommentspam.

## 8. 4. fázis — mérés

| Mit | Hogyan | Mikor |
|---|---|---|
| **MI-válaszok tesztsorozata** | A kb. 30 D2-kérdés lefuttatása a ChatGPT-ben (keresés bekapcsolva), a Perplexityben, a Google AI Overviews / AI Mode-ban, a Geminiben, a Microsoft Copilotban és a Claude-ban. Válaszonként rögzítjük: említi-e a UroDaptert (igen/nem), hivatkozik-e a urodapter.com-ra (igen/nem), **van-e téves tény vagy felerősített állítás** (szó szerinti idézettel), versenytárs vagy csak katéteres megoldás szerepel-e. A táblázat az ügyfél többi táblázata mellett legyen. | Alapállapot-mérés az 1. fázis előtt, utána havonta. A válaszok futtatásonként változnak; a tendenciát kell nézni, nem egy-egy eredményt. |
| **Hivatkozó forgalom** | Simple Analytics hivatkozó oldalak: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai. | Havonta. |
| **Robotok hozzáférése** | Netlify-naplók a D1 felhasználói ügynökeire; hibák és blokkolt kérések. | Az 1. fázis után, majd negyedévente. |
| **Indexelési lefedettség** | Google Search Console és Bing Webmaster Tools (az oldaltérkép beküldése mindkettőbe; az IndexNow bekapcsolása a Bingben). | Az 1. fázis után. |

**Javítási folyamat.** Ha a tesztsorozat téves állítást talál (pl. „FDA approved”, „for
children”): (1) ellenőrizzük, hogy az oldal látható szövegben egyértelműen kimondja-e a helyes
tényt; (2) megkeressük a harmadik féltől származó forrást, amelyre a válasz hivatkozik, és
helyesbítést kérünk; (3) használjuk a válaszmotor visszajelzés-gombját. Az esetet rögzítjük a táblázatban.

**Siker hat hónap után** (az ügyféllel egyeztetendő célok, nem ígéretek): azokban a
tesztválaszokban, amelyek említik a terméket, legalább 90%-ban hibátlanul írják le; a klinikusi
és terméknévre vonatkozó kérdésekre adott válaszok többségében hivatkoznak a urodapter.com-ra;
az MI-forrásból érkező látogatók megjelennek a Simple Analyticsben. Fontos tudni, hogy még kevés
a bizonyíték arra, mi növeli az MI-hivatkozásokat: egy összehasonlító vizsgálat (Aggarwal és
mtsai, *GEO: Generative Engine Optimization*, KDD 2024) azt találta, hogy ha egy szövegrész
forrásokat, idézeteket és számadatokat tartalmaz, gyakrabban jelenik meg a generált válaszokban;
a többi útmutatás nagyrészt gyakorlati tapasztalat.

## 9. Munkasorrend és ráfordítás

| Lépés | Mitől függ | Ráfordítás (becslés) | Felelős |
|---|---|---|---|
| Alapállapot-mérés (§8) | D2 | 0,5 nap | Tulajdonos |
| 1. fázis, 1–8. és 10. pont | D1, kanonikus domain | 1–2 nap | Fejlesztő |
| 1. fázis, 9. pont (`llms.txt`) | 2. fázis bizonyítékoldalai | 1 óra | Fejlesztő |
| 2. fázis szövegtervezetei | D3, D4 | 2–3 nap írás | A tulajdonos ír, az ügyfél jóváhagy |
| 2. fázis megépítése | jóváhagyott szöveg | 1–2 nap | Fejlesztő |
| 3. fázis | D5 | folyamatos | Ügyfél |
| Havi tesztsorozat + javítási folyamat | alapállapot-mérés | havi 2 óra | Tulajdonos |

## 10. Nyitott kérdések

1. ~~Kanonikus domain: `www.urodapter.com` vagy `urodapter.com`? (Az oldaltérképhez és a kanonikus URL-ekhez kell.)~~ Megoldva 2026-12-21: `https://www.urodapter.com`.
2. ~~A hivatalos közösségimédia- és videóprofilok a `sameAs` mezőhöz.~~ Megoldva 2026-12-12: a urosystem.com saját strukturált adatában szereplő profilok.
3. Végleges-e, hogy az oldal csak angol nyelvű? Magyar vagy német oldalakhoz `hreflang` és
   külön tesztkérdések kellenének — ez a terven kívül esik.
4. ~~Ki vállalja az orvosszakmai lektor szerepét (D4)?~~ Megoldva 2026-12-15: Béla Köves MD, PhD, urológus, Chief Medical Officer.
