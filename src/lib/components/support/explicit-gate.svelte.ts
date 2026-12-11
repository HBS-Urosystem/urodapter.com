// An explicit-content gate of the Support Center (canvas: "Explicit content
// warning"). The page has two (2026-12-12): one for the real-life instillation
// videos and one for the 45-minute instruction video; each asks first, and
// accepting unlocks only its own videos, for this visit only. Nothing is stored
// (no cookie, no storage), so a reload asks again.
export class ExplicitGate {
	open = $state(false);
	unlocked = $state(false);
	/** Element id to scroll to once the warning is accepted, if any. */
	#target: string | null = null;
	/** What the requesting item does once allowed (e.g. start its video). */
	#then: (() => void) | null = null;

	request(target: string | null = null, then?: () => void) {
		if (this.unlocked) {
			then?.();
			if (target) this.#reveal(target);
			return;
		}
		this.#target = target;
		this.#then = then ?? null;
		this.open = true;
	}

	accept() {
		this.unlocked = true;
		this.open = false;
		const target = this.#target;
		const then = this.#then;
		this.#target = null;
		this.#then = null;
		// Synchronously, inside the accept click: the browser then counts the
		// video's play() as user-initiated and lets it start with sound.
		then?.();
		// Wait one frame: the unlocked content renders before it is scrolled to.
		if (target) requestAnimationFrame(() => this.#reveal(target));
	}

	decline() {
		this.open = false;
		this.#target = null;
		this.#then = null;
	}

	#reveal(id: string) {
		const el = document.getElementById(id);
		if (!el) return;
		const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
		el.focus({ preventScroll: true });
	}
}
