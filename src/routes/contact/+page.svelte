<script lang="ts">
	import Icon from '@iconify/svelte';
	export const prerender = true;

	// Generate structured data for SEO
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "ContactPage",
		"name": "ติดต่อเรา | KONGDED",
		"description": "ติดต่อทีม KONGDED ผ่านช่องทาง Facebook, X (Twitter), Instagram, TikTok และ YouTube - พร้อมตอบคำถามและรับข้อเสนอแนะจากคุณ",
		"url": "https://kongded.com/contact",
		"mainEntity": {
			"@type": "Organization",
			"name": "KONGDED",
			"description": "รีวิวและเปรียบเทียบสินค้าคุณภาพ",
			"url": "https://kongded.com",
			"sameAs": [
				"https://facebook.com/kongded",
				"https://x.com/kongded",
				"https://instagram.com/kongded",
				"https://tiktok.com/@kongded",
				"https://youtube.com/@kongded"
			],
			"contactPoint": {
				"@type": "ContactPoint",
				"contactType": "Customer Service",
				"availableLanguage": "Thai"
			}
		}
	};
</script>

<svelte:head>
	<title>ติดต่อเรา | KONGDED - ของเด็ด รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="ติดต่อทีม KONGDED ผ่านช่องทาง Facebook, X (Twitter), Instagram, TikTok และ YouTube - พร้อมตอบคำถามและรับข้อเสนอแนะจากคุณ" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content="ติดต่อเรา | KONGDED" />
	<meta property="og:description" content="ติดต่อทีม KONGDED ผ่านช่องทางโซเชียลมีเดีย - พร้อมตอบคำถามและรับข้อเสนอแนะจากคุณ" />
	<meta property="og:url" content="https://kongded.com/contact" />
	
	<!-- Twitter -->
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="ติดต่อเรา | KONGDED" />
	<meta name="twitter:description" content="ติดต่อทีม KONGDED ผ่านช่องทางโซเชียลมีเดีย" />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="https://kongded.com/contact" />
	
	<!-- Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
</svelte:head>

