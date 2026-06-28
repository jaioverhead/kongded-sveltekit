<script lang="ts">
	import Icon from '@iconify/svelte';

	interface Content {
		id: number;
		slug: string;
		title: string;
		image: string;
		thumbnail?: string; // support both
		category?: string;
		publishedAt?: string;
		created_at?: string;
	}

	interface Props {
		content: Content;
	}

	let { content }: Props = $props();

	// Support both image and thumbnail
	const imageUrl = $derived(content.image || content.thumbnail || '');
	
	// Support both publishedAt and created_at
	const publishDate = $derived(content.publishedAt || content.created_at);

	function formatDate(dateString: string | undefined): string {
		if (!dateString) return '';
		const date = new Date(dateString);
		return date.toLocaleDateString('th-TH', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	}
</script>

<article 
	class="card bg-base-100 shadow hover:shadow-xl border border-base-300 hover:border-primary transition-all duration-300 group"
	itemscope 
	itemtype="https://schema.org/Article"
>
	<figure class="aspect-video relative overflow-hidden">
		<a 
			href="/content/{content.slug}"
			aria-label="อ่านบทความ: {content.title}"
			class="block h-full"
			data-sveltekit-preload-data="hover"
		>
			<img 
				src={imageUrl} 
				alt={content.title}
				itemprop="image"
				class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
				loading="lazy"
				decoding="async"
			/>
		</a>
	</figure>
	<div class="card-body p-6">
		<div class="flex justify-between items-center mb-3">
			{#if content.category}
				<span class="badge badge-primary badge-sm" itemprop="articleSection">{content.category}</span>
			{/if}
			{#if publishDate}
				<time 
					datetime={publishDate}
					itemprop="datePublished"
					class="text-xs text-base-content/60"
				>
					{formatDate(publishDate)}
				</time>
			{/if}
		</div>
		
		<h3 class="card-title text-base md:text-lg leading-tight">
			<a 
				href="/content/{content.slug}"
				itemprop="headline url"
				class="hover:text-primary transition-colors line-clamp-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100 rounded-sm"
				data-sveltekit-preload-data="hover"
			>
				{content.title}
			</a>
		</h3>
	</div>
</article>