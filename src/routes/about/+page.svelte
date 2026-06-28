<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	export const prerender = true;

	// Generate structured data for SEO
	const structuredData = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "AboutPage",
				"name": "เกี่ยวกับเรา - KONGDED",
				"description": "Kongded.com - แพลตฟอร์มรีวิวและเปรียบเทียบสินค้าที่คัดสรรแต่สิ่งที่ดีที่สุด เพื่อช่วยให้คุณตัดสินใจเลือกซื้อสินค้าได้อย่างมั่นใจ",
				"url": "https://kongded.com/about",
				"mainEntity": {
					"@type": "Organization",
					"name": "KONGDED",
					"url": "https://kongded.com",
					"logo": "https://kongded.com/logo.png",
					"description": "แพลตฟอร์มรีวิวและเปรียบเทียบสินค้าคุณภาพ"
				}
			},
			{
				"@type": "BreadcrumbList",
				"itemListElement": [
					{
						"@type": "ListItem",
						"position": 1,
						"name": "หน้าแรก",
						"item": "https://kongded.com"
					},
					{
						"@type": "ListItem",
						"position": 2,
						"name": "เกี่ยวกับเรา",
						"item": "https://kongded.com/about"
					}
				]
			}
		]
	};
</script>

<svelte:head>
	<title>เกี่ยวกับเรา | KONGDED - ของเด็ด รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="Kongded.com - แพลตฟอร์มรีวิวและเปรียบเทียบสินค้าที่คัดสรรแต่สิ่งที่ดีที่สุด เพื่อช่วยให้คุณตัดสินใจเลือกซื้อสินค้าได้อย่างมั่นใจ พร้อมบทความวิเคราะห์เจาะลึก" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:title" content="เกี่ยวกับเรา | KONGDED - รีวิวและเปรียบเทียบสินค้าคุณภาพ" />
	<meta property="og:description" content="แพลตฟอร์มรีวิวและเปรียบเทียบสินค้าที่คัดสรรแต่สิ่งที่ดีที่สุด" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	
	<!-- Twitter -->
	<meta name="twitter:title" content="เกี่ยวกับเรา | KONGDED - รีวิวและเปรียบเทียบสินค้าคุณภาพ" />
	<meta name="twitter:description" content="แพลตฟอร์มรีวิวและเปรียบเทียบสินค้าที่คัดสรรแต่สิ่งที่ดีที่สุด" />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
	
	<!-- Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
</svelte:head>

