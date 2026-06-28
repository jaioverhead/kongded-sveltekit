import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
    const { slug } = params;
    const res = await fetch(`/api/tags/${slug}`);
    
    if (!res.ok) {
        return { status: 404, error: 'Tag not found' };
    }

    const data = await res.json();
    return {
        tagInfo: data.tagInfo,
        contents: data.contents
    };
};