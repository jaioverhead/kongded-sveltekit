import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const { slug } = params;

	// จำลองฐานข้อมูล 50 รายการ
	const allContents = Array.from({ length: 50 }, (_, i) => {
		const id = i + 1;
		const categories = ['Technology', 'Home', 'Life Style', 'Gadget', 'Tools'];
		const category = categories[i % categories.length];
		
		return {
			id: id,
			title: `รีวิวของเด็ดรายการที่ ${id}: สุดยอดไอเทมสำหรับสาย ${category}`,
			slug: `review-item-number-${id}`,
			image: `https://picsum.photos/seed/${id + 100}/1200/630`, 
			category: category,
			author: "ทีมงาน KONGDED",
			created_at: new Date(2024, 0, id, 10, 30).toISOString(),
			updated_at: new Date(2024, 0, id + 1, 15, 45).toISOString(),
			views: Math.floor(Math.random() * 10000) + 500,
			tags: [category.toLowerCase(), 'recommended', 'review', 'best-seller'],
			
			// --- ส่วนที่แก้ไข: แยก Accordion / Collapse และปรับ Tabs ---
			detail: `
				<p class="lead text-lg mb-6">บทความลำดับที่ ${id}: ทดสอบการใช้ Collapse (Checkbox) และ Code Mockup</p>

				<div class="divider text-primary font-bold">1. Recommended: Visual Accordion (Using Collapse)</div>
				<p class="mb-4 text-sm opacity-70">ใช้ Checkbox ในกลุ่ม Join: ตอบสนองทันที เปิดพร้อมกันได้ และเสถียรกว่าแบบ Radio มาก</p>
				
				<div class="join join-vertical w-full bg-base-100 border border-base-300 rounded-box mb-8 shadow-sm">
				  
				  <div class="collapse collapse-arrow join-item border-base-300 border-b">
					<input type="checkbox" /> 
					<div class="collapse-title text-xl font-medium text-primary">
					  ทำไมต้องเลือกใช้รุ่นนี้?
					</div>
					<div class="collapse-content"> 
					  <p>เนื่องจากประสิทธิภาพของชิปเซ็ตรุ่นใหม่ทำให้การทำงานรวดเร็วขึ้น 40% และประหยัดพลังงานมากกว่าเดิม...</p>
					</div>
				  </div>

				  <div class="collapse collapse-arrow join-item border-base-300 border-b">
					<input type="checkbox" /> 
					<div class="collapse-title text-xl font-medium text-primary">
					  เปรียบเทียบกับรุ่นก่อนหน้า
					</div>
					<div class="collapse-content"> 
					  <p>เมื่อเทียบกับรุ่นก่อน เราจะเห็นได้ชัดว่าน้ำหนักเบาลงอย่างมาก และหน้าจอมีความสว่างเพิ่มขึ้น...</p>
					</div>
				  </div>

				  <div class="collapse collapse-arrow join-item">
					<input type="checkbox" /> 
					<div class="collapse-title text-xl font-medium text-primary">
					  อุปกรณ์ที่แถมมาในกล่อง
					</div>
					<div class="collapse-content"> 
					  <ul class="list-disc ml-5">
						<li>ตัวเครื่องหลัก</li>
						<li>สายชาร์จ USB-C แบบถัก</li>
						<li>คู่มือการใช้งานเบื้องต้น</li>
					  </ul>
					</div>
				  </div>

				</div>

				<div class="divider text-secondary font-bold">2. Code Mockup Test</div>
				<p class="mb-4 text-sm opacity-70">ตัวอย่างการแสดงคำสั่งหรือ Code snippet ในบทความ</p>
				
				<div class="mockup-code mb-8 shadow-lg">
				  <pre data-prefix="1"><code>// คำสั่งสำหรับติดตั้ง dependencies</code></pre> 
				  <pre data-prefix="2"><code>npm install daisyui sveltekit-lucide</code></pre> 
				  <pre data-prefix="3" class="text-warning"><code># กำลังเริ่มต้นโปรเจกต์...</code></pre> 
				  <pre data-prefix="4" class="text-success"><code>Successfully installed!</code></pre>
				</div>

				<div class="mockup-window border border-base-300 bg-base-200 mb-8">
				  <div class="flex flex-col px-4 py-8 bg-base-100 italic text-center">
					"การเขียนบทความที่มี Code ประกอบจะดูเป็นมืออาชีพขึ้นด้วย Mockup Window"
				  </div>
				</div>

				<div class="divider text-accent font-bold">3. Quick Tabs</div>
				
				<div role="tablist" class="tabs tabs-bordered w-full mb-10">
				  <input type="radio" name="tabs_${id}" role="tab" class="tab" aria-label="สรุปสั้นๆ" checked />
				  <div role="tabpanel" class="tab-content p-6 bg-base-100 border-base-300 rounded-box rounded-tl-none mt-4 border shadow-sm">
					<p>ของเด็ดระดับ 5 ดาว ที่สาย Gadget ต้องมีติดตัวไว้!</p>
				  </div>

				  <input type="radio" name="tabs_${id}" role="tab" class="tab" aria-label="ข้อมูลเทคนิค" />
				  <div role="tabpanel" class="tab-content p-6 bg-base-100 border-base-300 rounded-box rounded-tl-none mt-4 border shadow-sm">
					<p>น้ำหนัก: 150 กรัม | แบตเตอรี่: 5000mAh | ประกัน: 1 ปี</p>
				  </div>
				</div>

				<p class="text-center opacity-50 mb-10 italic">--- จบการทดสอบระบบ Content ---</p>
			` 
		};
	});

	// ค้นหาบทความที่ตรงกับ slug
	const content = allContents.find(item => item.slug === slug) || allContents[0];

	// จำลองการหา Related Contents
	const relatedContents = allContents
		.filter(item => item.slug !== slug && item.category === content.category)
		.slice(0, 3)
		.map(item => ({
			id: item.id,
			title: item.title,
			slug: item.slug,
			image: item.image,
			category: item.category,
			views: item.views,
			created_at: item.created_at
		}));

	return json({
		content,
		relatedContents
	});
};