<div class="bg-base-100 min-h-screen">
	<!-- Hero Section -->
	<section class="bg-base-200">
		<div class="container mx-auto px-6 py-16 md:py-24">
			<div class="text-center max-w-3xl mx-auto">
				<!-- Breadcrumb -->
				<nav aria-label="Breadcrumb" class="mb-6">
					<ol class="flex justify-center flex-wrap items-center gap-2 text-sm" itemscope itemtype="https://schema.org/BreadcrumbList">
						<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
							<a href="/" class="link link-hover flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity" itemprop="item">
								<Icon icon="lucide:home" class="text-base" />
								<span itemprop="name">หน้าแรก</span>
							</a>
							<meta itemprop="position" content="1" />
						</li>
						<li aria-hidden="true" class="opacity-40">/</li>
						<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
							<span class="font-medium" itemprop="name" aria-current="page">ติดต่อเรา</span>
							<meta itemprop="position" content="2" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:message-circle" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">Contact Us</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6">ติดต่อเราได้ทุกช่องทาง</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto">
					สะดวกทางไหนทักทางนั้น เราพร้อมแชร์ของเด็ด รับฟังคำแนะนำ และตอบคำถามผ่านช่องทางที่คุณถนัด
				</p>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		<div class="max-w-6xl mx-auto space-y-16">
			
			<!-- Social Media Channels Section -->
			<section aria-labelledby="social-heading">
				<div class="text-center mb-12">
					<h2 id="social-heading" class="text-2xl md:text-3xl font-bold mb-3">ช่องทางโซเชียลมีเดีย</h2>
					<p class="text-base-content/60 max-w-2xl mx-auto">
						เลือกแพลตฟอร์มที่คุณใช้บ่อย แล้วทักมาคุยกันได้เลย
					</p>
				</div>

				<nav aria-label="ช่องทางโซเชียลมีเดีย">
					<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						<a 
							href="https://facebook.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-lg justify-start gap-4 h-auto py-5 bg-[#1877F2] hover:bg-[#145dbf] text-white border-none shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-[#1877F2] focus:ring-offset-2"
							aria-label="ติดต่อเราทาง Facebook (เปิดในแท็บใหม่)"
						>
							<Icon icon="lucide:facebook" class="text-3xl shrink-0" aria-hidden="true" />
							<div class="text-left flex-1">
								<div class="text-sm opacity-90 font-normal">Message us on</div>
								<div class="text-lg font-bold">Facebook</div>
							</div>
						</a>

						<a 
							href="https://x.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-lg justify-start gap-4 h-auto py-5 bg-black hover:bg-neutral-800 text-white border-none shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:ring-offset-2"
							aria-label="ติดตามเราทาง X (Twitter) (เปิดในแท็บใหม่)"
						>
							<Icon icon="ri:twitter-x-fill" class="text-3xl shrink-0" aria-hidden="true" />
							<div class="text-left flex-1">
								<div class="text-sm opacity-90 font-normal">Follow us on</div>
								<div class="text-lg font-bold">X / Twitter</div>
							</div>
						</a>

						<a 
							href="https://instagram.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-lg justify-start gap-4 h-auto py-5 bg-linear-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white border-none shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-[#fd1d1d] focus:ring-offset-2"
							aria-label="DM เราทาง Instagram (เปิดในแท็บใหม่)"
						>
							<Icon icon="lucide:instagram" class="text-3xl shrink-0" aria-hidden="true" />
							<div class="text-left flex-1">
								<div class="text-sm opacity-90 font-normal">DM us on</div>
								<div class="text-lg font-bold">Instagram</div>
							</div>
						</a>

						<a 
							href="https://tiktok.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-lg justify-start gap-4 h-auto py-5 bg-[#000000] hover:bg-neutral-800 text-white border-none shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:ring-offset-2"
							aria-label="ติดตามเราทาง TikTok (เปิดในแท็บใหม่)"
						>
							<Icon icon="ri:tiktok-fill" class="text-3xl shrink-0" aria-hidden="true" />
							<div class="text-left flex-1">
								<div class="text-sm opacity-90 font-normal">Watch us on</div>
								<div class="text-lg font-bold">TikTok</div>
							</div>
						</a>

						<a 
							href="https://youtube.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-lg justify-start gap-4 h-auto py-5 bg-[#FF0000] hover:bg-[#cc0000] text-white border-none shadow-lg hover:shadow-xl transition-all md:col-span-2 focus:outline-none focus:ring-2 focus:ring-[#FF0000] focus:ring-offset-2"
							aria-label="Subscribe ช่อง YouTube ของเรา (เปิดในแท็บใหม่)"
						>
							<Icon icon="lucide:youtube" class="text-3xl shrink-0" aria-hidden="true" />
							<div class="text-left flex-1">
								<div class="text-sm opacity-90 font-normal">Subscribe on</div>
								<div class="text-lg font-bold">YouTube Channel</div>
							</div>
						</a>
					</div>
				</nav>
			</section>

			<!-- Why Social Media Section -->
			<section class="bg-base-200 rounded-3xl p-8 md:p-12" aria-labelledby="why-heading">
				<div class="max-w-4xl mx-auto">
					<h2 id="why-heading" class="text-2xl md:text-3xl font-bold mb-8 text-center">ทำไมถึงแนะนำติดต่อผ่านโซเชียล?</h2>
					
					<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
						<article class="text-center">
							<div class="w-16 h-16 bg-warning/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
								<Icon icon="lucide:zap" class="text-4xl text-warning" aria-hidden="true" />
							</div>
							<h3 class="font-bold mb-2 text-lg">ตอบเร็ว</h3>
							<p class="text-sm text-base-content/70 leading-relaxed">
								เราเช็กข้อความบนโซเชียลตลอดเวลา รับรองได้คำตอบเร็วกว่าอีเมล
							</p>
						</article>

						<article class="text-center">
							<div class="w-16 h-16 bg-info/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
								<Icon icon="lucide:image" class="text-4xl text-info" aria-hidden="true" />
							</div>
							<h3 class="font-bold mb-2 text-lg">ส่งไฟล์ง่าย</h3>
							<p class="text-sm text-base-content/70 leading-relaxed">
								ส่งรูปภาพ สกรีนช็อต หรือคลิปวิดีโอมาได้เลย ไม่ต้องแนบไฟล์ให้ยุ่งยาก
							</p>
						</article>

						<article class="text-center">
							<div class="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
								<Icon icon="lucide:smile" class="text-4xl text-primary" aria-hidden="true" />
							</div>
							<h3 class="font-bold mb-2 text-lg">คุยสบายๆ</h3>
							<p class="text-sm text-base-content/70 leading-relaxed">
								ไม่ต้องเป็นทางการ คุยกันแบบเพื่อนๆ ถามอะไรก็ได้ตามสบาย
							</p>
						</article>
					</div>
				</div>
			</section>

			<!-- Business Inquiry Section -->
			<section class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center" aria-labelledby="business-heading">
				<div>
					<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-200 rounded-full mb-4">
						<span class="text-sm font-semibold text-secondary">Business</span>
					</div>
					
					<h2 id="business-heading" class="text-2xl md:text-3xl font-bold mb-4">ติดต่องาน / ข้อเสนอทางธุรกิจ</h2>
					
					<div class="space-y-4 text-base-content/80">
						<p class="leading-relaxed">
							หากคุณเป็นแบรนด์หรือผู้ผลิตสินค้าที่สนใจให้เรารีวิว หรือต้องการหารือเรื่องการร่วมงาน 
							พาร์ทเนอร์ชิป หรือสปอนเซอร์
						</p>
						
						<div class="card bg-primary text-primary-content border-2 border-primary/20">
							<div class="card-body p-6">
								<div class="flex items-start gap-4">
									<Icon icon="lucide:briefcase" class="text-3xl shrink-0 mt-1" aria-hidden="true" />
									<div class="flex-1">
										<h3 class="font-bold text-lg mb-2">ช่องทางติดต่องาน</h3>
										<p class="text-sm opacity-90 mb-4">
											กรุณาส่งรายละเอียดข้อเสนอมาที่ <strong>Facebook Page</strong> ของเรา 
											โดยระบุว่าเป็นเรื่องงาน จะมีทีมงานดูแลส่วนนี้โดยเฉพาะ
										</p>
										<a 
											href="https://facebook.com" 
											target="_blank" 
											rel="noopener noreferrer"
											class="btn btn-sm bg-white text-primary hover:bg-base-100 border-none focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
											aria-label="ติดต่อทาง Facebook สำหรับเรื่องงาน (เปิดในแท็บใหม่)"
										>
											ติดต่อทาง Facebook
											<Icon icon="lucide:arrow-right" aria-hidden="true" />
										</a>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div class="card bg-base-200 border border-base-300">
					<div class="card-body p-8">
						<h3 class="text-xl font-bold mb-6">สิ่งที่เราสนใจร่วมงาน</h3>
						
						<ul class="space-y-4" role="list">
							<li class="flex gap-3 items-start">
								<div class="w-6 h-6 bg-success rounded-full flex items-center justify-center shrink-0 mt-0.5">
									<Icon icon="lucide:check" class="text-sm text-success-content" aria-hidden="true" />
								</div>
								<div>
									<strong class="block mb-1">รีวิวสินค้า</strong>
									<span class="text-sm text-base-content/70">สินค้าเทคโนโลยี ไลฟ์สไตล์ หรือสินค้าที่น่าสนใจ</span>
								</div>
							</li>
							<li class="flex gap-3 items-start">
								<div class="w-6 h-6 bg-success rounded-full flex items-center justify-center shrink-0 mt-0.5">
									<Icon icon="lucide:check" class="text-sm text-success-content" aria-hidden="true" />
								</div>
								<div>
									<strong class="block mb-1">พาร์ทเนอร์ชิป</strong>
									<span class="text-sm text-base-content/70">ความร่วมมือระยะยาวกับแบรนด์ที่มีคุณภาพ</span>
								</div>
							</li>
							<li class="flex gap-3 items-start">
								<div class="w-6 h-6 bg-success rounded-full flex items-center justify-center shrink-0 mt-0.5">
									<Icon icon="lucide:check" class="text-sm text-success-content" aria-hidden="true" />
								</div>
								<div>
									<strong class="block mb-1">สปอนเซอร์</strong>
									<span class="text-sm text-base-content/70">สนับสนุนเนื้อหาที่เป็นประโยชน์กับผู้อ่าน</span>
								</div>
							</li>
							<li class="flex gap-3 items-start">
								<div class="w-6 h-6 bg-success rounded-full flex items-center justify-center shrink-0 mt-0.5">
									<Icon icon="lucide:check" class="text-sm text-success-content" aria-hidden="true" />
								</div>
								<div>
									<strong class="block mb-1">คอนเทนต์ร่วม</strong>
									<span class="text-sm text-base-content/70">สร้างเนื้อหาพิเศษร่วมกับแบรนด์</span>
								</div>
							</li>
						</ul>

						<div class="divider my-6"></div>

						<p class="text-sm text-base-content/60 italic">
							<Icon icon="lucide:info" class="inline text-info" aria-hidden="true" />
							หมายเหตุ: เราจะพิจารณาข้อเสนอที่สอดคล้องกับแนวทางเนื้อหาและเป็นประโยชน์กับผู้อ่านของเราเป็นหลัก
						</p>
					</div>
				</div>
			</section>

			<!-- FAQ Section -->
			<section class="bg-base-200 rounded-3xl p-8 md:p-12" aria-labelledby="faq-heading">
				<div class="max-w-3xl mx-auto">
					<h2 id="faq-heading" class="text-2xl md:text-3xl font-bold mb-8 text-center">คำถามที่พบบ่อย</h2>
					
					<div class="space-y-4">
						<details class="collapse collapse-plus bg-base-100 border border-base-300">
							<summary class="collapse-title text-lg font-bold cursor-pointer">
								ตอบกลับใช้เวลานานแค่ไหน?
							</summary>
							<div class="collapse-content">
								<p class="text-base-content/70 pt-2">
									โดยปกติเราจะตอบภายใน 24 ชั่วโมง แต่ถ้าเป็นช่วงวันธรรมดาและไม่ใช่เวลากลางคืน มักจะได้คำตอบภายในไม่กี่ชั่วโมงครับ
								</p>
							</div>
						</details>

						<details class="collapse collapse-plus bg-base-100 border border-base-300">
							<summary class="collapse-title text-lg font-bold cursor-pointer">
								สามารถขอคำปรึกษาเรื่องการซื้อสินค้าได้ไหม?
							</summary>
							<div class="collapse-content">
								<p class="text-base-content/70 pt-2">
									ได้เลยครับ! ทักมาถามได้ตลอด เราพร้อมให้คำแนะนำและแชร์ประสบการณ์เพื่อช่วยให้คุณตัดสินใจได้ง่ายขึ้น
								</p>
							</div>
						</details>

						<details class="collapse collapse-plus bg-base-100 border border-base-300">
							<summary class="collapse-title text-lg font-bold cursor-pointer">
								มีอีเมลสำหรับติดต่อไหม?
							</summary>
							<div class="collapse-content">
								<p class="text-base-content/70 pt-2">
									ปัจจุบันเราให้ความสำคัญกับการติดต่อผ่านโซเชียลมีเดียเป็นหลัก เพราะตอบได้เร็วและสะดวกกว่า 
									แต่ถ้าเป็นเรื่องงานหรือข้อเสนอทางธุรกิจ กรุณาติดต่อผ่าน Facebook Page ครับ
								</p>
							</div>
						</details>

						<details class="collapse collapse-plus bg-base-100 border border-base-300">
							<summary class="collapse-title text-lg font-bold cursor-pointer">
								รับรีวิวสินค้าฟรีไหม?
							</summary>
							<div class="collapse-content">
								<p class="text-base-content/70 pt-2">
									เราจะพิจารณาจากความน่าสนใจของสินค้าและความเกี่ยวข้องกับผู้อ่านของเราเป็นหลัก 
									กรุณาส่งรายละเอียดมาที่ Facebook Page เพื่อให้ทีมงานพิจารณาครับ
								</p>
							</div>
						</details>
					</div>
				</div>
			</section>

		</div>
	</div>
</div>