<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	export const prerender = true;

	// Generate structured data for SEO
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"name": "นโยบายและข้อกำหนด | KONGDED",
		"description": "ข้อกำหนดการใช้งาน นโยบายความเป็นส่วนตัว นโยบายคุกกี้ และการเปิดเผยข้อมูล Affiliate ของเว็บไซต์ KONGDED",
		"url": "https://kongded.com/legal",
		"isPartOf": {
			"@type": "WebSite",
			"name": "KONGDED",
			"url": "https://kongded.com"
		}
	};
</script>

<svelte:head>
	<title>นโยบายและข้อกำหนด | KONGDED - ของเด็ด รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="ข้อกำหนดการใช้งาน นโยบายความเป็นส่วนตัว นโยบายคุกกี้ และการเปิดเผยข้อมูล Affiliate ของเว็บไซต์ KONGDED - รีวิวและเปรียบเทียบสินค้าคุณภาพ" />
	<meta name="robots" content="noindex, follow" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:title" content="นโยบายและข้อกำหนด | KONGDED" />
	<meta property="og:description" content="ข้อกำหนดการใช้งานและนโยบายต่างๆ ของเว็บไซต์ KONGDED" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	
	<!-- Twitter -->
	<meta name="twitter:title" content="นโยบายและข้อกำหนด | KONGDED" />
	<meta name="twitter:description" content="ข้อกำหนดการใช้งานและนโยบายต่างๆ ของเว็บไซต์ KONGDED" />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
	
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
							<a href="/" class="link link-hover flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity" itemprop="item" data-sveltekit-preload-data="hover">
								<Icon icon="lucide:home" class="text-base" aria-hidden="true" />
								<span itemprop="name">หน้าแรก</span>
							</a>
							<meta itemprop="position" content="1" />
						</li>
						<li aria-hidden="true" class="opacity-40">/</li>
						<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
							<span class="font-medium" itemprop="name" aria-current="page">นโยบายและข้อกำหนด</span>
							<meta itemprop="position" content="2" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
					<Icon icon="lucide:shield-check" class="text-3xl" aria-hidden="true" />
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-4">นโยบายและข้อกำหนด</h1>
				
				<p class="text-lg text-base-content/70 leading-relaxed max-w-2xl mx-auto mb-6">
					เงื่อนไขการใช้งาน นโยบายต่างๆ และข้อมูลสำคัญที่คุณควรทราบ
				</p>

				<div class="alert alert-info max-w-2xl mx-auto" role="status">
					<Icon icon="lucide:info" aria-hidden="true" />
					<div class="text-left text-sm">
						<p><strong>อัปเดตล่าสุด:</strong> 26 ธันวาคม 2568</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		<div class="max-w-7xl mx-auto">
			<div class="grid grid-cols-1 lg:grid-cols-4 gap-12">
				
				<!-- Sidebar Navigation -->
				<aside class="lg:col-span-1">
					<nav class="lg:sticky lg:top-24 space-y-3" aria-label="หัวข้อนโยบาย">
						<p class="text-xs font-bold uppercase tracking-widest text-primary mb-4">หัวข้อ</p>
						<a href="#tos" class="block text-sm hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-4 py-1">
							การใช้งาน
						</a>
						<a href="#disclosure" class="block text-sm hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-4 py-1">
							การเปิดเผยข้อมูล
						</a>
						<a href="#affiliate" class="block text-sm hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-4 py-1">
							Affiliate Links
						</a>
						<a href="#reviews" class="block text-sm hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-4 py-1">
							บทความรีวิว
						</a>
						<a href="#privacy" class="block text-sm hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-4 py-1">
							ความเป็นส่วนตัว
						</a>
						<a href="#cookies" class="block text-sm hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-4 py-1">
							คุกกี้
						</a>
						<a href="#copyright" class="block text-sm hover:text-primary transition-colors border-l-2 border-transparent hover:border-primary pl-4 py-1">
							ลิขสิทธิ์
						</a>
					</nav>
				</aside>

				<!-- Main Content -->
				<main class="lg:col-span-3 space-y-16">
					
					<!-- Section 1: Terms of Service -->
					<section id="tos" class="scroll-mt-24" aria-labelledby="tos-heading">
						<h2 id="tos-heading" class="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-base-300 pb-3 flex items-center gap-3">
							<Icon icon="lucide:file-text" class="text-primary" aria-hidden="true" />
							1. ข้อกำหนดการใช้งาน
						</h2>
						<div class="prose prose-lg max-w-none text-base-content/80">
							<p class="leading-relaxed mb-4">
								ยินดีต้อนรับสู่ <strong class="text-primary">KONGDED</strong> พื้นที่แบ่งปันรีวิว วิเคราะห์ และเปรียบเทียบสินค้าคุณภาพ 
								การเข้าใช้งานเว็บไซต์ถือว่าคุณยอมรับและปฏิบัติตามเงื่อนไขดังนี้:
							</p>
							<ul class="space-y-3 text-base-content/80" role="list">
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:check-circle" class="text-primary mt-1 shrink-0" aria-hidden="true" />
									<span>เนื้อหาทั้งหมดบนเว็บไซต์นี้เป็นลิขสิทธิ์ของ KONGDED ห้ามคัดลอก ดัดแปลง หรือนำไปใช้เพื่อการค้าโดยไม่ได้รับอนุญาต</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:check-circle" class="text-primary mt-1 shrink-0" aria-hidden="true" />
									<span>บทความรีวิวเป็นความคิดเห็นส่วนบุคคลจากการใช้งานจริง ผลลัพธ์อาจแตกต่างกันไปในแต่ละบุคคล</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:check-circle" class="text-primary mt-1 shrink-0" aria-hidden="true" />
									<span>เราไม่รับผิดชอบต่อความเสียหายที่เกิดจากการตัดสินใจซื้อสินค้าตามบทความของเรา</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:check-circle" class="text-primary mt-1 shrink-0" aria-hidden="true" />
									<span>เราสงวนสิทธิ์ในการลบความคิดเห็นที่ไม่สุภาพ ก่อให้เกิดความเสียหาย หรือละเมิดกฎหมาย</span>
								</li>
							</ul>
						</div>
					</section>

					<!-- Section 2: Disclosure -->
					<section id="disclosure" class="scroll-mt-24" aria-labelledby="disclosure-heading">
						<h2 id="disclosure-heading" class="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-secondary/30 pb-3 flex items-center gap-3">
							<Icon icon="lucide:eye" class="text-secondary" aria-hidden="true" />
							2. การเปิดเผยข้อมูล (Disclosure)
						</h2>
						<div class="card bg-secondary/5 border-2 border-secondary/20">
							<div class="card-body p-6 md:p-8">
								<div class="flex gap-4 items-start mb-4">
									<div class="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center shrink-0">
										<Icon icon="lucide:info" class="text-2xl text-secondary" aria-hidden="true" />
									</div>
									<div>
										<h3 class="font-bold text-lg mb-2">ความโปร่งใสต่อผู้อ่าน</h3>
										<p class="text-base-content/70 italic text-sm">
											เพื่อสร้างความไว้วางใจและความโปร่งใส KONGDED ขอแจ้งให้ทราบว่า:
										</p>
									</div>
								</div>
								<ul class="space-y-3 text-base-content/80" role="list">
									<li class="flex gap-3 items-start">
										<Icon icon="lucide:dollar-sign" class="text-warning mt-1 shrink-0" aria-hidden="true" />
										<span>บางบทความมี <strong>Affiliate Links</strong> (ลิงก์พันธมิตร) จากแพลตฟอร์มอย่าง Shopee, Lazada, Amazon ซึ่งเราอาจได้รับค่าคอมมิชชันเล็กน้อยหากคุณซื้อสินค้าผ่านลิงก์ โดยที่<strong class="text-warning">คุณไม่ต้องจ่ายเงินเพิ่ม</strong></span>
									</li>
									<li class="flex gap-3 items-start">
										<Icon icon="lucide:megaphone" class="text-info mt-1 shrink-0" aria-hidden="true" />
										<span>บทความที่เป็นการ<strong>จ้างรีวิว (Sponsored)</strong> จะมีการติดป้ายกำกับ "Sponsored" หรือ "โฆษณา" อย่างชัดเจนเสมอ</span>
									</li>
									<li class="flex gap-3 items-start">
										<Icon icon="lucide:gift" class="text-accent mt-1 shrink-0" aria-hidden="true" />
										<span>สินค้าบางชิ้นที่เรารีวิวอาจเป็น<strong>ของตัวอย่างที่แบรนด์ส่งมา</strong> แต่เราจะรีวิวอย่างตรงไปตรงมาและเป็นกลางเสมอ</span>
									</li>
								</ul>
							</div>
						</div>
					</section>

					<!-- Section 3: Affiliate Links -->
					<section id="affiliate" class="scroll-mt-24" aria-labelledby="affiliate-heading">
						<h2 id="affiliate-heading" class="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-base-300 pb-3 flex items-center gap-3">
							<Icon icon="lucide:link" class="text-warning" aria-hidden="true" />
							3. Affiliate Links & Commission
						</h2>
						<div class="prose prose-lg max-w-none text-base-content/80">
							<p class="leading-relaxed mb-6">
								KONGDED เข้าร่วมโปรแกรม Affiliate Marketing กับแพลตฟอร์มต่างๆ เพื่อหารายได้สนับสนุนการดำเนินงานเว็บไซต์:
							</p>
							
							<div class="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
								<div class="card bg-base-200 border border-base-300">
									<div class="card-body p-5">
										<div class="flex items-center gap-3 mb-3">
											<Icon icon="simple-icons:shopee" class="text-2xl text-[#EE4D2D]" aria-hidden="true" />
											<h3 class="font-bold text-lg">Shopee Affiliate</h3>
										</div>
										<p class="text-sm text-base-content/70">
											ลิงก์ไปยังสินค้าบน Shopee เพื่อความสะดวกในการซื้อ
										</p>
									</div>
								</div>

								<div class="card bg-base-200 border border-base-300">
									<div class="card-body p-5">
										<div class="flex items-center gap-3 mb-3">
											<Icon icon="simple-icons:lazada" class="text-2xl text-[#0F156D]" aria-hidden="true" />
											<h3 class="font-bold text-lg">Lazada Affiliate</h3>
										</div>
										<p class="text-sm text-base-content/70">
											เปรียบเทียบราคาและโปรโมชันบน Lazada
										</p>
									</div>
								</div>

								<div class="card bg-base-200 border border-base-300">
									<div class="card-body p-5">
										<div class="flex items-center gap-3 mb-3">
											<Icon icon="simple-icons:amazon" class="text-2xl text-[#FF9900]" aria-hidden="true" />
											<h3 class="font-bold text-lg">Amazon Associates</h3>
										</div>
										<p class="text-sm text-base-content/70">
											สินค้านำเข้าและสินค้าที่หาในไทยยาก
										</p>
									</div>
								</div>

								<div class="card bg-base-200 border border-base-300">
									<div class="card-body p-5">
										<div class="flex items-center gap-3 mb-3">
											<Icon icon="lucide:shopping-bag" class="text-2xl text-primary" aria-hidden="true" />
											<h3 class="font-bold text-lg">อื่นๆ</h3>
										</div>
										<p class="text-sm text-base-content/70">
											แพลตฟอร์มอื่นๆ ที่เราคัดสรรมาให้
										</p>
									</div>
								</div>
							</div>

							<div class="alert alert-warning mt-6">
								<Icon icon="lucide:heart" aria-hidden="true" />
								<div class="text-sm">
									<p><strong>หมายเหตุ:</strong> การซื้อผ่าน Affiliate Link จะช่วยสนับสนุนเว็บไซต์ของเราโดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ 
									และช่วยให้เรามีทุนต่อยอดสร้างคอนเทนต์คุณภาพให้คุณต่อไป ❤️</p>
								</div>
							</div>
						</div>
					</section>

					<!-- Section 4: Review Policy -->
					<section id="reviews" class="scroll-mt-24" aria-labelledby="reviews-heading">
						<h2 id="reviews-heading" class="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-base-300 pb-3 flex items-center gap-3">
							<Icon icon="lucide:star" class="text-accent" aria-hidden="true" />
							4. นโยบายบทความรีวิว
						</h2>
						<div class="prose prose-lg max-w-none text-base-content/80">
							<p class="leading-relaxed mb-6">
								เราใส่ใจทุกรีวิวที่นำเสนอ และยึดมั่นในหลักการดังนี้:
							</p>
							
							<div class="space-y-4 not-prose">
								<article class="card bg-linear-to-br from-primary/5 to-primary/10 border border-primary/20">
									<div class="card-body p-6">
										<div class="flex items-start gap-4">
											<Icon icon="lucide:microscope" class="text-2xl text-primary mt-1 shrink-0" aria-hidden="true" />
											<div>
												<h3 class="font-bold text-lg mb-2">ทดสอบจริง วิเคราะห์เจาะลึก</h3>
												<p class="text-sm text-base-content/70">
													เราใช้สินค้าจริง ทดสอบในสถานการณ์จริง และวิเคราะห์ทั้งข้อดีและข้อเสีย
												</p>
											</div>
										</div>
									</div>
								</article>

								<article class="card bg-base-200 border border-base-300">
									<div class="card-body p-6">
										<div class="flex items-start gap-4">
											<Icon icon="lucide:scale" class="text-2xl text-secondary mt-1 shrink-0" aria-hidden="true" />
											<div>
												<h3 class="font-bold text-lg mb-2">เป็นกลาง ไม่เอนเอียง</h3>
												<p class="text-sm text-base-content/70">
													แม้เป็น Sponsored หรือได้รับสินค้าตัวอย่าง เราจะรีวิวอย่างตรงไปตรงมา
												</p>
											</div>
										</div>
									</div>
								</article>

								<article class="card bg-base-200 border border-base-300">
									<div class="card-body p-6">
										<div class="flex items-start gap-4">
											<Icon icon="lucide:git-compare" class="text-2xl text-accent mt-1 shrink-0" aria-hidden="true" />
											<div>
												<h3 class="font-bold text-lg mb-2">เปรียบเทียบทางเลือก</h3>
												<p class="text-sm text-base-content/70">
													เราจะแนะนำสินค้าทางเลือกในช่วงราคาใกล้เคียง เพื่อให้คุณได้เปรียบเทียบ
												</p>
											</div>
										</div>
									</div>
								</article>
							</div>
						</div>
					</section>

					<!-- Section 5: Privacy Policy -->
					<section id="privacy" class="scroll-mt-24" aria-labelledby="privacy-heading">
						<h2 id="privacy-heading" class="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-base-300 pb-3 flex items-center gap-3">
							<Icon icon="lucide:shield" class="text-info" aria-hidden="true" />
							5. นโยบายความเป็นส่วนตัว
						</h2>
						<div class="prose prose-lg max-w-none text-base-content/80">
							<p class="leading-relaxed mb-4">
								เราให้ความสำคัญกับความเป็นส่วนตัวและข้อมูลของคุณเป็นอย่างยิ่ง:
							</p>
							<ul class="space-y-3 text-base-content/80" role="list">
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:lock" class="text-success mt-1 shrink-0" aria-hidden="true" />
									<span>เราไม่มีการเก็บข้อมูลบัตรเครดิต รหัสผ่าน หรือข้อมูลการเงินใดๆ บนเซิร์ฟเวอร์ของเรา</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:user-check" class="text-success mt-1 shrink-0" aria-hidden="true" />
									<span>ข้อมูลส่วนตัว เช่น ชื่อหรืออีเมล (หากมีการสมัครสมาชิก) จะถูกเก็บเป็นความลับและไม่เปิดเผยต่อบุคคลที่สาม</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:shield-check" class="text-success mt-1 shrink-0" aria-hidden="true" />
									<span>เราใช้ระบบรักษาความปลอดภัย SSL และมาตรการรักษาความปลอดภัยตามมาตรฐานสากล</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:mail" class="text-success mt-1 shrink-0" aria-hidden="true" />
									<span>เราจะไม่ส่งอีเมลสแปมหรือข้อความรบกวน และคุณสามารถยกเลิกการรับข่าวสารได้ตลอดเวลา</span>
								</li>
							</ul>
						</div>
					</section>

					<!-- Section 6: Cookies -->
					<section id="cookies" class="scroll-mt-24" aria-labelledby="cookies-heading">
						<h2 id="cookies-heading" class="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-base-300 pb-3 flex items-center gap-3">
							<Icon icon="lucide:cookie" class="text-warning" aria-hidden="true" />
							6. นโยบายคุกกี้
						</h2>
						<div class="prose prose-lg max-w-none text-base-content/80">
							<p class="leading-relaxed mb-4">
								เว็บไซต์นี้ใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานและวิเคราะห์ประสิทธิภาพ:
							</p>
							<ul class="space-y-3 text-base-content/80" role="list">
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:bar-chart" class="text-primary mt-1 shrink-0" aria-hidden="true" />
									<span>คุกกี้จาก <strong>Google Analytics</strong> ช่วยให้เราทราบว่าบทความไหนได้รับความนิยม เพื่อนำไปพัฒนาเนื้อหาที่ดีขึ้น</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:settings" class="text-secondary mt-1 shrink-0" aria-hidden="true" />
									<span>คุกกี้การทำงานช่วยจดจำการตั้งค่าของคุณ เช่น ธีมสีที่เลือก (Light/Dark Mode)</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:x-circle" class="text-accent mt-1 shrink-0" aria-hidden="true" />
									<span>คุณสามารถเลือกปิดการใช้งานคุกกี้ได้ในการตั้งค่าเบราว์เซอร์ แต่อาจส่งผลต่อการใช้งานบางฟีเจอร์</span>
								</li>
							</ul>
							<div class="mt-6">
								<a href="/cookies" class="btn btn-outline btn-sm gap-2" data-sveltekit-preload-data="hover">
									<Icon icon="lucide:arrow-right" aria-hidden="true" />
									อ่านนโยบายคุกกี้แบบเต็ม
								</a>
							</div>
						</div>
					</section>

					<!-- Section 7: Copyright -->
					<section id="copyright" class="scroll-mt-24" aria-labelledby="copyright-heading">
						<h2 id="copyright-heading" class="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-base-300 pb-3 flex items-center gap-3">
							<Icon icon="lucide:copyright" class="text-error" aria-hidden="true" />
							7. ลิขสิทธิ์และทรัพย์สินทางปัญญา
						</h2>
						<div class="prose prose-lg max-w-none text-base-content/80">
							<p class="leading-relaxed mb-4">
								เนื้อหาทั้งหมดบนเว็บไซต์ KONGDED รวมถึงข้อความ รูปภาพ กราฟิก และวิดีโอ เป็นทรัพย์สินของเรา:
							</p>
							<div class="alert alert-error">
								<Icon icon="lucide:alert-circle" aria-hidden="true" />
								<div class="text-sm">
									<p><strong>ห้ามเด็ดขาด:</strong> การคัดลอก ทำซ้ำ ดัดแปลง หรือนำเนื้อหาไปใช้เพื่อการค้าโดยไม่ได้รับอนุญาต</p>
								</div>
							</div>
							<ul class="space-y-3 text-base-content/80 mt-6" role="list">
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:check" class="text-success mt-1 shrink-0" aria-hidden="true" />
									<span><strong>อนุญาต:</strong> แชร์ลิงก์บทความบนโซเชียลมีเดีย หรืออ้างอิงโดยระบุที่มา</span>
								</li>
								<li class="flex gap-3 items-start">
									<Icon icon="lucide:x" class="text-error mt-1 shrink-0" aria-hidden="true" />
									<span><strong>ไม่อนุญาต:</strong> Copy-Paste เนื้อหาทั้งหมดหรือบางส่วนโดยไม่ระบุแหล่งที่มา</span>
								</li>
							</ul>
						</div>
					</section>

					<!-- Footer Contact -->
					<footer class="pt-10 text-center border-t-2 border-base-300">
						<div class="card bg-base-200 border border-base-300">
							<div class="card-body p-8 text-center">
								<Icon icon="lucide:mail" class="text-4xl mx-auto mb-4 text-primary" aria-hidden="true" />
								<h3 class="text-xl font-bold mb-3">มีคำถามหรือข้อสงสัย?</h3>
								<p class="text-base-content/70 mb-4">
									หากคุณมีข้อสงสัยเกี่ยวกับนโยบายหรือข้อกำหนดของเรา สามารถติดต่อเราได้ที่
								</p>
								<div class="flex flex-wrap justify-center gap-3">
									<a href="/contact" class="btn btn-primary gap-2" data-sveltekit-preload-data="hover">
										<Icon icon="lucide:message-circle" aria-hidden="true" />
										ติดต่อเรา
									</a>
								</div>
							</div>
						</div>
						<p class="text-sm opacity-50 mt-8">
							© {new Date().getFullYear()} KONGDED. All rights reserved.
						</p>
					</footer>

				</main>
			</div>
		</div>
	</div>
</div>