<script lang="ts">
  import { page } from '$app/state';
  import { contact, countries } from '$lib/content/support';

  const { fields } = contact;
  // A link may choose the subject in advance (`?subject=first-pack` from the Shop).
  const presetSubject = $derived(contact.presetSubjects[page.url.searchParams.get('subject') ?? '']);
  // The chosen subject: the URL sets it, the visitor's choice overrides it
  // until the query changes. The sample-kit request adds the optional
  // "Practice / Hospital Name" field.
  let subject = $derived(presetSubject ?? '');
  const isSampleRequest = $derived(subject === contact.sampleSubject);

  // An address typed without a scheme ("www.example.com") is sent with
  // https:// in front of it; an empty field stays empty.
  function withScheme(address: string) {
    const trimmed = address.trim();
    return trimmed === '' || /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  }
  // Netlify Forms (see static/__forms.html): without JavaScript the form posts
  // there directly; with it, the post happens in the background and the
  // result is announced here.
  const action = '/__forms.html';

  let status = $state<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  // The address the reply goes to, shown in the confirmation.
  let sentTo = $state('');

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    status = 'sending';
    try {
      const data = new FormData(form);
      data.set('website', withScheme(String(data.get('website') ?? '')));
      const body = new URLSearchParams(data as unknown as Record<string, string>).toString();
      const response = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      // On success the form is replaced by the confirmation card, so it needs no reset.
      if (response.ok) sentTo = String(data.get('email') ?? '');
      status = response.ok ? 'sent' : 'failed';
    } catch {
      status = 'failed';
    }
  }

  const inputClass =
    // font-normal: the fields sit inside the semibold <label>s and would inherit its weight.
    'mt-1.5 block w-full min-h-12 rounded-xl border-0 px-4 py-3 text-base font-normal text-(--ink) bg-white ring-1 ring-inset ring-mist ' +
    'placeholder:text-(--ink-mute) focus:ring-2 focus:ring-(--brand-ink) dark:bg-navy-950 dark:ring-white/20';
  const labelClass = 'block font-semibold text-(--ink)';
  const hintClass = 'ml-2 text-[13px] font-normal text-(--ink-mute)';
  const cardClass =
    'lg:col-span-2 rounded-3xl p-[clamp(1.5rem,3vw,2.5rem)] flex flex-col gap-5 bg-white ring-1 ring-inset ring-mist/85 shadow-[0_30px_60px_-40px_rgba(7,44,63,0.5)] dark:bg-navy-900 dark:ring-white/10 dark:shadow-none';
  const buttonClass =
    'inline-flex items-center gap-2 min-h-12 py-2.5 leading-snug px-6 rounded-full font-bold bg-navy-900 text-white hover:bg-navy-950 disabled:opacity-60 dark:bg-white dark:text-navy-950 dark:hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)';

  // When the confirmation appears, the page scrolls back so the card's top
  // sits near the top of the viewport (owner direction 2026-12-07): the form
  // was taller, so after a send the reader was left below the card. Smooth
  // unless reduced motion is asked for. Its heading then takes focus without
  // a second scroll, so screen readers read it out.
  function revealOnMount(card: HTMLElement) {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    card.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
  }

  // "Send another message": back to an empty form, which focuses its first
  // field when it mounts (but not on the first page load).
  let returning = false;
  function writeAgain() {
    returning = true;
    status = 'idle';
  }
  function focusFirstFieldOnReturn(form: HTMLFormElement) {
    if (!returning) return;
    returning = false;
    (form.elements.namedItem('name') as HTMLInputElement | null)?.focus();
  }
</script>

