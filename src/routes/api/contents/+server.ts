import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	// จำลองข้อมูล Content 50 รายการ
	const contents = Array.from({ length: 50 }, (_, i) => {
		const id = i + 1;
		const categories = ['Technology', 'Home', 'Life Style', 'Gadget', 'Tools'];
		const category = categories[i % categories.length];
		
		return {
			id: id,
			title: `รีวิวของเด็ดรายการที่ ${id}: สุดยอดไอเทมสำหรับสาย ${category}`,
			slug: `review-item-number-${id}`,
			excerpt: `เจาะลึกรายละเอียดไอเทมชิ้นที่ ${id} ว่าทำไมถึงเป็นของเด็ดที่ต้องมีติดบ้าน พร้อมข้อดีข้อเสียที่คุณต้องรู้ก่อนซื้อ`,
			content: `<p>เนื้อหาแบบละเอียดของบทความที่ ${id}...</p><h2>จุดเด่นของชิ้นนี้</h2><ul><li>ความคุ้มค่า</li><li>ดีไซน์สวย</li></ul>`,
			thumbnail: `https://picsum.photos/seed/${id + 100}/800/450`,
			author: "ทีมงาน KONGDED",
			category: category,
			tags: [category.toLowerCase(), 'recommended', 'review'],
			publishedAt: new Date(2024, 0, id).toISOString(),
			isFeatured: id % 10 === 0, // ให้ทุกๆ 10 รายการเป็นบทความแนะนำ
			viewCount: Math.floor(Math.random() * 5000) + 100
		};
	});

	return json(contents);
};