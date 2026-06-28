<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import ContentCard from '$lib/components/ContentCard.svelte';

	interface Content {
		id: number;
		slug: string;
		title: string;
		excerpt?: string;
		thumbnail?: string;
		image: string;
		category: string;
		publishedAt?: string;
		created_at?: string;
		isFeatured: boolean;
	}

	interface PageData {
		contents: Content[];
	}

	let { data }: { data: PageData } = $props();

	// State สำหรับการค้นหาและจำนวนการแสดงผล
	let searchQuery = $state("");
	let visibleLimit = $state(12);
	let selectedCategory = $state("ทั้งหมด");
	let sortBy = $state<string>('latest');

	// ดึงหมวดหมู่ที่ไม่ซ้ำกัน
	let categories = $derived(
		["ทั้งหมด", ...Array.from(new Set(data.contents.map((content) => content.category)))]
	);

	// กรองข้อมูลจาก data.contents โดยค้นหาได้ทั้งชื่อและหมวดหมู่
	let filteredContents = $derived.by(() => {
		let filtered = data.contents.filter((content) => {
			// ค้นหาตาม title
			const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase());
			
			// กรองตามหมวดหมู่
			const matchesCategory = selectedCategory === "ทั้งหมด" || content.category === selectedCategory;
			
			return matchesSearch && matchesCategory;
		});

		// เรียงลำดับตาม sortBy
		filtered.sort((a, b) => {
			const dateA = new Date(a.publishedAt || a.created_at || 0).getTime();
			const dateB = new Date(b.publishedAt || b.created_at || 0).getTime();
			
			if (sortBy === 'latest') {
				return dateB - dateA; // ล่าสุดก่อน
			} else {
				return dateA - dateB; // เก่าสุดก่อน
			}
		});

		return filtered;
	});

	// ตัดข้อมูลเพื่อทำ Load More
	let displayContents = $derived(filteredContents.slice(0, visibleLimit));

	function loadMore() {
		visibleLimit += 12;
	}

	function selectCategory(category: string) {
		selectedCategory = category;
		visibleLimit = 12; // Reset limit เมื่อเปลี่ยนหมวดหมู่
	}

	// Reset visibleLimit เมื่อค้นหา
	$effect(() => {
		searchQuery;
		visibleLimit = 12;
	});

	// Generate structured data for SEO
	let structuredData = $derived({
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CollectionPage",
				"name": "บทความทั้งหมด - KONGDED",
				"description": "รวมบทความรีวิวและเปรียบเทียบสินค้าคุณภาพทั้งหมด อัปเดตเนื้อหาใหม่ล่าสุดอย่างต่อเนื่อง",
				"url": "https://kongded.com/content",
				"numberOfItems": data.contents.length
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
						"name": "บทความ",
						"item": "https://kongded.com/content"
					}
				]
			}
		]
	});
</script>

