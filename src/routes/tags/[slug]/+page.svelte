<script lang="ts">
	import { page } from '$app/state';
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

	interface TagInfo {
		slug: string;
		name: string;
		description?: string;
		totalContents: number;
	}

	interface PageData {
		contents: Content[];
		tagInfo: TagInfo;
	}

	let { data }: { data: PageData } = $props();
	
	// State สำหรับการกรองและเรียงลำดับ
	let searchQuery = $state("");
	let sortBy = $state("latest"); // latest, oldest
	let displayCount = $state(12); // จำนวนบทความที่แสดงต่อหน้า
	const itemsPerPage = 12;
	
	// กรองและเรียงลำดับบทความ
	const filteredContents = $derived.by(() => {
		let filtered = data.contents.filter((post) => {
			const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
			return matchesSearch;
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
	
	// บทความที่แสดงตามจำนวนที่กำหนด
	const visibleContents = $derived(filteredContents.slice(0, displayCount));
	const hasMore = $derived(displayCount < filteredContents.length);
	
	// ฟังก์ชันโหลดเพิ่มเติม
	function loadMore() {
		displayCount += itemsPerPage;
	}
	
	// Reset displayCount เมื่อมีการกรองใหม่
	$effect(() => {
		searchQuery;
		sortBy;
		displayCount = itemsPerPage;
	});
	
	// Generate structured data for SEO
	const structuredData = $derived({
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		"name": `บทความเกี่ยวกับ ${data.tagInfo.name} | KONGDED`,
		"description": `รวมบทความทั้งหมด ${data.tagInfo.totalContents} บทความที่มีแท็ก ${data.tagInfo.name}`,
		"url": `https://kongded.com/tags/${data.tagInfo.slug || data.tagInfo.name}`,
		"numberOfItems": data.tagInfo.totalContents,
		"mainEntity": {
			"@type": "ItemList",
			"itemListElement": data.contents.map((post, index) => ({
				"@type": "ListItem",
				"position": index + 1,
				"item": {
					"@type": "Article",
					"headline": post.title,
					"image": post.thumbnail || post.image,
					"datePublished": post.publishedAt || post.created_at,
					"url": `https://kongded.com/content/${post.slug}`
				}
			}))
		}
	});
</script>

<svelte:head>
	<title>รวมบทความ #{data.tagInfo.name} | KONGDED</title>
	<meta name="description" content="รวมบทความทั้งหมด {data.tagInfo.totalContents} บทความที่เกี่ยวข้องกับ {data.tagInfo.name} - อ่านบทความคุณภาพจาก KONGDED" />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:title" content="รวมบทความ #{data.tagInfo.name} | KONGDED" />
	<meta property="og:description" content="รวมบทความทั้งหมด {data.tagInfo.totalContents} บทความที่เกี่ยวข้องกับ {data.tagInfo.name}" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	
	<!-- Twitter -->
	<meta name="twitter:title" content="รวมบทความ #{data.tagInfo.name} | KONGDED" />
	<meta name="twitter:description" content="รวมบทความทั้งหมด {data.tagInfo.totalContents} บทความที่เกี่ยวข้องกับ {data.tagInfo.name}" />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
	
	<!-- Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}<\/script>`}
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
							<a href="/tags" class="link link-hover opacity-70 hover:opacity-100 transition-opacity" itemprop="item" data-sveltekit-preload-data="hover">
								<span itemprop="name">Tags</span>
							</a>
							<meta itemprop="position" content="2" />
						</li>
						<li aria-hidden="true" class="opacity-40">/</li>
						<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
							<span class="font-medium" itemprop="name" aria-current="page">#{data.tagInfo.name}</span>
							<meta itemprop="position" content="3" />
						</li>
					</ol>
				</nav>

				<div class="inline-flex items-center gap-2 px-4 py-2 bg-base-300 rounded-full mb-6">
					<Icon icon="lucide:tag" class="text-primary" aria-hidden="true" />
					<span class="text-sm font-semibold text-primary">Tag Archive</span>
				</div>
				
				<h1 class="text-4xl md:text-6xl font-bold mb-6">#{data.tagInfo.name}</h1>
				
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto mb-8">
					{#if data.tagInfo.description}
						{data.tagInfo.description}
					{:else}
						รวมบทความรีวิวและเปรียบเทียบสินค้าคุณภาพที่เกี่ยวข้องกับ {data.tagInfo.name}
					{/if}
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
						placeholder="ค้นหาบทความในแท็กนี้..." 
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
			
			<!-- Filters -->
			<section class="flex flex-col md:flex-row gap-4 items-center justify-between" aria-label="ตัวกรองบทความ">
				<!-- Results Count -->
				<div class="flex items-center gap-2 text-base-content/70">
					<Icon icon="lucide:file-text" class="text-primary" aria-hidden="true" />
					<span class="text-sm">แสดงผล {visibleContents.length} จาก {filteredContents.length} บทความ</span>
				</div>

				<!-- Sort Filter -->
				<div class="flex items-center gap-2">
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
			</section>

			<!-- Results Summary -->
			{#if searchQuery}
				<div class="alert" role="status" aria-live="polite">
					<Icon icon="lucide:info" aria-hidden="true" />
					<div class="text-sm">
						<p>
							พบ <strong>{filteredContents.length}</strong> บทความ
							จากการค้นหา "<strong>{searchQuery}</strong>"
						</p>
					</div>
				</div>
			{/if}

			<!-- Articles Grid -->
			<section aria-label="รายการบทความ" aria-live="polite">
				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
					{#each visibleContents as content (content.id)}
						<ContentCard {content} />
					{:else}
						<div class="col-span-full py-20 text-center">
							<div class="max-w-md mx-auto space-y-4">
								<Icon icon="lucide:search-x" class="text-6xl mx-auto text-base-content/30" aria-hidden="true" />
								<div>
									<p class="text-xl font-bold mb-2">ไม่พบบทความที่คุณค้นหา</p>
									<p class="text-sm text-base-content/60">
										ลองเปลี่ยนคำค้นหาหรือดูบทความอื่นๆ
									</p>
								</div>
								{#if searchQuery}
									<button 
										onclick={() => searchQuery = ""}
										class="btn btn-sm btn-outline"
										aria-label="ล้างการค้นหาและแสดงบทความทั้งหมด"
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
			{#if hasMore}
				<div class="text-center pt-8">
					<button 
						onclick={loadMore}
						class="btn btn-primary btn-lg rounded-full gap-2 shadow-lg hover:shadow-xl transition-all"
						aria-label="โหลดบทความเพิ่มเติม"
					>
						<Icon icon="lucide:plus-circle" class="text-xl" aria-hidden="true" />
						โหลดเพิ่มเติม ({filteredContents.length - displayCount} บทความ)
					</button>
					<p class="text-sm text-base-content/60 mt-4" role="status" aria-live="polite">
						กำลังแสดง {visibleContents.length} จาก {filteredContents.length} บทความ
					</p>
				</div>
			{:else if visibleContents.length > 0}
				<div class="text-center py-8">
					<Icon icon="lucide:check-circle" class="text-5xl text-success mx-auto mb-4" aria-hidden="true" />
					<p class="text-base-content/70 font-medium">แสดงบทความครบทั้งหมดแล้ว</p>
				</div>
			{/if}

			<!-- CTA Section -->
			<section class="bg-base-200 rounded-3xl p-8 md:p-12 text-center" aria-labelledby="social-heading">
				<Icon icon="lucide:bell" class="text-5xl mx-auto mb-4 text-primary" aria-hidden="true" />
				<h2 id="social-heading" class="text-2xl md:text-3xl font-bold mb-4">ไม่พลาดบทความใหม่</h2>
				<p class="text-base-content/70 max-w-2xl mx-auto mb-6">
					ติดตามเราบนโซเชียลมีเดียเพื่อรับข่าวสารและบทความรีวิวใหม่ๆ ก่อนใคร
				</p>
				<div class="flex flex-wrap justify-center gap-3">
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
				</div>
			</section>

		</div>
	</div>
</div>