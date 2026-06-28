<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import { onMount } from 'svelte';

	// กำหนด Interface เพื่อความชัดเจนและลดการ Casting
	interface Category {
		id: number;
		name: string;
		slug: string;
		description: string;
		icon: string;
		count?: number; // จำนวนบทความในหมวดหมู่ (ถ้ามี)
	}

	let allCategories = $state<Category[]>([]);
	let searchQuery = $state("");
	let visibleLimit = $state(12);
	let isLoading = $state(true);

	onMount(async () => {
		try {
			const res = await fetch('/api/categories');
			allCategories = await res.json();
		} catch (e) {
			console.error("Failed to fetch categories", e);
		} finally {
			isLoading = false;
		}
	});

	let filteredCategories = $derived(
		allCategories.filter(cat => 
			cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			cat.description.toLowerCase().includes(searchQuery.toLowerCase())
		)
	);

	let displayCategories = $derived(filteredCategories.slice(0, visibleLimit));

	// นับจำนวนบทความทั้งหมด
	let totalCount = $derived(allCategories.reduce((sum, cat) => sum + (cat.count || 0), 0));

	function loadMore() {
		visibleLimit += 12;
	}

	// Reset visibleLimit เมื่อค้นหา
	$effect(() => {
		searchQuery;
		visibleLimit = 12;
	});

	// Generate structured data for SEO
	let structuredData = $derived({
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		"name": "หมวดหมู่ทั้งหมด | KONGDED",
		"description": "สำรวจบทความรีวิวจาก KONGDED แบ่งตามหมวดหมู่ต่างๆ ทั้ง Gadget, เทคโนโลยี, ของใช้ในบ้าน, Lifestyle และอื่นๆ อีกมากมาย",
		"url": "https://kongded.com/categories",
		"numberOfItems": allCategories.length,
		"mainEntity": {
			"@type": "ItemList",
			"itemListElement": allCategories.slice(0, 20).map((cat, index) => ({
				"@type": "ListItem",
				"position": index + 1,
				"item": {
					"@type": "Thing",
					"name": cat.name,
					"description": cat.description,
					"url": `https://kongded.com/categories/${cat.slug}`
				}
			}))
		}
	});
</script>