<svelte:head>
	<title>บทความทั้งหมด | KONGDED - รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="รวมบทความรีวิวและเปรียบเทียบสินค้าคุณภาพทั้งหมด อัปเดตเนื้อหาใหม่ล่าสุดอย่างต่อเนื่อง ค้นหาและกรองบทความได้ตามหมวดหมู่ที่คุณสนใจ" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:title" content="บทความทั้งหมด | KONGDED - รีวิวและเปรียบเทียบสินค้าคุณภาพ" />
	<meta property="og:description" content="รวมบทความรีวิวและเปรียบเทียบสินค้าคุณภาพทั้งหมด อัปเดตเนื้อหาใหม่ล่าสุดอย่างต่อเนื่อง" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	
	<!-- Twitter -->
	<meta name="twitter:title" content="บทความทั้งหมด | KONGDED" />
	<meta name="twitter:description" content="รวมบทความรีวิวและเปรียบเทียบสินค้าคุณภาพทั้งหมด" />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
	
	<!-- Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}<\/script>`}
</svelte:head>

<div class="bg-base-100 min-h-screen">
	<!-- Hero Section with Search -->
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
							<span class="font-medium" itemprop="name" aria-current="page">บทความ</span>
							<meta itemprop="position" content="2" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:newspaper" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">All Articles</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6">บทความทั้งหมด</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto mb-8">
					รวมบทความรีวิวและเปรียบเทียบสินค้าคุณภาพ ค้นหาได้ตามหัวข้อที่คุณสนใจ
				</p>

				<!-- Search Bar -->
				<div class="relative group max-w-2xl mx-auto">
					<label for="content-search" class="sr-only">ค้นหาบทความ</label>
					<div class="absolute inset-y-0 left-4 flex items-center pointer-events-none text-base-content/40 group-focus-within:text-primary transition-colors">
						<Icon icon="lucide:search" class="text-xl" aria-hidden="true" />
					</div>
					<input 
						id="content-search"
						type="search" 
						bind:value={searchQuery}
						placeholder="ค้นหาบทความจากชื่อเรื่อง..." 
						class="input input-lg w-full pl-12 rounded-2xl bg-base-100 border-2 border-base-300 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
						aria-describedby="search-description"
					/>
					<span id="search-description" class="sr-only">
						กรอกคำค้นหาเพื่อค้นหาบทความที่คุณสนใจ
					</span>
				</div>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		<div class="max-w-7xl mx-auto space-y-12">
			
			<!-- Category Filter & Sort -->
			<section aria-labelledby="filter-heading">
				<h2 id="filter-heading" class="sr-only">ตัวกรองและการเรียงลำดับ</h2>
				
				<div class="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
					<!-- Category Filter (Left) -->
					<div class="flex flex-wrap gap-2" role="group" aria-label="กรองตามหมวดหมู่">
						{#each categories as category}
							<button
								onclick={() => selectCategory(String(category))}
								class="btn btn-sm rounded-full {selectedCategory === category ? 'btn-primary' : 'btn-outline'}"
								aria-pressed={selectedCategory === category}
								aria-label="{category === 'ทั้งหมด' ? 'แสดงบทความทั้งหมด' : `แสดงบทความหมวดหมู่ ${category}`}"
							>
								{category}
								{#if category !== "ทั้งหมด"}
									<span class="badge badge-sm {selectedCategory === category ? 'badge-primary-content' : ''}">
										{data.contents.filter((c) => c.category === category).length}
									</span>
								{/if}
							</button>
						{/each}
					</div>

					<!-- Sort Options (Right) -->
					<div class="flex items-center gap-2 shrink-0">
						<Icon icon="lucide:arrow-up-down" class="text-base-content/60" aria-hidden="true" />
						<select 
							bind:value={sortBy}
							class="select select-sm select-bordered rounded-full"
							aria-label="เรียงลำดับบทความ"
						>
							<option value="latest">ล่าสุด</option>
							<option value="oldest">เก่าสุด</option>
						</select>
					</div>
				</div>
			</section>

			<!-- Results Summary -->
			{#if searchQuery || selectedCategory !== "ทั้งหมด"}
				<div class="alert" role="status" aria-live="polite">
					<Icon icon="lucide:info" aria-hidden="true" />
					<div class="text-sm">
						<p>
							พบ <strong>{filteredContents.length}</strong> บทความ
							{#if searchQuery}
								จากการค้นหา "<strong>{searchQuery}</strong>"
							{/if}
							{#if selectedCategory !== "ทั้งหมด"}
								ในหมวดหมู่ "<strong>{selectedCategory}</strong>"
							{/if}
						</p>
					</div>
				</div>
			{/if}

			<!-- Content Grid -->
			<section aria-label="รายการบทความ" aria-live="polite">
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
					{#each displayContents as content (content.slug)}
						<ContentCard {content} />
					{:else}
						<div class="col-span-full py-20 text-center">
							<div class="max-w-md mx-auto space-y-4">
								<Icon icon="lucide:search-x" class="text-6xl mx-auto text-base-content/30" aria-hidden="true" />
								<div>
									<p class="text-xl font-bold mb-2">ไม่พบบทความที่คุณค้นหา</p>
									<p class="text-sm text-base-content/60">
										ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่อื่น
									</p>
								</div>
								{#if searchQuery || selectedCategory !== "ทั้งหมด"}
									<button 
										onclick={() => { searchQuery = ""; selectedCategory = "ทั้งหมด"; }}
										class="btn btn-sm btn-outline"
										aria-label="ล้างตัวกรองและแสดงบทความทั้งหมด"
									>
										<Icon icon="lucide:x" aria-hidden="true" />
										ล้างตัวกรอง
									</button>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</section>

			<!-- Load More Button -->
			{#if visibleLimit < filteredContents.length}
				<div class="text-center">
					<button 
						onclick={loadMore} 
						class="btn btn-primary btn-outline px-10 gap-2 rounded-full border-2 hover:scale-105 transition-transform"
						aria-label="แสดงบทความเพิ่มเติม {filteredContents.length - visibleLimit} บทความ"
					>
						ดูบทความเพิ่มเติม ({filteredContents.length - visibleLimit} เหลือ)
						<Icon icon="lucide:chevron-down" class="text-lg" aria-hidden="true" />
					</button>
					<p class="text-sm text-base-content/60 mt-4" role="status" aria-live="polite">
						กำลังแสดง {displayContents.length} จาก {filteredContents.length} บทความ
					</p>
				</div>
			{:else if displayContents.length > 0}
				<div class="text-center py-8">
					<Icon icon="lucide:check-circle" class="text-5xl text-success mx-auto mb-4" aria-hidden="true" />
					<p class="text-base-content/70 font-medium">แสดงบทความครบทั้งหมดแล้ว</p>
				</div>
			{/if}

			<!-- Tips Section -->
			<section class="bg-base-200 rounded-3xl p-8 md:p-12 text-center" aria-labelledby="tips-heading">
				<Icon icon="lucide:lightbulb" class="text-5xl mx-auto mb-4 text-warning" aria-hidden="true" />
				<h2 id="tips-heading" class="text-2xl font-bold mb-4">เคล็ดลับการค้นหา</h2>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
					<div>
						<h3 class="font-bold mb-2 flex items-center gap-2">
							<Icon icon="lucide:search" class="text-primary" aria-hidden="true" />
							ใช้คำค้นหา
						</h3>
						<p class="text-sm text-base-content/70">
							พิมพ์ชื่อเรื่องหรือคำที่คุณสนใจเพื่อค้นหาบทความที่เกี่ยวข้อง
						</p>
					</div>
					<div>
						<h3 class="font-bold mb-2 flex items-center gap-2">
							<Icon icon="lucide:filter" class="text-secondary" aria-hidden="true" />
							กรองหมวดหมู่
						</h3>
						<p class="text-sm text-base-content/70">
							เลือกหมวดหมู่เพื่อจำกัดผลการค้นหาให้ตรงกับความสนใจของคุณ
						</p>
					</div>
					<div>
						<h3 class="font-bold mb-2 flex items-center gap-2">
							<Icon icon="lucide:arrow-up-down" class="text-accent" aria-hidden="true" />
							เรียงลำดับ
						</h3>
						<p class="text-sm text-base-content/70">
							เลือกเรียงจากล่าสุดหรือเก่าสุดตามที่คุณต้องการ
						</p>
					</div>
				</div>
			</section>

		</div>
	</div>

	<!-- CTA Section -->
	<section class="bg-base-200">
		<div class="container mx-auto px-6 py-12 md:py-16">
			<div class="max-w-4xl mx-auto text-center">
				<Icon icon="lucide:bell" class="text-5xl mx-auto mb-4 text-primary" aria-hidden="true" />
				<h2 class="text-2xl md:text-3xl font-bold mb-4">ไม่พลาดบทความใหม่</h2>
				<p class="text-base-content/70 max-w-2xl mx-auto mb-6">
					ติดตามเราบนโซเชียลมีเดียเพื่อรับข่าวสารและบทความรีวิวใหม่ๆ ก่อนใคร
				</p>
				<nav aria-label="ลิงก์โซเชียลมีเดีย" class="flex flex-wrap justify-center gap-3">
					<a 
						href="https://facebook.com" 
						target="_blank" 
						rel="noopener noreferrer"
						class="btn btn-sm gap-2 hover:scale-105 transition-transform"
						aria-label="ติดตามเราบน Facebook (เปิดในแท็บใหม่)"
					>
						<Icon icon="lucide:facebook" aria-hidden="true" />
						Facebook
					</a>
					<a 
						href="https://x.com" 
						target="_blank" 
						rel="noopener noreferrer"
						class="btn btn-sm gap-2 hover:scale-105 transition-transform"
						aria-label="ติดตามเราบน X (เปิดในแท็บใหม่)"
					>
						<Icon icon="ri:twitter-x-fill" aria-hidden="true" />
						X
					</a>
					<a 
						href="https://youtube.com" 
						target="_blank" 
						rel="noopener noreferrer"
						class="btn btn-sm gap-2 hover:scale-105 transition-transform"
						aria-label="Subscribe ช่อง YouTube ของเรา (เปิดในแท็บใหม่)"
					>
						<Icon icon="lucide:youtube" aria-hidden="true" />
						YouTube
					</a>
					<a 
						href="https://tiktok.com" 
						target="_blank" 
						rel="noopener noreferrer"
						class="btn btn-sm gap-2 hover:scale-105 transition-transform"
						aria-label="ติดตามเราบน TikTok (เปิดในแท็บใหม่)"
					>
						<Icon icon="ri:tiktok-fill" aria-hidden="true" />
						TikTok
					</a>
					<a 
						href="https://instagram.com" 
						target="_blank" 
						rel="noopener noreferrer"
						class="btn btn-sm gap-2 hover:scale-105 transition-transform"
						aria-label="ติดตามเราบน Instagram (เปิดในแท็บใหม่)"
					>
						<Icon icon="lucide:instagram" aria-hidden="true" />
						Instagram
					</a>
				</nav>
			</div>
		</div>
	</section>
</div>