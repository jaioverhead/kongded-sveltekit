import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
    const res = await fetch('/api/contents');
    const contents = await res.json();
    return { contents };
};