<div class="bg-base-100 min-h-screen">
	<!-- Hero Section -->
	<section class="bg-base-200">
		<div class="container mx-auto px-6 py-16 md:py-24">
			<div class="text-center max-w-4xl mx-auto">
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
							<span class="font-medium" itemprop="name" aria-current="page">เกี่ยวกับเรา</span>
							<meta itemprop="position" content="2" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:sparkles" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">About Kongded.com</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6 text-base-content">
					เกี่ยวกับเรา
				</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 mb-8 leading-relaxed max-w-2xl mx-auto">
					คัดสรรบทความ รีวิว และการเปรียบเทียบ
					เพื่อให้คุณได้<span class="font-bold text-primary">ของเด็ด</span>ที่คุ้มค่าที่สุด
				</p>

				<!-- Stats - Fixed for mobile -->
				<div class="stats stats-horizontal shadow bg-base-100 max-w-2xl mx-auto">
					<div class="stat place-items-center py-3 px-2">
						<div class="stat-value text-primary text-xl md:text-2xl">100%</div>
						<div class="stat-desc text-xs md:text-sm">เนื้อหาจริงใจ</div>
					</div>
					<div class="stat place-items-center py-3 px-2">
						<div class="stat-value text-secondary text-xl md:text-2xl">100%</div>
						<div class="stat-desc text-xs md:text-sm">ข้อมูลตรงไปตรงมา</div>
					</div>
					<div class="stat place-items-center py-3 px-2">
						<div class="stat-value text-accent text-xl md:text-2xl">100%</div>
						<div class="stat-desc text-xs md:text-sm">วิเคราะห์เจาะลึก</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		
		<!-- Our Story Section -->
		<section class="mb-20" aria-labelledby="story-heading">
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
				<div class="order-2 lg:order-1">
					<div class="flex items-center gap-3 mb-6">
						<h2 id="story-heading" class="text-2xl md:text-3xl font-bold">จุดเริ่มต้นของ Kongded.com</h2>
					</div>
					
					<div class="space-y-4">
						<p class="text-base-content/80 leading-relaxed">
							ในยุคที่มีข้อมูลสินค้ามากมาย การเลือกซื้อของที่ "ดี" และ "คุ้มค่า" จึงเป็นเรื่องยาก <strong>Kongded.com (ของเด็ด)</strong> เกิดขึ้นจากความตั้งใจที่อยากช่วยให้การตัดสินใจซื้อของง่ายขึ้น
						</p>
						<p class="text-base-content/80 leading-relaxed">
							เราเป็นกลุ่มคนที่ชอบหาข้อมูล ศึกษา และเปรียบเทียบสินค้าก่อนตัดสินใจซื้อ เราเชื่อว่าข้อมูลที่ชัดเจนและตรงไปตรงมา จะช่วยให้ทุกคนประหยัดทั้งเงินและเวลา
						</p>
						
						<nav aria-label="ลิงก์ไปยังเนื้อหาที่เกี่ยวข้อง" class="flex gap-4 mt-6">
							<a 
								href="/content" 
								class="btn btn-primary"
								aria-label="อ่านบทความทั้งหมด"
								data-sveltekit-preload-data="hover"
							>
								อ่านบทความ
							</a>
							<a 
								href="/categories" 
								class="btn btn-outline"
								aria-label="ดูหมวดหมู่ทั้งหมด"
								data-sveltekit-preload-data="hover"
							>
								ดูหมวดหมู่
							</a>
						</nav>
					</div>
				</div>
				
				<div class="order-1 lg:order-2">
					<article class="card bg-base-200 border border-base-300 shadow-xl">
						<div class="card-body items-center text-center p-8 md:p-12">
							<Icon icon="solar:star-ring-bold-duotone" class="text-7xl md:text-8xl text-primary mb-4" aria-hidden="true" />
							<h3 class="text-3xl md:text-4xl font-bold">
								KONGDED<span class="text-primary">.COM</span>
							</h3>
							<p class="text-base-content/60 font-medium mt-2">คัดสรรแต่ของเด็ด</p>
							
							<div class="divider my-6"></div>
							
							<div class="flex gap-8 justify-center" role="list" aria-label="คุณสมบัติหลัก">
								<div class="text-center" role="listitem">
									<Icon icon="lucide:award" class="text-3xl text-accent mx-auto mb-2" aria-hidden="true" />
									<p class="text-xs text-base-content/60">คุณภาพ</p>
								</div>
								<div class="text-center" role="listitem">
									<Icon icon="lucide:trending-up" class="text-3xl text-success mx-auto mb-2" aria-hidden="true" />
									<p class="text-xs text-base-content/60">คุ้มค่า</p>
								</div>
								<div class="text-center" role="listitem">
									<Icon icon="lucide:shield-check" class="text-3xl text-info mx-auto mb-2" aria-hidden="true" />
									<p class="text-xs text-base-content/60">เชื่อถือได้</p>
								</div>
							</div>
						</div>
					</article>
				</div>
			</div>
		</section>

		<!-- Core Values Section -->
		<section class="mb-20" aria-labelledby="values-heading">
			<div class="text-center mb-12">
				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-200 rounded-full mb-4">
					<span class="text-sm font-semibold text-secondary">Core Values</span>
				</div>
				<h2 id="values-heading" class="text-2xl md:text-3xl font-bold mb-3">หลักการทำงานของเรา</h2>
				<p class="text-base-content/60 max-w-2xl mx-auto">
					สิ่งที่ทำให้ Kongded.com เป็นแหล่งข้อมูลที่เชื่อถือได้
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<article class="card bg-base-100 border border-base-300 hover:shadow-lg transition-shadow">
					<div class="card-body items-center text-center">
						<div class="w-16 h-16 bg-success/10 text-success rounded-2xl flex justify-center items-center mb-4" aria-hidden="true">
							<Icon icon="carbon:badge" class="text-4xl" />
						</div>
						<h3 class="card-title text-lg mb-2">คุณภาพคือสิ่งสำคัญ</h3>
						<p class="text-base-content/70 leading-relaxed text-sm">
							เราเลือกสินค้าที่ทำงานได้ดีจริง ไม่ใช่แค่ดูแพง พร้อมหาข้อมูลให้ครบถ้วนก่อนแนะนำ
						</p>
					</div>
				</article>

				<article class="card bg-base-100 border border-base-300 hover:shadow-lg transition-shadow">
					<div class="card-body items-center text-center">
						<div class="w-16 h-16 bg-warning/10 text-warning rounded-2xl flex justify-center items-center mb-4" aria-hidden="true">
							<Icon icon="heroicons:currency-dollar-solid" class="text-4xl" />
						</div>
						<h3 class="card-title text-lg mb-2">วิเคราะห์ความคุ้มค่า</h3>
						<p class="text-base-content/70 leading-relaxed text-sm">
							เจาะลึกเรื่องราคากับคุณภาพ เปรียบเทียบข้อดีข้อเสีย เพื่อให้คุณรู้ว่าเงินที่จ่ายไปคุ้มค่าจริง
						</p>
					</div>
				</article>

				<article class="card bg-base-100 border border-base-300 hover:shadow-lg transition-shadow">
					<div class="card-body items-center text-center">
						<div class="w-16 h-16 bg-info/10 text-info rounded-2xl flex justify-center items-center mb-4" aria-hidden="true">
							<Icon icon="fluent:person-feedback-24-filled" class="text-4xl" />
						</div>
						<h3 class="card-title text-lg mb-2">ตรงไปตรงมา</h3>
						<p class="text-base-content/70 leading-relaxed text-sm">
							ดีเราบอก ไม่ดีเราก็บอก ไม่มีการปิดบังข้อมูล เพื่อให้คุณตัดสินใจได้อย่างมั่นใจ
						</p>
					</div>
				</article>
			</div>
		</section>

		<!-- What We Do Section -->
		<section class="mb-20" aria-labelledby="services-heading">
			<div class="text-center mb-12">
				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-200 rounded-full mb-4">
					<span class="text-sm font-semibold text-accent">What We Do</span>
				</div>
				<h2 id="services-heading" class="text-2xl md:text-3xl font-bold mb-3">สิ่งที่เราทำ</h2>
				<p class="text-base-content/60 max-w-2xl mx-auto">
					ไม่ได้แค่รีวิว แต่เรายังวิเคราะห์ เปรียบเทียบ และคัดสรรข้อมูลให้คุณ
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<article class="card bg-base-100 border border-base-300">
					<div class="card-body">
						<div class="flex items-start gap-4">
							<div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
								<Icon icon="lucide:file-text" class="text-2xl text-primary" />
							</div>
							<div>
								<h3 class="text-lg font-bold mb-2">บทความรีวิวเจาะลึก</h3>
								<p class="text-base-content/70 leading-relaxed text-sm mb-3">
									วิเคราะห์สินค้าจากหลายมุม ตั้งแต่ดีไซน์ ฟีเจอร์ ประสิทธิภาพ ราคา และการรับประกัน พร้อมรูปภาพและวิดีโอประกอบ
								</p>
								<div class="flex gap-2 flex-wrap">
									<span class="badge badge-primary badge-sm">ข้อมูลครบ</span>
									<span class="badge badge-primary badge-sm">หาข้อมูลจริง</span>
									<span class="badge badge-primary badge-sm">ภาพชัด</span>
								</div>
							</div>
						</div>
					</div>
				</article>

				<article class="card bg-base-100 border border-base-300">
					<div class="card-body">
						<div class="flex items-start gap-4">
							<div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
								<Icon icon="lucide:git-compare" class="text-2xl text-secondary" />
							</div>
							<div>
								<h3 class="text-lg font-bold mb-2">การเปรียบเทียบสินค้า</h3>
								<p class="text-base-content/70 leading-relaxed text-sm mb-3">
									เทียบสินค้าในกลุ่มเดียวกันให้เห็นภาพชัด ช่วยให้คุณรู้ว่าสินค้าไหนเหมาะกับงบและความต้องการของคุณ
								</p>
								<div class="flex gap-2 flex-wrap">
									<span class="badge badge-secondary badge-sm">เทียบสเปก</span>
									<span class="badge badge-secondary badge-sm">เทียบราคา</span>
									<span class="badge badge-secondary badge-sm">แนะนำชัด</span>
								</div>
							</div>
						</div>
					</div>
				</article>

				<article class="card bg-base-100 border border-base-300">
					<div class="card-body">
						<div class="flex items-start gap-4">
							<div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
								<Icon icon="lucide:list-checks" class="text-2xl text-accent" />
							</div>
							<div>
								<h3 class="text-lg font-bold mb-2">คู่มือการเลือกซื้อ</h3>
								<p class="text-base-content/70 leading-relaxed text-sm mb-3">
									สรุปสิ่งที่ควรดูก่อนซื้อ พร้อมคำแนะนำตามกลุ่มผู้ใช้ งบประมาณ และความต้องการเฉพาะ
								</p>
								<div class="flex gap-2 flex-wrap">
									<span class="badge badge-accent badge-sm">เข้าใจง่าย</span>
									<span class="badge badge-accent badge-sm">ครบทุกกลุ่ม</span>
									<span class="badge badge-accent badge-sm">ใช้ได้จริง</span>
								</div>
							</div>
						</div>
					</div>
				</article>

				<article class="card bg-base-100 border border-base-300">
					<div class="card-body">
						<div class="flex items-start gap-4">
							<div class="w-12 h-12 bg-info/10 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
								<Icon icon="lucide:trending-up" class="text-2xl text-info" />
							</div>
							<div>
								<h3 class="text-lg font-bold mb-2">อัปเดตเทรนด์และราคา</h3>
								<p class="text-base-content/70 leading-relaxed text-sm mb-3">
									ติดตามข่าวสารเทคโนโลยี โปรโมชั่น และการเปลี่ยนแปลงราคา เพื่อให้คุณซื้อได้ในจังหวะที่คุ้มที่สุด
								</p>
								<div class="flex gap-2 flex-wrap">
									<span class="badge badge-info badge-sm">ข่าวใหม่</span>
									<span class="badge badge-info badge-sm">ราคาอัปเดต</span>
									<span class="badge badge-info badge-sm">โปรโมชั่น</span>
								</div>
							</div>
						</div>
					</div>
				</article>
			</div>
		</section>

		<!-- Our Process Section -->
		<section class="mb-20" aria-labelledby="process-heading">
			<div class="text-center mb-12">
				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-200 rounded-full mb-4">
					<span class="text-sm font-semibold text-success">Our Process</span>
				</div>
				<h2 id="process-heading" class="text-2xl md:text-3xl font-bold mb-3">กระบวนการทำงานของเรา</h2>
				<p class="text-base-content/60 max-w-2xl mx-auto">
					ทุกบทความผ่านกระบวนการที่ชัดเจนเพื่อความถูกต้องและเป็นประโยชน์
				</p>
			</div>

			<ol class="grid grid-cols-1 md:grid-cols-4 gap-6 list-none">
				<li class="text-center">
					<div class="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 shadow" aria-hidden="true">
						<span class="text-xl font-bold text-primary-content">1</span>
					</div>
					<h3 class="font-bold mb-2">คัดเลือกสินค้า</h3>
					<p class="text-sm text-base-content/60">วิจัยตลาดและเลือกสินค้าที่น่าสนใจ</p>
				</li>

				<li class="text-center">
					<div class="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mx-auto mb-3 shadow" aria-hidden="true">
						<span class="text-xl font-bold text-secondary-content">2</span>
					</div>
					<h3 class="font-bold mb-2">หาข้อมูล</h3>
					<p class="text-sm text-base-content/60">ค้นคว้าและรวบรวมข้อมูลจากหลายแหล่ง</p>
				</li>

				<li class="text-center">
					<div class="w-14 h-14 bg-accent rounded-full flex items-center justify-center mx-auto mb-3 shadow" aria-hidden="true">
						<span class="text-xl font-bold text-accent-content">3</span>
					</div>
					<h3 class="font-bold mb-2">วิเคราะห์ละเอียด</h3>
					<p class="text-sm text-base-content/60">ประเมินทุกด้านอย่างละเอียดและเป็นกลาง</p>
				</li>

				<li class="text-center">
					<div class="w-14 h-14 bg-info rounded-full flex items-center justify-center mx-auto mb-3 shadow" aria-hidden="true">
						<span class="text-xl font-bold text-info-content">4</span>
					</div>
					<h3 class="font-bold mb-2">เขียนบทความ</h3>
					<p class="text-sm text-base-content/60">นำเสนอข้อมูลที่เข้าใจง่ายและครบถ้วน</p>
				</li>
			</ol>
		</section>

		<!-- CTA Section -->
		<section class="card bg-base-200 border border-base-300" aria-labelledby="cta-heading">
			<div class="card-body p-8 md:p-12 text-center">
				<h2 id="cta-heading" class="text-2xl md:text-4xl font-bold mb-4">ร่วมค้นพบ "ของเด็ด" ไปกับเรา</h2>
				<p class="max-w-3xl mx-auto mb-8 text-base-content/70 leading-relaxed">
					ไม่ว่าคุณจะมองหาแกดเจ็ตไอที อุปกรณ์ในบ้าน ไลฟ์สไตล์ไอเทม หรือสินค้าอื่นๆ 
					ทีม Kongded.com พร้อมนำเสนอข้อมูลที่เจาะลึกและเป็นประโยชน์เพื่อคุณ
				</p>
				
				<nav aria-label="ลิงก์หลัก" class="flex flex-wrap justify-center gap-4 mb-8">
					<a 
						href="/content" 
						class="btn btn-primary"
						aria-label="อ่านรีวิวล่าสุดทั้งหมด"
						data-sveltekit-preload-data="hover"
					>
						อ่านรีวิวล่าสุด
					</a>
					<a 
						href="/contact" 
						class="btn btn-outline"
						aria-label="ติดต่อทีมงาน Kongded"
						data-sveltekit-preload-data="hover"
					>
						ติดต่อทีมงาน
					</a>
				</nav>

				<div class="pt-6 border-t border-base-300">
					<p class="text-sm text-base-content/60 mb-4">ติดตามเราได้ที่</p>
					<nav aria-label="ลิงก์โซเชียลมีเดีย" class="flex justify-center gap-2">
						<a 
							href="https://facebook.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-circle btn-ghost btn-sm" 
							aria-label="ติดตามเราบน Facebook (เปิดในแท็บใหม่)"
						>
							<Icon icon="lucide:facebook" class="text-xl" aria-hidden="true" />
						</a>
						<a 
							href="https://x.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-circle btn-ghost btn-sm" 
							aria-label="ติดตามเราบน X (เปิดในแท็บใหม่)"
						>
							<Icon icon="ri:twitter-x-fill" class="text-xl" aria-hidden="true" />
						</a>
						<a 
							href="https://youtube.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-circle btn-ghost btn-sm" 
							aria-label="Subscribe ช่อง YouTube ของเรา (เปิดในแท็บใหม่)"
						>
							<Icon icon="lucide:youtube" class="text-xl" aria-hidden="true" />
						</a>
						<a 
							href="https://tiktok.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-circle btn-ghost btn-sm" 
							aria-label="ติดตามเราบน TikTok (เปิดในแท็บใหม่)"
						>
							<Icon icon="ri:tiktok-fill" class="text-xl" aria-hidden="true" />
						</a>
						<a 
							href="https://instagram.com" 
							target="_blank" 
							rel="noopener noreferrer"
							class="btn btn-circle btn-ghost btn-sm" 
							aria-label="ติดตามเราบน Instagram (เปิดในแท็บใหม่)"
						>
							<Icon icon="lucide:instagram" class="text-xl" aria-hidden="true" />
						</a>
					</nav>
				</div>
			</div>
		</section>

	</div>
</div>