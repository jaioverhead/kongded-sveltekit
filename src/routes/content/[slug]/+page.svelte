<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
	import ShareButtons from '$lib/components/ShareButtons.svelte';
	import ContentCard from '$lib/components/ContentCard.svelte';

	interface Content {
		id: number;
		slug: string;
		title: string;
		image: string;
		detail: string;
		category: string;
		author: string;
		created_at: string;
		updated_at: string;
		tags: string[];
	}

	interface RelatedContent {
		id: number;
		slug: string;
		title: string;
		image: string;
		category: string;
		created_at: string;
	}

	interface PageData {
		content: Content;
		relatedContents: RelatedContent[];
	}

	let { data }: { data: PageData } = $props();

	// Extract meta description from content.detail
	const metaDescription = $derived(
		data.content.detail
			.replace(/<[^>]*>/g, '') // Remove HTML tags
			.substring(0, 160)
			.trim() + '...'
	);

	// Format date function
	function formatDateTime(dateString: string): string {
		const date = new Date(dateString);
		return date.toLocaleDateString('th-TH', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}

	// Generate structured data for SEO
	const structuredData = $derived({
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Article",
				"headline": data.content.title,
				"description": metaDescription,
				"image": data.content.image,
				"author": {
					"@type": "Person",
					"name": data.content.author
				},
				"publisher": {
					"@type": "Organization",
					"name": "KONGDED",
					"logo": {
						"@type": "ImageObject",
						"url": "https://kongded.com/logo.png"
					}
				},
				"datePublished": data.content.created_at,
				"dateModified": data.content.updated_at,
				"mainEntityOfPage": {
					"@type": "WebPage",
					"@id": `https://kongded.com/content/${data.content.slug}`
				},
				"keywords": data.content.tags.join(', ')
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
					},
					{
						"@type": "ListItem",
						"position": 3,
						"name": data.content.title,
						"item": `https://kongded.com/content/${data.content.slug}`
					}
				]
			}
		]
	});
</script>

