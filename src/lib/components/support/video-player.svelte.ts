// The Support Center's one modal video player (owner direction 2026-11-25):
// every video on the page — the "Videos and Learning" section and the
// real-life instillation videos — plays in `VideoPlayerDialog`. The page owns
// one instance and passes it to the sections and the dialog, like `ExplicitGate`.

/** A video the player modal can show: a YouTube embed or a video file. */
export type PlayerVideo = {
	title: string;
	/** The video's own page (YouTube) or file, for the "open in a new tab" link. */
	href: string;
	/** A youtube-nocookie embed URL, or null for a file. */
	embed: string | null;
	/** A video file (MP4, with an optional WebM served first), or null for YouTube. */
	file: { mp4: string; webm?: string; poster?: string } | null;
};

export class VideoPlayer {
	current = $state<PlayerVideo | null>(null);
	/** The control that opened the player: focus goes back to it on close. */
	#trigger: HTMLElement | null = null;

	open(video: PlayerVideo, trigger: HTMLElement) {
		this.#trigger = trigger;
		this.current = video;
	}

	/** Called by the dialog's `close` event (button, Escape or backdrop click). */
	closed() {
		this.current = null;
		this.#trigger?.focus();
		this.#trigger = null;
	}
}
