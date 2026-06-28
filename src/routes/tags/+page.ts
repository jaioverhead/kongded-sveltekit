import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
    const response = await fetch('/api/tags');
    const tags = await response.json();
    return { tags };
};