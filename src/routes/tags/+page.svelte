<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';

	// รับข้อมูลจาก +page.ts ผ่าน data prop
	let { data } = $props();

	// State สำหรับการค้นหาและจำนวนการแสดงผล
	let searchQuery = $state("");
	let visibleLimit = $state(12);
	let selectedCategory = $state("ทั้งหมด");

	// ดึงหมวดหมู่ที่ไม่ซ้ำกัน
	let categories = $derived(["ทั้งหมด", ...new Set(data.tags.map((tag: any) => tag.category))]);

	// กรองข้อมูลจาก data.tags โดยค้นหาได้ทั้งชื่อและหมวดหมู่
	let filteredTags = $derived(
		data.tags.filter((tag: any) => {
			const matchesSearch = tag.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				tag.category.toLowerCase().includes(searchQuery.toLowerCase());
			const matchesCategory = selectedCategory === "ทั้งหมด" || tag.category === selectedCategory;
			return matchesSearch && matchesCategory;
		})
	);

	// ตัดข้อมูลเพื่อทำ Load More
	let displayTags = $derived(filteredTags.slice(0, visibleLimit));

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
		"@type": "CollectionPage",
		"name": "ป้ายกำกับและหมวดหมู่ทั้งหมด | KONGDED",
		"description": "สำรวจบทความรีวิวของเด็ดตามป้ายกำกับและหมวดหมู่ที่คุณสนใจ ทั้ง Gadget, เทคโนโลยี, ของใช้ในบ้าน, Lifestyle และอื่นๆ อีกมากมาย",
		"url": "https://kongded.com/tags",
		"numberOfItems": data.tags.length,
		"mainEntity": {
			"@type": "ItemList",
			"itemListElement": data.tags.slice(0, 20).map((tag: any, index: number) => ({
				"@type": "ListItem",
				"position": index + 1,
				"item": {
					"@type": "Thing",
					"name": tag.name,
					"url": `https://kongded.com/tags/${tag.slug}`
				}
			}))
		}
	});
</script>

