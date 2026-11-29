// The gallery: a card opened large over the page, with the others of its set a step away.
// Any component opens it with a list of pictures and the one to start on; Gallery.svelte, in the layout, shows it.
export const gallery = $state({ items: [], index: -1 });

/** @param {{ src: string, alt: string, caption?: string }[]} items */
export function openGallery(items, index = 0) {
	gallery.items = items;
	gallery.index = index;
}

export function closeGallery() {
	gallery.index = -1;
}