<svelte:head>
	<title>หมวดหมู่ทั้งหมด | KONGDED - ของเด็ด รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="สำรวจบทความรีวิวจาก KONGDED แบ่งตามหมวดหมู่ต่างๆ ทั้ง Gadget, เทคโนโลยี, ของใช้ในบ้าน, Lifestyle และอื่นๆ อีกมากมาย - ค้นหาสินค้าที่คุณสนใจได้ง่ายขึ้น" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:title" content="หมวดหมู่ทั้งหมด | KONGDED" />
	<meta property="og:description" content="สำรวจบทความรีวิวจาก KONGDED แบ่งตามหมวดหมู่ต่างๆ ทั้ง Gadget, เทคโนโลยี, ของใช้ในบ้าน, Lifestyle" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	
	<!-- Twitter -->
	<meta name="twitter:title" content="หมวดหมู่ทั้งหมด | KONGDED" />
	<meta name="twitter:description" content="สำรวจบทความรีวิวจาก KONGDED แบ่งตามหมวดหมู่ต่างๆ" />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
	
	<!-- Structured Data -->
	{#if !isLoading}
		{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
	{/if}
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
							<span class="font-medium" itemprop="name" aria-current="page">หมวดหมู่ทั้งหมด</span>
							<meta itemprop="position" content="2" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:folder-open" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">All Categories</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6">หมวดหมู่ทั้งหมด</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto mb-8">
					เลือกดูบทความรีวิวตามหมวดหมู่ที่คุณสนใจ เพื่อค้นหาของเด็ดที่ตอบโจทย์คุณได้ง่ายขึ้น
				</p>

				<!-- Search Bar -->
				<div class="relative group max-w-2xl mx-auto">
					<label for="category-search" class="sr-only">ค้นหาหมวดหมู่</label>
					<div class="absolute inset-y-0 left-4 flex items-center pointer-events-none text-base-content/40 group-focus-within:text-primary transition-colors">
						<Icon icon="lucide:search" class="text-xl" aria-hidden="true" />
					</div>
					<input 
						id="category-search"
						type="search" 
						bind:value={searchQuery}
						placeholder="ค้นหาหมวดหมู่ที่คุณสนใจ..." 
						class="input input-lg w-full pl-12 rounded-2xl bg-base-100 border-2 border-base-300 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
						aria-describedby="search-description"
					/>
					<span id="search-description" class="sr-only">
						กรอกคำค้นหาเพื่อค้นหาหมวดหมู่ที่คุณสนใจ
					</span>
				</div>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		<div class="max-w-7xl mx-auto space-y-12">

			<!-- Loading State -->
			{#if isLoading}
				<div class="flex flex-col items-center justify-center py-20" role="status" aria-live="polite">
					<span class="loading loading-dots loading-lg text-primary"></span>
					<p class="text-base-content/60 mt-4">กำลังโหลดหมวดหมู่...</p>
					<span class="sr-only">กำลังโหลดข้อมูลหมวดหมู่</span>
				</div>
			{:else}
				
				<!-- Results Summary -->
				{#if searchQuery}
					<div class="alert" role="status" aria-live="polite">
						<Icon icon="lucide:info" aria-hidden="true" />
						<div class="text-sm">
							<p>
								พบ <strong>{filteredCategories.length}</strong> หมวดหมู่
								จากการค้นหา "<strong>{searchQuery}</strong>"
							</p>
						</div>
					</div>
				{/if}

				<!-- Categories Grid -->
				<section aria-label="รายการหมวดหมู่" aria-live="polite">
					<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
						{#each displayCategories as category (category.slug)}
							<article 
								itemscope 
								itemtype="https://schema.org/Thing"
							>
								<a 
									href="/categories/{category.slug}" 
									class="card bg-base-200 hover:bg-primary hover:text-primary-content transition-all shadow hover:shadow-xl border border-base-300 hover:border-primary group h-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100"
									aria-label="ดูบทความทั้งหมดในหมวดหมู่ {category.name}{category.count !== undefined ? ` (${category.count} บทความ)` : ''}"
									itemprop="url"
									data-sveltekit-preload-data="hover"
								>
									<div class="card-body p-6 items-center text-center">
										<div class="w-16 h-16 bg-primary/10 group-hover:bg-primary-content/20 rounded-2xl flex items-center justify-center mb-4 transition-colors">
											<Icon icon={category.icon} class="text-4xl text-primary group-hover:text-primary-content transition-colors" aria-hidden="true" />
										</div>
										<h2 class="card-title text-lg font-bold mb-2" itemprop="name">
											{category.name}
										</h2>
										<p class="text-sm opacity-70 leading-relaxed line-clamp-2" itemprop="description">
											{category.description}
										</p>
										{#if category.count !== undefined}
											<div class="badge badge-sm badge-outline group-hover:badge-ghost mt-3">
												{category.count} บทความ
											</div>
										{/if}
									</div>
								</a>
							</article>
						{:else}
							<div class="col-span-full py-20 text-center">
								<div class="max-w-md mx-auto space-y-4">
									<Icon icon="lucide:search-x" class="text-6xl mx-auto text-base-content/30" aria-hidden="true" />
									<div>
										<p class="text-xl font-bold mb-2">ไม่พบหมวดหมู่ที่คุณค้นหา</p>
										<p class="text-sm text-base-content/60">
											ลองเปลี่ยนคำค้นหาหรือดูหมวดหมู่ทั้งหมด
										</p>
									</div>
									{#if searchQuery}
										<button 
											onclick={() => searchQuery = ""}
											class="btn btn-sm btn-outline"
											aria-label="ล้างการค้นหาและแสดงหมวดหมู่ทั้งหมด"
										>
											<Icon icon="lucide:x" aria-hidden="true" />
											ล้างการค้นหา
										</button>
									{/if}
								</div>
							</div>
						{/each}
					</div>
				</section>

				<!-- Load More Button -->
				{#if visibleLimit < filteredCategories.length}
					<div class="text-center">
						<button 
							onclick={loadMore} 
							class="btn btn-primary btn-outline px-10 gap-2 rounded-full border-2 hover:scale-105 transition-transform"
							aria-label="แสดงหมวดหมู่เพิ่มเติม {filteredCategories.length - visibleLimit} หมวดหมู่"
						>
							ดูหมวดหมู่เพิ่มเติม ({filteredCategories.length - visibleLimit} เหลือ)
							<Icon icon="lucide:chevron-down" class="text-lg" aria-hidden="true" />
						</button>
						<p class="text-sm text-base-content/60 mt-4" role="status" aria-live="polite">
							กำลังแสดง {displayCategories.length} จาก {filteredCategories.length} หมวดหมู่
						</p>
					</div>
				{/if}

				<!-- Popular Categories Section (ถ้ามีข้อมูล count) -->
				{#if allCategories.some(cat => cat.count !== undefined) && !searchQuery}
					<section class="bg-base-200 rounded-3xl p-8 md:p-12" aria-labelledby="popular-heading">
						<div class="text-center mb-8">
							<h2 id="popular-heading" class="text-2xl md:text-3xl font-bold mb-3">หมวดหมู่ยอดนิยม</h2>
							<p class="text-base-content/60">หมวดหมู่ที่มีบทความมากที่สุด</p>
						</div>
						
						<div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
							{#each allCategories
								.filter(cat => cat.count !== undefined)
								.sort((a, b) => (b.count || 0) - (a.count || 0))
								.slice(0, 3) as topCat (topCat.slug)}
								<a 
									href="/categories/{topCat.slug}"
									class="card bg-base-100 border-2 border-primary/20 hover:border-primary hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-200"
									aria-label="ดูบทความทั้งหมดในหมวดหมู่ {topCat.name} ({topCat.count} บทความ)"
								>
									<div class="card-body items-center text-center p-6">
										<Icon icon={topCat.icon} class="text-5xl text-primary mb-2" aria-hidden="true" />
										<h3 class="font-bold text-lg">{topCat.name}</h3>
										<div class="badge badge-primary badge-lg">
											{topCat.count} บทความ
										</div>
									</div>
								</a>
							{/each}
						</div>
					</section>
				{/if}

				<!-- Info Section -->
				<section class="bg-base-200 rounded-3xl p-8 md:p-12 text-center" aria-labelledby="info-heading">
					<Icon icon="lucide:compass" class="text-5xl mx-auto mb-4 text-primary" aria-hidden="true" />
					<h2 id="info-heading" class="text-2xl font-bold mb-4">วิธีใช้งานหมวดหมู่</h2>
					<div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
						<div>
							<h3 class="font-bold mb-2 flex items-center gap-2">
								<Icon icon="lucide:mouse-pointer-click" class="text-primary" aria-hidden="true" />
								เลือกหมวดหมู่
							</h3>
							<p class="text-sm text-base-content/70">
								คลิกที่หมวดหมู่ที่สนใจเพื่อดูบทความรีวิวทั้งหมดในหมวดหมู่นั้น
							</p>
						</div>
						<div>
							<h3 class="font-bold mb-2 flex items-center gap-2">
								<Icon icon="lucide:filter" class="text-secondary" aria-hidden="true" />
								กรองหมวดหมู่
							</h3>
							<p class="text-sm text-base-content/70">
								ใช้ช่องค้นหาเพื่อกรองหมวดหมู่ที่คุณต้องการได้ง่ายและรวดเร็ว
							</p>
						</div>
						<div>
							<h3 class="font-bold mb-2 flex items-center gap-2">
								<Icon icon="lucide:newspaper" class="text-accent" aria-hidden="true" />
								คลิกดูบทความ
							</h3>
							<p class="text-sm text-base-content/70">
								คลิกที่หมวดหมู่เพื่อดูบทความทั้งหมดในหัวข้อนั้น
							</p>
						</div>
					</div>
				</section>

			{/if}

		</div>
	</div>
</div>