<svelte:head>
	<title>ป้ายกำกับและหมวดหมู่ทั้งหมด | KONGDED - ของเด็ด รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content="สำรวจบทความรีวิวของเด็ดตามป้ายกำกับและหมวดหมู่ที่คุณสนใจ ทั้ง Gadget, เทคโนโลยี, ของใช้ในบ้าน, Lifestyle และอื่นๆ อีกมากมาย" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:title" content="ป้ายกำกับและหมวดหมู่ทั้งหมด | KONGDED" />
	<meta property="og:description" content="สำรวจบทความรีวิวของเด็ดตามป้ายกำกับและหมวดหมู่ที่คุณสนใจ" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	
	<!-- Twitter -->
	<meta name="twitter:title" content="ป้ายกำกับและหมวดหมู่ทั้งหมด | KONGDED" />
	<meta name="twitter:description" content="สำรวจบทความรีวิวของเด็ดตามป้ายกำกับและหมวดหมู่ที่คุณสนใจ" />
	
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
							<span class="font-medium" itemprop="name" aria-current="page">ป้ายกำกับทั้งหมด</span>
							<meta itemprop="position" content="2" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:tags" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">All Tags</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6">สำรวจหัวข้อเด็ด</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto mb-8">
					ค้นหาบทความรีวิวตามหัวข้อและหมวดหมู่ที่คุณสนใจ พร้อมข้อมูลครบถ้วนเพื่อการตัดสินใจที่ดีที่สุด
				</p>

				<!-- Search Bar -->
				<div class="relative group max-w-2xl mx-auto">
					<label for="tag-search" class="sr-only">ค้นหาหัวข้อ</label>
					<div class="absolute inset-y-0 left-4 flex items-center pointer-events-none text-base-content/40 group-focus-within:text-primary transition-colors">
						<Icon icon="lucide:search" class="text-xl" aria-hidden="true" />
					</div>
					<input 
						id="tag-search"
						type="search" 
						bind:value={searchQuery}
						placeholder="ค้นหาชื่อหัวข้อ หรือหมวดหมู่..." 
						class="input input-lg w-full pl-12 rounded-2xl bg-base-100 border-2 border-base-300 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
						aria-describedby="search-description"
					/>
					<span id="search-description" class="sr-only">
						กรอกคำค้นหาเพื่อค้นหาป้ายกำกับที่คุณสนใจ
					</span>
				</div>
			</div>
		</div>
	</section>

	<div class="container mx-auto px-6 py-12 md:py-20">
		<div class="max-w-7xl mx-auto space-y-12">
			
			<!-- Category Filter -->
			<section aria-labelledby="category-heading">
				<div class="text-center mb-8">
					<h2 id="category-heading" class="text-2xl font-bold mb-3">กรองตามหมวดหมู่</h2>
					<p class="text-base-content/60">เลือกหมวดหมู่ที่คุณสนใจเพื่อดูป้ายกำกับที่เกี่ยวข้อง</p>
				</div>

				<div class="flex flex-wrap justify-center gap-3" role="group" aria-label="กรองตามหมวดหมู่">
					{#each categories as category}
						<button
							onclick={() => selectCategory(String(category))}
							class="btn btn-sm rounded-full {selectedCategory === category ? 'btn-primary' : 'btn-outline'}"
							aria-pressed={selectedCategory === category}
							aria-label="{category === 'ทั้งหมด' ? 'แสดงป้ายกำกับทั้งหมด' : `แสดงป้ายกำกับหมวดหมู่ ${category}`}"
						>
							{category}
							{#if category !== "ทั้งหมด"}
								<span class="badge badge-sm {selectedCategory === category ? 'badge-primary-content' : ''}">
									{data.tags.filter((t: any) => t.category === category).length}
								</span>
							{/if}
						</button>
					{/each}
				</div>
			</section>

			<!-- Results Summary -->
			{#if searchQuery || selectedCategory !== "ทั้งหมด"}
				<div class="alert" role="status" aria-live="polite">
					<Icon icon="lucide:info" aria-hidden="true" />
					<div class="text-sm">
						<p>
							พบ <strong>{filteredTags.length}</strong> ป้ายกำกับ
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

			<!-- Tags Grid -->
			<section aria-label="รายการป้ายกำกับ" aria-live="polite">
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
					{#each displayTags as tag (tag.slug)}
						<article 
							itemscope 
							itemtype="https://schema.org/Thing"
						>
							<a 
								href="/tags/{tag.slug}" data-sveltekit-preload-data="hover" 
								class="card bg-base-200 hover:bg-primary hover:text-primary-content transition-all shadow hover:shadow-lg border border-base-300 hover:border-primary group h-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100"
								aria-label="ดูบทความทั้งหมดในหัวข้อ {tag.name} ({tag.count} บทความ)"
								itemprop="url"
							>
								<div class="card-body p-5">
									<div class="flex justify-between items-start gap-2">
										<h2 class="card-title text-base font-bold line-clamp-2 flex-1" itemprop="name">
											<Icon icon="lucide:hash" class="text-sm opacity-70" aria-hidden="true" />
											{tag.name}
										</h2>
										<div class="badge badge-sm badge-outline group-hover:badge-ghost whitespace-nowrap">
											{tag.count}
										</div>
									</div>
									<p class="text-xs opacity-70 italic mt-1">
										{tag.category}
									</p>
								</div>
							</a>
						</article>
					{:else}
						<div class="col-span-full py-20 text-center">
							<div class="max-w-md mx-auto space-y-4">
								<Icon icon="lucide:search-x" class="text-6xl mx-auto text-base-content/30" aria-hidden="true" />
								<div>
									<p class="text-xl font-bold mb-2">ไม่พบหัวข้อที่คุณค้นหา</p>
									<p class="text-sm text-base-content/60">
										ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่อื่น
									</p>
								</div>
								{#if searchQuery || selectedCategory !== "ทั้งหมด"}
									<button 
										onclick={() => { searchQuery = ""; selectedCategory = "ทั้งหมด"; }}
										class="btn btn-sm btn-outline"
										aria-label="ล้างตัวกรองและแสดงป้ายกำกับทั้งหมด"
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
			{#if visibleLimit < filteredTags.length}
				<div class="text-center">
					<button 
						onclick={loadMore} 
						class="btn btn-primary btn-outline px-10 gap-2 rounded-full border-2 hover:scale-105 transition-transform"
						aria-label="แสดงหัวข้อเพิ่มเติม {filteredTags.length - visibleLimit} หัวข้อ"
					>
						ดูหัวข้อเพิ่มเติม ({filteredTags.length - visibleLimit} เหลือ)
						<Icon icon="lucide:chevron-down" class="text-lg" aria-hidden="true" />
					</button>
					<p class="text-sm text-base-content/60 mt-4" role="status" aria-live="polite">
						กำลังแสดง {displayTags.length} จาก {filteredTags.length} ป้ายกำกับ
					</p>
				</div>
			{/if}

			<!-- Info Section -->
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
							พิมพ์คำที่คุณสนใจเพื่อค้นหาป้ายกำกับที่เกี่ยวข้อง
						</p>
					</div>
					<div>
						<h3 class="font-bold mb-2 flex items-center gap-2">
							<Icon icon="lucide:filter" class="text-secondary" aria-hidden="true" />
							กรองหมวดหมู่
						</h3>
						<p class="text-sm text-base-content/70">
							เลือกหมวดหมู่เพื่อจำกัดผลการค้นหาให้แคบลง
						</p>
					</div>
					<div>
						<h3 class="font-bold mb-2 flex items-center gap-2">
							<Icon icon="lucide:mouse-pointer-click" class="text-accent" aria-hidden="true" />
							คลิกดูบทความ
						</h3>
						<p class="text-sm text-base-content/70">
							คลิกที่ป้ายกำกับเพื่อดูบทความทั้งหมดในหัวข้อนั้น
						</p>
					</div>
				</div>
			</section>

		</div>
	</div>
</div>