<svelte:head>
	<title>{data.content.title} | KONGDED - รีวิวและเปรียบเทียบสินค้าคุณภาพ</title>
	<meta name="description" content={metaDescription} />
	<meta name="keywords" content={data.content.tags.join(', ')} />
	
	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.content.title} />
	<meta property="og:description" content={metaDescription} />
	<meta property="og:image" content={data.content.image} />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	<meta property="article:published_time" content={data.content.created_at} />
	<meta property="article:modified_time" content={data.content.updated_at} />
	<meta property="article:author" content={data.content.author} />
	<meta property="article:section" content={data.content.category} />
	{#each data.content.tags as tag}
		<meta property="article:tag" content={tag} />
	{/each}
	
	<!-- Twitter -->
	<meta name="twitter:title" content={data.content.title} />
	<meta name="twitter:description" content={metaDescription} />
	<meta name="twitter:image" content={data.content.image} />
	
	<!-- Canonical URL -->
	<link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
	
	<!-- Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}<\/script>`}
</svelte:head>

<div class="bg-base-100 min-h-screen">
	<!-- Hero Image -->
	<section class="relative bg-base-300">
		<div class="aspect-video md:aspect-[21/9] overflow-hidden">
			<img 
				src={data.content.image} 
				alt={data.content.title}
				class="w-full h-full object-cover"
				itemprop="image"
				loading="eager"
				fetchpriority="high"
				width="1200"
				height="630"
			/>
		</div>
	</section>

	<!-- Content -->
	<div class="container mx-auto px-6 py-8 md:py-12">
		<article class="max-w-7xl mx-auto" itemscope itemtype="https://schema.org/Article">
			<!-- Breadcrumb Navigation -->
			<nav aria-label="Breadcrumb" class="mb-6">
				<ol class="flex items-center gap-2 text-sm flex-wrap" itemscope itemtype="https://schema.org/BreadcrumbList">
					<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
						<a 
							href="/" 
							itemprop="item"
							class="link link-hover flex items-center gap-1 text-base-content/70 hover:text-base-content transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100 rounded-sm"
							data-sveltekit-preload-data="hover"
						>
							<Icon icon="lucide:home" class="text-base" aria-hidden="true" />
							<span itemprop="name">หน้าแรก</span>
						</a>
						<meta itemprop="position" content="1" />
					</li>
					<li aria-hidden="true" class="text-base-content/40">/</li>
					<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
						<a 
							href="/content" 
							itemprop="item"
							class="link link-hover text-base-content/70 hover:text-base-content transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100 rounded-sm"
							data-sveltekit-preload-data="hover"
						>
							<span itemprop="name">บทความ</span>
						</a>
						<meta itemprop="position" content="2" />
					</li>
					<li aria-hidden="true" class="text-base-content/40">/</li>
					<li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
						<span 
							itemprop="name"
							class="text-base-content font-medium line-clamp-1"
							aria-current="page"
						>
							{data.content.title}
						</span>
						<meta itemprop="position" content="3" />
					</li>
				</ol>
			</nav>

			<!-- Category & Share Buttons -->
			<div class="flex flex-wrap justify-between items-center gap-4 mb-6">
				<span class="badge badge-primary badge-lg" itemprop="articleSection">{data.content.category}</span>
				<ShareButtons title={data.content.title} url={page.url.href} />
			</div>

			<!-- Title -->
			<h1 class="text-3xl md:text-5xl font-bold mb-6 leading-tight" itemprop="headline">
				{data.content.title}
			</h1>
			
			<!-- Meta Information -->
			<div class="flex flex-wrap gap-4 md:gap-6 text-sm text-base-content/70 mb-8 pb-6 border-b border-base-300">
				<div class="flex items-center gap-2">
					<Icon icon="lucide:user" class="text-base text-info" aria-hidden="true" />
					<span itemprop="author" itemscope itemtype="https://schema.org/Person">
						<span itemprop="name">{data.content.author}</span>
					</span>
				</div>
				<div class="flex items-center gap-2">
					<Icon icon="lucide:calendar" class="text-base text-success" aria-hidden="true" />
					<time datetime={data.content.created_at} itemprop="datePublished">
						{formatDateTime(data.content.created_at)}
					</time>
				</div>
			</div>

			<!-- Ad Space Top -->
			<div class="mb-8 rounded-lg border-2 border-dashed border-base-300 bg-base-200/50 p-8 text-center">
				<div class="flex flex-col items-center gap-3">
					<Icon icon="lucide:megaphone" class="text-4xl text-base-content/30" aria-hidden="true" />
					<p class="text-base-content/50 font-medium">โฆษณา / Advertisement</p>
					<p class="text-sm text-base-content/40">พื้นที่โฆษณา 728x90 หรือ Responsive</p>
				</div>
			</div>

			<!-- Article Content -->
			<div 
				class="prose prose-lg max-w-none mb-8
					prose-headings:font-bold prose-headings:text-base-content
					prose-p:text-base-content/90 prose-p:leading-relaxed
					prose-a:text-primary prose-a:no-underline hover:prose-a:underline
					prose-strong:text-base-content prose-strong:font-bold
					prose-ul:text-base-content/90 prose-ol:text-base-content/90
					prose-li:marker:text-primary
					prose-img:rounded-lg prose-img:shadow-lg
					dark:prose-invert" 
				itemprop="articleBody"
			>
				{#if data.content.detail}
					{@html data.content.detail}
				{:else}
					<div class="skeleton h-32 w-full"></div>
				{/if}
			</div>

			<!-- Ad Space Bottom -->
			<div class="mb-8 rounded-lg border-2 border-dashed border-base-300 bg-base-200/50 p-8 text-center">
				<div class="flex flex-col items-center gap-3">
					<Icon icon="lucide:megaphone" class="text-4xl text-base-content/30" aria-hidden="true" />
					<p class="text-base-content/50 font-medium">โฆษณา / Advertisement</p>
					<p class="text-sm text-base-content/40">พื้นที่โฆษณา 728x90 หรือ Responsive</p>
				</div>
			</div>

			<!-- Tags -->
			<div class="border-t border-base-300 pt-6 mb-6">
				<div class="flex items-center gap-3 mb-4">
					<Icon icon="lucide:tags" class="text-xl text-secondary" aria-hidden="true" />
					<span class="text-base font-bold text-base-content">หมวดหมู่และแท็ก</span>
				</div>
				<div class="flex flex-wrap gap-3">
					{#each data.content.tags as tag}
						<a 
							href="/tags/{tag}" 
							class="badge badge-lg px-4 py-3 hover:badge-secondary transition-all duration-200 bg-secondary/10 text-secondary border-secondary/30 hover:scale-105 font-medium"
							data-sveltekit-preload-data="hover"
						>
							#{tag}
						</a>
					{/each}
				</div>
			</div>

			<!-- Bottom Info & Share -->
			<div class="border-t border-base-300 pt-6 mb-8">
				<div class="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
					<div class="text-sm text-base-content/60 flex items-center gap-2 justify-center md:justify-start">
						<Icon icon="lucide:clock" class="text-base text-warning" aria-hidden="true" />
						<span>
							อัปเดตล่าสุด: 
							<time datetime={data.content.updated_at} itemprop="dateModified">
								{formatDateTime(data.content.updated_at)}
							</time>
						</span>
					</div>
					<div class="flex justify-center md:justify-end">
						<ShareButtons title={data.content.title} url={page.url.href} />
					</div>
				</div>
			</div>

			<!-- Related Contents -->
			{#if data.relatedContents && data.relatedContents.length > 0}
				<section class="border-t border-base-300 pt-8 mb-12" aria-labelledby="related-heading">
					<h2 id="related-heading" class="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
						<Icon icon="lucide:newspaper" class="text-accent" aria-hidden="true" />
						บทความที่เกี่ยวข้อง
					</h2>
					
					<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
						{#each data.relatedContents as related}
							<ContentCard content={related} />
						{/each}
					</div>
				</section>
			{/if}

			<!-- CTA Card -->
			<div class="card bg-gradient-to-br from-primary to-secondary text-primary-content">
				<div class="card-body p-8 md:p-12 text-center">
					<Icon icon="lucide:heart" class="text-5xl mx-auto mb-4" aria-hidden="true" />
					<h2 class="text-2xl md:text-3xl font-bold mb-3">
						ชอบบทความนี้ใช่ไหม?
					</h2>
					<p class="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
						แชร์ให้เพื่อนๆ รู้จักของเด็ดชิ้นนี้กันเถอะ!
					</p>
					<ShareButtons title={data.content.title} url={page.url.href} variant="expanded" />
				</div>
			</div>
		</article>
	</div>
</div>