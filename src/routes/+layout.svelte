<script lang="ts">
	import { page } from '$app/state';
	import { locales, localizeHref } from '$lib/paraglide/runtime';
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';
	import './layout.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();

	// Svelte 5 Runes
	let showBanner = $state(false);

	onMount(() => {
		const isAccepted = localStorage.getItem('cookieAccepted');
		if (!isAccepted) {
			showBanner = true;
		}
	});

	function acceptCookies() {
		localStorage.setItem('cookieAccepted', 'true');
		showBanner = false;
	}
</script>

<!-- Dynamic Canonical URL (ป้องกัน duplicate content + ตัด query parameters) -->
<svelte:head>
	<link rel="canonical" href="{page.url.origin}{page.url.pathname}" />
</svelte:head>

<!-- Cookie Consent Banner -->
{#if showBanner}
	<div class="fixed bottom-4 left-4 right-4 z-999 flex justify-center pointer-events-none" role="region" aria-label="Cookie consent">
		<div class="alert shadow-2xl max-w-2xl bg-base-100 border border-primary/20 pointer-events-auto flex flex-col sm:flex-row items-center gap-4 p-4 md:p-6">
			<div class="flex items-center gap-3">
				<div class="bg-primary/10 w-12 h-12 rounded-lg shrink-0 flex items-center justify-center">
					<Icon icon="lucide:cookie" width="24" height="24" class="text-primary text-2xl" aria-hidden="true" />
				</div>
				<span class="text-sm text-base-content/80 leading-relaxed">
					เรามีการใช้คุกกี้เพื่อวิเคราะห์สถิติและพัฒนาเนื้อหาให้ดีขึ้น 
					<a href="/cookies" class="link link-primary font-bold ml-1 italic decoration-2 underline-offset-4">อ่านนโยบายคุกกี้</a>
				</span>
			</div>
			<div class="flex-none w-full sm:w-auto">
				<button onclick={acceptCookies} class="btn btn-primary btn-sm w-full sm:px-8 font-bold">
					ยอมรับ
				</button>
			</div>
		</div>
	</div>
{/if}

<Header />

<main id="main-content" role="main" class="flex-1 p-6 bg-base-200 min-h-screen">
	<div class="container mx-auto">
		{@render children()}
	</div>
</main>

<Footer />

<!-- Language Alternatives (Hidden from UI, visible to crawlers) -->
<div class="sr-only" aria-hidden="true">
	{#each locales as locale}
		<a href={localizeHref(page.url.pathname, { locale })} tabindex="-1">
			{locale}
		</a>
	{/each}
</div>