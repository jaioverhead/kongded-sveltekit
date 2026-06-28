<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	export const prerender = true;

	// Generate structured data for SEO
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		"name": "นโยบายคุกกี้ | KONGDED",
		"description": "นโยบายการใช้คุกกี้ของ KONGDED - เรียนรู้เกี่ยวกับวิธีที่เราใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานของคุณ",
		"url": "https://kongded.com/cookies",
		"isPartOf": {
			"@type": "WebSite",
			"name": "KONGDED",
			"url": "https://kongded.com"
		}
	};
</script>

<svelte:head>
	<title>นโยบายคุกกี้ | KONGDED - ของเด็ด รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="นโยบายการใช้คุกกี้ของ KONGDED - เรียนรู้เกี่ยวกับวิธีที่เราใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานของคุณและปกป้องความเป็นส่วนตัว" />
	<meta name="robots" content="noindex, follow" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:title" content="นโยบายคุกกี้ | KONGDED" />
	<meta property="og:description" content="นโยบายการใช้คุกกี้ของ KONGDED - เรียนรู้เกี่ยวกับวิธีที่เราใช้คุกกี้" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	
	<!-- Twitter -->
	<meta name="twitter:title" content="นโยบายคุกกี้ | KONGDED" />
	<meta name="twitter:description" content="นโยบายการใช้คุกกี้ของ KONGDED" />
	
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
							<span class="font-medium" itemprop="name" aria-current="page">นโยบายคุกกี้</span>
							<meta itemprop="position" content="2" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:cookie" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">Cookie Policy</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6">นโยบายคุกกี้</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto">
					เรียนรู้เกี่ยวกับวิธีที่เราใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานของคุณ
				</p>

				<div class="alert alert-info max-w-2xl mx-auto mt-8" role="status">
					<Icon icon="lucide:info" aria-hidden="true" />
					<div class="text-left text-sm">
						<p><strong>อัปเดตล่าสุด:</strong> 26 ธันวาคม 2568</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		<div class="max-w-4xl mx-auto">

			<!-- Main Content -->
			<article class="prose prose-lg max-w-none">
				
				<!-- Introduction -->
				<section class="mb-12">
					<p class="text-base-content/80 leading-relaxed text-lg">
						เว็บไซต์ KONGDED ใช้คุกกี้ (Cookies) เพื่อปรับปรุงประสบการณ์การใช้งานของคุณ 
						และช่วยให้เราเข้าใจพฤติกรรมของผู้เยี่ยมชม เพื่อนำไปพัฒนาคุณภาพเนื้อหาและบริการให้ดียิ่งขึ้น
					</p>
				</section>

				<!-- What are Cookies -->
				<section class="mb-12" id="what-are-cookies" aria-labelledby="cookies-heading">
					<h2 id="cookies-heading" class="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
						<Icon icon="lucide:cookie" class="text-primary" aria-hidden="true" />
						คุกกี้คืออะไร?
					</h2>
					<p class="text-base-content/80 leading-relaxed mb-4">
						คุกกี้คือไฟล์ข้อความขนาดเล็กที่เว็บไซต์บันทึกลงในอุปกรณ์ของคุณ (คอมพิวเตอร์ แท็บเล็ต หรือมือถือ) 
						เมื่อคุณเข้าชมเว็บไซต์ คุกกี้ช่วยให้เว็บไซต์จดจำข้อมูลบางอย่างเกี่ยวกับการเยี่ยมชมของคุณ 
						เช่น ภาษาที่เลือก หรือการตั้งค่าต่างๆ ทำให้การใช้งานครั้งถัดไปสะดวกและรวดเร็วขึ้น
					</p>
				</section>

				<!-- How We Use Cookies -->
				<section class="mb-12" id="how-we-use" aria-labelledby="how-heading">
					<h2 id="how-heading" class="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
						<Icon icon="lucide:target" class="text-secondary" aria-hidden="true" />
						เราใช้คุกกี้เพื่ออะไร?
					</h2>
					<div class="space-y-6">
						<div class="card bg-base-200 border border-base-300">
							<div class="card-body p-6">
								<h3 class="font-bold text-lg mb-3 flex items-center gap-2">
									<Icon icon="lucide:gauge" class="text-primary" aria-hidden="true" />
									1. ปรับปรุงประสิทธิภาพเว็บไซต์
								</h3>
								<p class="text-base-content/70 leading-relaxed">
									เราใช้คุกกี้เพื่อวิเคราะห์ว่าผู้เข้าชมใช้งานเว็บไซต์อย่างไร 
									หน้าไหนได้รับความนิยม หรือมีปัญหาอะไรบ้าง เพื่อนำไปปรับปรุงและพัฒนา
								</p>
							</div>
						</div>

						<div class="card bg-base-200 border border-base-300">
							<div class="card-body p-6">
								<h3 class="font-bold text-lg mb-3 flex items-center gap-2">
									<Icon icon="lucide:user-cog" class="text-secondary" aria-hidden="true" />
									2. จดจำการตั้งค่าของคุณ
								</h3>
								<p class="text-base-content/70 leading-relaxed">
									คุกกี้ช่วยให้เราจำการตั้งค่าที่คุณเลือก เช่น ธีมสี (Light/Dark Mode) 
									ขนาดตัวอักษร หรือความชอบอื่นๆ เพื่อให้คุณไม่ต้องตั้งค่าใหม่ทุกครั้งที่เข้าเว็บ
								</p>
							</div>
						</div>

						<div class="card bg-base-200 border border-base-300">
							<div class="card-body p-6">
								<h3 class="font-bold text-lg mb-3 flex items-center gap-2">
									<Icon icon="lucide:sparkles" class="text-accent" aria-hidden="true" />
									3. แนะนำเนื้อหาที่เหมาะกับคุณ
								</h3>
								<p class="text-base-content/70 leading-relaxed">
									เราอาจใช้คุกกี้เพื่อแนะนำบทความหรือสินค้าที่คุณอาจสนใจ 
									ตามพฤติกรรมการอ่านหรือหัวข้อที่คุณค้นหา
								</p>
							</div>
						</div>

						<div class="card bg-base-200 border border-base-300">
							<div class="card-body p-6">
								<h3 class="font-bold text-lg mb-3 flex items-center gap-2">
									<Icon icon="lucide:shield" class="text-info" aria-hidden="true" />
									4. รักษาความปลอดภัย
								</h3>
								<p class="text-base-content/70 leading-relaxed">
									คุกกี้บางประเภทช่วยตรวจจับและป้องกันกิจกรรมที่น่าสงสัย 
									เช่น การพยายามเข้าถึงระบบโดยไม่ได้รับอนุญาต
								</p>
							</div>
						</div>
					</div>
				</section>

				<!-- Types of Cookies -->
				<section class="mb-12" id="types" aria-labelledby="types-heading">
					<h2 id="types-heading" class="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
						<Icon icon="lucide:layers" class="text-warning" aria-hidden="true" />
						ประเภทของคุกกี้
					</h2>
					<div class="overflow-x-auto">
						<table class="table table-zebra w-full">
							<thead>
								<tr>
									<th>ประเภท</th>
									<th>รายละเอียด</th>
									<th class="text-center">จำเป็น</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td class="font-bold">คุกกี้ที่จำเป็น</td>
									<td>ใช้สำหรับการทำงานพื้นฐานของเว็บไซต์ ไม่สามารถปิดได้</td>
									<td class="text-center">
										<div class="badge badge-success badge-sm">ใช่</div>
									</td>
								</tr>
								<tr>
									<td class="font-bold">คุกกี้วิเคราะห์</td>
									<td>ช่วยวิเคราะห์การใช้งานเว็บไซต์ (Google Analytics)</td>
									<td class="text-center">
										<div class="badge badge-ghost badge-sm">ไม่</div>
									</td>
								</tr>
								<tr>
									<td class="font-bold">คุกกี้การทำงาน</td>
									<td>จดจำการตั้งค่าและความชอบของคุณ</td>
									<td class="text-center">
										<div class="badge badge-ghost badge-sm">ไม่</div>
									</td>
								</tr>
								<tr>
									<td class="font-bold">คุกกี้โฆษณา</td>
									<td>แสดงโฆษณาและเนื้อหาที่เกี่ยวข้องกับความสนใจของคุณ</td>
									<td class="text-center">
										<div class="badge badge-ghost badge-sm">ไม่</div>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				<!-- Third Party -->
				<section class="mb-12" id="third-party" aria-labelledby="third-party-heading">
					<h2 id="third-party-heading" class="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
						<Icon icon="lucide:users" class="text-primary" aria-hidden="true" />
						คุกกี้จากบุคคลภายนอก
					</h2>
					<p class="text-base-content/80 leading-relaxed mb-6">
						นอกจากคุกกี้ของเราแล้ว เรายังใช้บริการจากบุคคลภายนอก ซึ่งอาจมีการจัดเก็บคุกกี้ของตนเอง เช่น:
					</p>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div class="flex gap-3 items-start p-4 bg-base-200 rounded-xl border border-base-300">
							<Icon icon="lucide:bar-chart" class="text-xl text-primary mt-1 shrink-0" aria-hidden="true" />
							<div>
								<strong class="block mb-1">Google Analytics</strong>
								<span class="text-sm text-base-content/70">วิเคราะห์สtatistics การเข้าชม</span>
							</div>
						</div>
						<div class="flex gap-3 items-start p-4 bg-base-200 rounded-xl border border-base-300">
							<Icon icon="lucide:share-2" class="text-xl text-secondary mt-1 shrink-0" aria-hidden="true" />
							<div>
								<strong class="block mb-1">โซเชียลมีเดีย</strong>
								<span class="text-sm text-base-content/70">Facebook, Twitter, Instagram</span>
							</div>
						</div>
						<div class="flex gap-3 items-start p-4 bg-base-200 rounded-xl border border-base-300">
							<Icon icon="lucide:video" class="text-xl text-accent mt-1 shrink-0" aria-hidden="true" />
							<div>
								<strong class="block mb-1">YouTube</strong>
								<span class="text-sm text-base-content/70">สำหรับวิดีโอรีวิวที่ฝังไว้</span>
							</div>
						</div>
						<div class="flex gap-3 items-start p-4 bg-base-200 rounded-xl border border-base-300">
							<Icon icon="lucide:megaphone" class="text-xl text-warning mt-1 shrink-0" aria-hidden="true" />
							<div>
								<strong class="block mb-1">Google AdSense</strong>
								<span class="text-sm text-base-content/70">แพลตฟอร์มโฆษณา</span>
							</div>
						</div>
					</div>
				</section>

				<!-- Manage Cookies -->
				<section class="mb-12" id="manage" aria-labelledby="manage-heading">
					<h2 id="manage-heading" class="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
						<Icon icon="lucide:settings" class="text-info" aria-hidden="true" />
						จัดการคุกกี้ได้อย่างไร?
					</h2>
					<p class="text-base-content/80 leading-relaxed mb-6">
						คุณสามารถควบคุมและจัดการคุกกี้ได้ผ่านการตั้งค่าเบราว์เซอร์ของคุณ 
						โดยส่วนใหญ่จะอนุญาตให้คุณปฏิเสธคุกกี้ทั้งหมดหรือบางส่วนได้ อย่างไรก็ตาม 
						การปิดคุกกี้อาจทำให้คุณไม่สามารถใช้งานฟีเจอร์บางอย่างของเว็บไซต์ได้อย่างเต็มประสิทธิภาพ
					</p>

					<div class="alert alert-warning">
						<Icon icon="lucide:alert-triangle" aria-hidden="true" />
						<div class="text-sm">
							<strong class="block mb-1">หมายเหตุ:</strong>
							<p>การลบหรือปิดคุกกี้อาจส่งผลต่อการทำงานของเว็บไซต์ เช่น ไม่สามารถจำการตั้งค่า หรือไม่แสดงเนื้อหาที่เหมาะสม</p>
						</div>
					</div>

					<div class="mt-6">
						<h3 class="font-bold text-lg mb-4">วิธีจัดการคุกกี้ในเบราว์เซอร์ยอดนิยม:</h3>
						<ul class="space-y-2 text-base-content/80" role="list">
							<li class="flex gap-2 items-center">
								<Icon icon="lucide:chevron-right" class="text-primary shrink-0" aria-hidden="true" />
								<a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" class="link link-hover">
									Google Chrome
								</a>
							</li>
							<li class="flex gap-2 items-center">
								<Icon icon="lucide:chevron-right" class="text-primary shrink-0" aria-hidden="true" />
								<a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" class="link link-hover">
									Mozilla Firefox
								</a>
							</li>
							<li class="flex gap-2 items-center">
								<Icon icon="lucide:chevron-right" class="text-primary shrink-0" aria-hidden="true" />
								<a href="https://support.apple.com/en-us/HT201265" target="_blank" rel="noopener noreferrer" class="link link-hover">
									Safari
								</a>
							</li>
							<li class="flex gap-2 items-center">
								<Icon icon="lucide:chevron-right" class="text-primary shrink-0" aria-hidden="true" />
								<a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" class="link link-hover">
									Microsoft Edge
								</a>
							</li>
						</ul>
					</div>
				</section>

				<!-- Changes to Policy -->
				<section class="mb-12" id="changes" aria-labelledby="changes-heading">
					<h2 id="changes-heading" class="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
						<Icon icon="lucide:refresh-cw" class="text-secondary" aria-hidden="true" />
						การเปลี่ยนแปลงนโยบาย
					</h2>
					<p class="text-base-content/80 leading-relaxed">
						เราอาจปรับปรุงนโยบายคุกกี้นี้เป็นครั้งคราว เพื่อให้สอดคล้องกับการเปลี่ยนแปลงของเว็บไซต์ 
						หรือกฎหมายที่เกี่ยวข้อง เราขอแนะนำให้คุณตรวจสอบหน้านี้เป็นระยะเพื่อรับทราบข้อมูลล่าสุด
					</p>
				</section>

			</article>

			<!-- Contact Section -->
			<section class="bg-base-200 rounded-3xl p-8 md:p-12 text-center" aria-labelledby="contact-heading">
				<Icon icon="lucide:message-circle" class="text-5xl mx-auto mb-4 text-primary" aria-hidden="true" />
				<h2 id="contact-heading" class="text-2xl md:text-3xl font-bold mb-4">มีคำถามเพิ่มเติม?</h2>
				<p class="text-base-content/70 mb-6 max-w-2xl mx-auto leading-relaxed">
					หากคุณมีข้อสงสัยเกี่ยวกับนโยบายคุกกี้ของเรา หรือต้องการข้อมูลเพิ่มเติม 
					สามารถติดต่อเราได้ทุกเมื่อ
				</p>
				<div class="flex flex-wrap justify-center gap-3">
					<a href="/contact" class="btn btn-primary gap-2" data-sveltekit-preload-data="hover">
						<Icon icon="lucide:mail" aria-hidden="true" />
						ติดต่อเรา
					</a>
					<a href="/legal" class="btn btn-outline gap-2" data-sveltekit-preload-data="hover">
						<Icon icon="lucide:shield" aria-hidden="true" />
						นโยบายความเป็นส่วนตัว
					</a>
				</div>
			</section>

		</div>
	</div>
</div>