{#snippet req()}<span aria-hidden="true" class="text-(--brand-ink)"> *</span>{/snippet}

<!-- "Help and Contact" (canvas board 2/2): the contact form, with two short
     routes beside it — the Shop and the FAQ. -->
<section id="contact" aria-labelledby="contact-h" class="scroll-mt-6 bg-mist/15 dark:bg-[#062536]">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 py-[clamp(3.5rem,6vw,6rem)] flex flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h2 id="contact-h" class="display-light">{contact.heading}</h2>
      <p class="max-w-3xl text-lg leading-relaxed text-(--ink-soft) text-pretty">{contact.intro}</p>
    </div>

    <div class="grid gap-6 lg:grid-cols-3 items-start">
      {#if status === 'sent'}
        <div {@attach revealOnMount} class="{cardClass} scroll-mt-6">
          <span aria-hidden="true" class="grid place-items-center size-12 rounded-full bg-(--brand-soft) text-(--brand-ink)">
            <!-- heroicons: check -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6"><path d="m4.5 12.75 6 6 9-13.5" /></svg>
          </span>
          <h3 tabindex="-1" class="text-2xl font-semibold leading-tight text-(--ink) outline-none">{contact.sent.title}</h3>
          <div class="flex flex-col gap-2 text-lg leading-relaxed text-(--ink-soft)">
            <p>{contact.sent.before}<strong class="font-semibold text-(--ink) break-words">{sentTo.split('@')[0]}{#if sentTo.includes('@')}@<wbr />{sentTo.slice(sentTo.indexOf('@') + 1)}{/if}</strong>{contact.sent.after}</p>
            <p class="text-base">{contact.sent.check}</p>
          </div>
          <button type="button" onclick={writeAgain} class="{buttonClass} self-start">
            {contact.sent.again} <span aria-hidden="true">→</span>
          </button>
        </div>
      {:else}
      <form
        {@attach focusFirstFieldOnReturn}
        name={contact.formName}
        method="POST"
        {action}
        onsubmit={submit}
        class={cardClass}
      >
        <input type="hidden" name="form-name" value={contact.formName} />
        <p class="hidden"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off" /></label></p>

        <div class="grid gap-5 sm:grid-cols-2">
          <label class={labelClass}>{fields.name}{@render req()}
            <input type="text" name="name" required autocomplete="name" class={inputClass} />
          </label>
          <label class={labelClass}>{fields.email}{@render req()}
            <input type="email" name="email" required autocomplete="email" class={inputClass} />
          </label>
          <label class={labelClass}>{fields.phone}<span class={hintClass}>{fields.optional}</span>
            <input type="tel" name="phone" autocomplete="tel" class={inputClass} />
          </label>
          <label class={labelClass}>{fields.country}{@render req()}<span class={hintClass}>{fields.countryHint}</span>
            <input type="text" name="country" required list="countries" autocomplete="country-name" class={inputClass} />
          </label>
        </div>
        <datalist id="countries">
          {#each countries as country (country)}<option value={country}></option>{/each}
        </datalist>
        <label class={labelClass}>{fields.website}<span class={hintClass}>{fields.optional}</span>
          <!-- type="text", not "url": the browser would reject an address without
               https://, which the visitor need not type (withScheme adds it). -->
          <input type="text" name="website" inputmode="url" autocomplete="url" spellcheck="false" placeholder={fields.websitePlaceholder} class={inputClass} />
        </label>
        <label class={labelClass}>{fields.subject}{@render req()}
          <span class="relative block">
            <!-- bg-none: @tailwindcss/forms draws its own chevron as a background image; ours is the SVG below. -->
            <select name="subject" required bind:value={subject} class="{inputClass} appearance-none bg-none pr-12">
              <option value="">{fields.subjectPlaceholder}</option>
              {#each contact.subjects as option (option)}<option>{option}</option>{/each}
            </select>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="pointer-events-none absolute right-4 top-1/2 mt-0.5 -translate-y-1/2 size-5 text-(--ink-mute)"><path d={contact.chevron} /></svg>
          </span>
        </label>
        {#if isSampleRequest}
          <label class={labelClass}>{fields.practice}<span class={hintClass}>{fields.optional}</span>
            <input type="text" name="practice" autocomplete="organization" class={inputClass} />
          </label>
        {/if}
        <label class={labelClass}>{fields.message}{@render req()}
          <textarea name="message" rows="6" required class={inputClass}></textarea>
        </label>
        <label class="flex items-start gap-3 text-(--ink-soft)">
          <input type="checkbox" name="privacy" required class="mt-0.5 size-5 shrink-0 rounded border-mist text-navy-900 focus:ring-(--brand-ink) dark:border-white/30 dark:bg-navy-950" />
          <span>
            {contact.privacy.before}<a href={contact.privacy.href} target="_blank" rel="external noopener noreferrer" class="font-semibold text-(--brand-ink) underline underline-offset-2">{contact.privacy.link}<span class="sr-only"> (opens in a new tab)</span></a>{contact.privacy.after}{@render req()}
          </span>
        </label>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <span class="text-sm text-(--ink-mute)"><span aria-hidden="true" class="text-(--brand-ink)">*</span> {contact.required}</span>
          <button
            type="submit"
            disabled={status === 'sending'}
            class={buttonClass}
          >
            {status === 'sending' ? contact.sending : contact.submit} <span aria-hidden="true">→</span>
          </button>
        </div>
        <p role="status" class="empty:hidden font-semibold pl-3 border-l-4 border-coral text-(--ink)">{status === 'failed' ? contact.failed : ''}</p>
      </form>
      {/if}

      <div class="flex flex-col gap-4">
        {#each contact.side as item (item.link)}
          <a
            href={item.href}
            class="group flex items-center gap-4 rounded-2xl p-[22px] bg-white ring-1 ring-inset ring-mist hover:ring-(--brand-ink)/40 dark:bg-navy-900 dark:ring-white/10
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-ink)"
          >
            <span aria-hidden="true" class="grid place-items-center size-11 shrink-0 rounded-[14px] bg-mist/55 text-(--brand-ink) dark:bg-white/10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="size-[22px]"><path d={item.icon} /></svg>
            </span>
            <span class="flex flex-col gap-0.5">
              <span class="leading-[1.45] text-(--ink)">{item.text}</span>
              <span class="text-[15px] font-bold text-(--brand-ink)">{item.link} <span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">→</span></span>
            </span>
          </a>
        {/each}
      </div>
    </div>
  </div>
</section>
