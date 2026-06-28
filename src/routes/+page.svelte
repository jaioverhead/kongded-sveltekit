<script lang="ts">
	import Icon from '@iconify/svelte';
	import ContentCard from '$lib/components/ContentCard.svelte';
	
	interface Content {
		id: number;
		slug: string;
		title: string;
		thumbnail?: string;
		image: string;
		category: string;
		publishedAt?: string;
		created_at?: string;
		isFeatured: boolean;
	}

	interface PageData {
		contents: Content[];
		categories?: any[];
		tags?: any[];
	}
	
	let { data }: { data: PageData } = $props();

	// แยกบทความที่เป็น Featured สำหรับส่วนบนสุด
	let featuredPosts = $derived(data.contents.filter((post) => post.isFeatured));
	
	// บทความล่าสุดสำหรับส่วนท้าย
	let latestPosts = $derived(data.contents.slice(0, 12));

	// หมวดหมู่ยอดนิยม (top 6)
	let topCategories = $derived(
		data?.categories ? data.categories.slice(0, 6) : []
	);

	// Carousel state
	let currentSlide = $state(0);
	const totalSlides = $derived(Math.max(1, Math.ceil(featuredPosts.length / 3)));
	
	// Get visible posts for current slide
	const visiblePosts = $derived(
		featuredPosts.slice(currentSlide * 3, currentSlide * 3 + 3)
	);

	function nextSlide() {
		if (currentSlide < totalSlides - 1) {
			currentSlide = currentSlide + 1;
		} else {
			currentSlide = 0;
		}
	}

	function prevSlide() {
		if (currentSlide > 0) {
			currentSlide = currentSlide - 1;
		} else {
			currentSlide = totalSlides - 1;
		}
	}

	// Generate structured data for SEO
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"name": "KONGDED",
		"description": "รวมรีวิวของเด็ดและไอเทมที่คุณต้องมี - เปรียบเทียบสินค้าคุณภาพ วิเคราะห์เจาะลึก",
		"url": "https://kongded.com",
		"potentialAction": {
			"@type": "SearchAction",
			"target": "https://kongded.com/search?q={search_term_string}",
			"query-input": "required name=search_term_string"
		}
	};
</script>

