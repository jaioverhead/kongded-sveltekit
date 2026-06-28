import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const { slug } = params;

	// จำลองการดึงข้อมูล 50 รายการจาก DB โดยกรองตาม Category Slug
	const contents = Array.from({ length: 50 }, (_, i) => {
		const id = i + 1;
		
		return {
			id: id,
			title: `รีวิวไอเทมเด็ดในหมวด ${slug} ชิ้นที่ ${id}`,
			slug: `review-${slug}-item-${id}`,
			excerpt: `เจาะลึกรายละเอียดสินค้าในกลุ่ม ${slug} ว่ามีข้อดีข้อเสียอย่างไร และทำไมเราถึงแนะนำ`,
			content: `<p>เนื้อหารีวิวฉบับเต็มของ ${slug} รายการที่ ${id}...</p>`,
			thumbnail: `https://picsum.photos/seed/cat-${slug}-${id}/800/450`,
			author: "ทีมงาน KONGDED",
			category: slug, // กำหนดหมวดหมู่ตาม slug ที่รับมา
			tags: [slug, 'review', 'trending'],
			publishedAt: new Date(2024, 5, id).toISOString(),
			viewCount: Math.floor(Math.random() * 3000) + 150,
			rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1) // จำลองคะแนนรีวิว 3.5 - 5.0
		};
	});

	// ส่งข้อมูลกลับไปพร้อมข้อมูลของ Category นั้นๆ (Meta Data)
	return json({
		categoryInfo: {
			name: slug.charAt(0).toUpperCase() + slug.slice(1),
			slug: slug,
			description: `รวมรีวิวและบทความแนะนำของเด็ดในหมวดหมู่ ${slug} ที่ดีที่สุด`
		},
		contents: contents
	});
};