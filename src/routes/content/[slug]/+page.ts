import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
    const { slug } = params;
    const res = await fetch(`/api/contents/${slug}`);
    
    if (!res.ok) {
        return {
            status: 404,
            error: 'ไม่พบเนื้อหาที่คุณต้องการ'
        };
    }

    const data = await res.json();
    return {
        content: data.content,
        relatedContents: data.relatedContents
    };
};