<svelte:head>
	<title>KONGDED - ของเด็ด รวมรีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="รวมรีวิวของเด็ดและไอเทมที่คุณต้องมี เปรียบเทียบสินค้าคุณภาพ วิเคราะห์เจาะลึก พร้อมแนะนำดีลดีจาก Shopee และ Lazada" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content="KONGDED - ของเด็ด รวมรีวิวและเปรียบเทียบสินค้าคุณภาพ" />
	<meta property="og:description" content="รวมรีวิวของเด็ดและไอเทมที่คุณต้องมี เปรียบเทียบสินค้าคุณภาพ วิเคราะห์เจาะลึก" />
	<meta property="og:url" content="https://kongded.com" />
	
	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="KONGDED - ของเด็ด รวมรีวิวและเปรียบเทียบสินค้าคุณภาพ" />
	<meta name="twitter:description" content="รวมรีวิวของเด็ดและไอเทมที่คุณต้องมี" />
	
	<!-- Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}<\/script>`}
</svelte:head>

<div class="bg-base-100 min-h-screen">
	
	<!-- Hero Section -->
	<section class="bg-base-200">
		<div class="container mx-auto px-6 py-16 md:py-24">
			<div class="text-center max-w-3xl mx-auto">
				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:home" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">Home</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6">
					ยินดีต้อนรับสู่ KONGDED
				</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto">
					รวมรีวิวของเด็ดและไอเทมที่คุณต้องมี เปรียบเทียบสินค้าคุณภาพ วิเคราะห์เจาะลึก 
					พร้อมแนะนำดีลดีที่คุ้มค่า
				</p>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		<div class="max-w-7xl mx-auto space-y-16">

			<!-- Featured Section -->
			<section aria-labelledby="featured-heading">
				<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
					<div class="flex items-center gap-2">
						<Icon icon="lucide:sparkles" class="text-primary text-2xl" aria-hidden="true" />
						<h2 id="featured-heading" class="text-2xl md:text-3xl font-bold">บทความแนะนำ</h2>
					</div>
					
					<!-- Desktop Navigation -->
					<div class="hidden md:flex gap-2">
						<button 
							onclick={prevSlide}
							class="btn btn-circle btn-sm shadow-lg hover:scale-110 transition-transform"
							aria-label="ดูบทความก่อนหน้า"
						>
							<Icon icon="lucide:chevron-left" class="text-xl" aria-hidden="true" />
						</button>
						<button 
							onclick={nextSlide}
							class="btn btn-circle btn-sm shadow-lg hover:scale-110 transition-transform"
							aria-label="ดูบทความถัดไป"
						>
							<Icon icon="lucide:chevron-right" class="text-xl" aria-hidden="true" />
						</button>
					</div>
				</div>
				
				<!-- Carousel Container -->
				<div class="overflow-hidden">
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
						{#each visiblePosts as post, index (post.slug)}
							<article 
								class="card bg-base-100 shadow hover:shadow-xl border border-base-300 hover:border-primary transition-all group"
								itemscope 
								itemtype="https://schema.org/Article"
							>
								<figure class="aspect-video overflow-hidden relative">
									<a 
										href="/content/{post.slug}" 
										class="block w-full h-full"
										aria-label="อ่านบทความ: {post.title}"
										data-sveltekit-preload-data="hover"
									>
										<img 
											src={post.thumbnail} 
											alt={post.title}
											itemprop="image"
											class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
											fetchpriority={index < 3 ? "high" : "auto"}
											loading="eager"
										/>
										<div class="absolute top-3 left-3">
											<span class="badge badge-primary badge-sm">{post.category}</span>
										</div>
									</a>
								</figure>
								<div class="card-body p-6">
									<div class="flex justify-between items-center mb-3">
										<div class="flex items-center gap-1 text-amber-700 dark:text-amber-400 text-sm">
											<Icon icon="mingcute:star-fill" class="h-4 w-4" aria-hidden="true" />
											<span class="font-extrabold">แนะนำ</span>
										</div>
										<time 
											datetime={post.publishedAt}
											itemprop="datePublished"
											class="text-xs text-gray-600 dark:text-gray-400"
										>
											{new Date(post.publishedAt || post.created_at || 0).toLocaleDateString('th-TH', {
												year: 'numeric',
												month: 'short',
												day: 'numeric'
											})}
										</time>
									</div>
									<h3 class="card-title text-lg leading-tight">
										<a 
											href="/content/{post.slug}"
											itemprop="headline url"
											class="hover:text-primary transition-colors line-clamp-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 rounded-sm"
											data-sveltekit-preload-data="hover"
										>
											{post.title}
										</a>
									</h3>
								</div>
							</article>
						{/each}
					</div>
				</div>

				<!-- Mobile/Tablet Navigation -->
				<div class="flex md:hidden justify-center gap-2 mt-6">
					<button 
						onclick={prevSlide}
						class="btn btn-circle btn-sm shadow-lg hover:scale-110 transition-transform"
						aria-label="ดูบทความก่อนหน้า"
					>
						<Icon icon="lucide:chevron-left" class="text-xl" aria-hidden="true" />
					</button>
					<button 
						onclick={nextSlide}
						class="btn btn-circle btn-sm shadow-lg hover:scale-110 transition-transform"
						aria-label="ดูบทความถัดไป"
					>
						<Icon icon="lucide:chevron-right" class="text-xl" aria-hidden="true" />
					</button>
				</div>
			</section>

			<!-- Categories Section -->
			{#if topCategories.length > 0}
				<section aria-labelledby="categories-heading">
					<div class="flex justify-between items-end mb-8 pb-4 border-b-2 border-base-300">
						<div>
							<h2 id="categories-heading" class="text-2xl md:text-3xl font-bold mb-2">หมวดหมู่ยอดนิยม</h2>
							<p class="text-base-content/60 text-sm">สำรวจบทความตามหมวดหมู่ที่คุณสนใจ</p>
						</div>
						<a 
							href="/categories" 
							class="btn btn-ghost btn-sm text-primary gap-2"
							aria-label="ดูหมวดหมู่ทั้งหมด"
							data-sveltekit-preload-data="hover"
						>
							ดูทั้งหมด
							<Icon icon="lucide:arrow-right" aria-hidden="true" />
						</a>
					</div>

					<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
						{#each topCategories as category}
							<a 
								href="/categories/{category.slug}" 
								class="card bg-base-200 hover:bg-primary hover:text-primary-content transition-all shadow hover:shadow-lg border border-base-300 hover:border-primary group"
								data-sveltekit-preload-data="hover"
							>
								<div class="card-body p-5 items-center text-center">
									<Icon icon={category.icon} class="text-4xl mb-2 text-primary group-hover:text-primary-content transition-colors" aria-hidden="true" />
									<h3 class="font-bold text-sm">{category.name}</h3>
									{#if category.count}
										<div class="badge badge-sm badge-outline group-hover:badge-ghost mt-2">
											{category.count}
										</div>
									{/if}
								</div>
							</a>
						{/each}
					</div>
				</section>
			{/if}

			<!-- Affiliate Banner Section -->
			<section aria-labelledby="deals-heading">
				<div class="bg-linear-to-br from-primary to-secondary rounded-3xl p-8 md:p-12 overflow-hidden relative shadow-2xl">
					<div class="absolute right-0 top-0 opacity-10 -rotate-12 translate-x-1/4 -translate-y-1/4">
						<Icon icon="lucide:shopping-cart" class="text-[200px]" aria-hidden="true" />
					</div>

					<div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
						<div class="text-primary-content text-center md:text-left">
							<h2 id="deals-heading" class="text-3xl md:text-5xl font-bold mb-4">แจกพิกัดของเด็ด!</h2>
							<p class="text-lg opacity-90 max-w-xl">
								รวมดีลดี ส่วนลดปังๆ จากร้านค้าชั้นนำที่ทีมงานคัดมาให้แล้ว
							</p>
						</div>
						
						<nav aria-label="ลิงก์ไปยังแพลตฟอร์มช้อปปิ้ง">
							<div class="flex flex-wrap justify-center gap-4">
								<a 
									href="https://shopee.co.th" 
									target="_blank" 
									rel="noopener noreferrer"
									class="btn btn-lg bg-white text-orange-600 hover:bg-orange-50 border-none gap-3 shadow-xl hover:scale-105 transition-all"
									aria-label="ไปที่ Shopee (เปิดในแท็บใหม่)"
								>
									<Icon icon="simple-icons:shopee" class="text-2xl" aria-hidden="true" />
									Shopee
								</a>
								<a 
									href="https://www.lazada.co.th" 
									target="_blank" 
									rel="noopener noreferrer"
									class="btn btn-lg bg-white text-blue-700 hover:bg-blue-50 border-none gap-3 shadow-xl hover:scale-105 transition-all"
									aria-label="ไปที่ Lazada (เปิดในแท็บใหม่)"
								>
									<Icon icon="arcticons:lazada" class="text-2xl" aria-hidden="true" />
									Lazada
								</a>
							</div>
						</nav>
					</div>
				</div>
			</section>

			<!-- Latest Articles Section -->
			<section aria-labelledby="latest-heading">
				<div class="flex justify-between items-end mb-8 pb-4 border-b-2 border-base-300">
					<div>
						<h2 id="latest-heading" class="text-2xl md:text-3xl font-bold mb-2">บทความล่าสุด</h2>
						<p class="text-base-content/60 text-sm">อัปเดตเนื้อหาใหม่ล่าสุดจากทีมงาน</p>
					</div>
					<a 
						href="/content" 
						class="btn btn-ghost btn-sm text-primary gap-2"
						aria-label="ดูบทความทั้งหมด"
						data-sveltekit-preload-data="hover"
					>
						ดูทั้งหมด
						<Icon icon="lucide:arrow-right" aria-hidden="true" />
					</a>
				</div>

				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
					{#each latestPosts as content (content.slug)}
						<ContentCard {content} />
					{/each}
				</div>
			</section>

			<!-- Newsletter/CTA Section -->
			<section class="bg-base-200 rounded-3xl p-8 md:p-16 text-center">
				<div class="max-w-2xl mx-auto">
					<Icon icon="lucide:bell" class="text-5xl mx-auto mb-6 text-primary" aria-hidden="true" />
					<h2 class="text-3xl md:text-4xl font-bold mb-4">ไม่พลาดทุกของเด็ด</h2>
					<p class="text-base-content/70 mb-8 text-lg">
						ติดตามเราบนโซเชียลมีเดียเพื่อรับข่าวสารและบทความรีวิวใหม่ๆ ก่อนใคร
					</p>
					
					<div class="flex flex-wrap justify-center gap-4">
						<a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="btn btn-circle btn-outline hover:bg-blue-600 hover:border-blue-600" aria-label="Facebook">
							<Icon icon="lucide:facebook" class="text-xl" />
						</a>
						<a href="https://x.com" target="_blank" rel="noopener noreferrer" class="btn btn-circle btn-outline hover:bg-black hover:border-black" aria-label="X">
							<Icon icon="ri:twitter-x-fill" class="text-xl" />
						</a>
						<a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="btn btn-circle btn-outline hover:bg-red-600 hover:border-red-600" aria-label="YouTube">
							<Icon icon="lucide:youtube" class="text-xl" />
						</a>
						<a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="btn btn-circle btn-outline hover:bg-black hover:border-black" aria-label="TikTok">
							<Icon icon="ri:tiktok-fill" class="text-xl" />
						</a>
						<a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="btn btn-circle btn-outline hover:bg-pink-600 hover:border-pink-600" aria-label="Instagram">
							<Icon icon="lucide:instagram" class="text-xl" />
						</a>
					</div>
				</div>
			</section>

		</div>
	</div>
</div>