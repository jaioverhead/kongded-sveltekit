import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
    const { slug } = params;
    const res = await fetch(`/api/categories/${slug}`);
    
    if (!res.ok) {
        throw new Error('ไม่พบหมวดหมู่ที่ต้องการ');
    }

    return await res.json();
};