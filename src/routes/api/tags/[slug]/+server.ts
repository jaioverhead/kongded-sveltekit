import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const { slug } = params;

	// จำลองการดึงข้อมูลจาก Database จำนวน 50 รายการ
	// ในสถานการณ์จริง คุณจะใช้: const contents = await db.post.findMany({ where: { tags: { has: slug } } })
	const allContents = Array.from({ length: 50 }, (_, i) => {
		const id = i + 1;
		return {
			id: id,
			title: `รีวิวของเด็ดในหมวด #${slug} รายการที่ ${id}`,
			slug: `review-${slug}-item-${id}`,
			excerpt: `สรุปความเด็ดของไอเทมในกลุ่ม ${slug} ชิ้นที่ ${id} ว่าทำไมสายช้อปถึงห้ามพลาด`,
			thumbnail: `https://picsum.photos/seed/${slug}-${id}/800/450`,
			author: "ทีมงาน KONGDED",
			category: "Review",
			// จำลองว่าทุกบทความมี tag ที่ตรงกับ slug ที่ส่งมา และมี tag อื่นๆ ผสมด้วย
			tags: [slug, 'recommended', 'best-seller'],
			publishedAt: new Date(2024, 0, id).toISOString(),
			readingTime: `${Math.floor(Math.random() * 10) + 3} min`,
			viewCount: Math.floor(Math.random() * 1000) + 50
		};
	});

	// ส่งข้อมูลกลับไปพร้อมกับข้อมูล Meta ของ Tag นั้นๆ
	return json({
		tagInfo: {
			name: slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' '),
			slug: slug,
			totalContents: allContents.length
		},
		contents: allContents
	});
};