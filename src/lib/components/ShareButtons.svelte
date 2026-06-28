<script lang="ts">
	import Icon from '@iconify/svelte';

	interface Props {
		title: string;
		url: string;
		variant?: 'default' | 'expanded';
	}

	let { title, url, variant = 'default' }: Props = $props();

	let showShareMenu = $state(false);
	let showToast = $state(false);

	const shareUrl = $derived(encodeURIComponent(url));
	const shareTitle = $derived(encodeURIComponent(title));

	function copyLink() {
		navigator.clipboard.writeText(url);
		showToast = true;
		
		setTimeout(() => {
			showToast = false;
		}, 3000);
	}

	function toggleMenu() {
		showShareMenu = !showShareMenu;
	}
</script>

{#if variant === 'expanded'}
	<!-- Expanded: แสดงปุ่มทั้งหมดเสมอ -->
	<div class="flex flex-wrap justify-center gap-2">
		<a 
			href="https://www.facebook.com/sharer/sharer.php?u={shareUrl}"
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-sm gap-2 bg-white/20 hover:bg-white/30 text-white border-white/30"
			aria-label="แชร์บน Facebook (เปิดในแท็บใหม่)"
		>
			<Icon icon="lucide:facebook" class="text-base" aria-hidden="true" />
			Facebook
		</a>
		<a 
			href="https://twitter.com/intent/tweet?url={shareUrl}&text={shareTitle}"
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-sm gap-2 bg-white/20 hover:bg-white/30 text-white border-white/30"
			aria-label="แชร์บน X (Twitter) (เปิดในแท็บใหม่)"
		>
			<Icon icon="ri:twitter-x-fill" class="text-base" aria-hidden="true" />
			X
		</a>
		<a 
			href="https://line.me/R/msg/text/?{shareTitle}%0D%0A{shareUrl}"
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-sm gap-2 bg-white/20 hover:bg-white/30 text-white border-white/30"
			aria-label="แชร์บน LINE (เปิดในแท็บใหม่)"
		>
			<Icon icon="bi:line" class="text-base" aria-hidden="true" />
			Line
		</a>
		<button 
			onclick={copyLink}
			class="btn btn-sm gap-2 bg-white/20 hover:bg-white/30 text-white border-white/30"
			aria-label="คัดลอกลิงก์"
		>
			<Icon icon="lucide:copy" class="text-base" aria-hidden="true" />
			Copy
		</button>
	</div>
{:else}
	<!-- Default: แสดงตามเดิม -->
	<!-- Desktop: แสดงปุ่มแยก -->
	<div class="hidden md:flex gap-2">
		<a 
			href="https://www.facebook.com/sharer/sharer.php?u={shareUrl}"
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-sm gap-2 bg-[#1877F2] hover:bg-[#0c63d4] text-white border-0"
			aria-label="แชร์บน Facebook (เปิดในแท็บใหม่)"
		>
			<Icon icon="lucide:facebook" class="text-base" aria-hidden="true" />
			Facebook
		</a>
		<a 
			href="https://twitter.com/intent/tweet?url={shareUrl}&text={shareTitle}"
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-sm gap-2 bg-black hover:bg-gray-800 text-white border-0"
			aria-label="แชร์บน X (Twitter) (เปิดในแท็บใหม่)"
		>
			<Icon icon="ri:twitter-x-fill" class="text-base" aria-hidden="true" />
			X
		</a>
		<a 
			href="https://line.me/R/msg/text/?{shareTitle}%0D%0A{shareUrl}"
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-sm gap-2 bg-[#06C755] hover:bg-[#05b34b] text-white border-0"
			aria-label="แชร์บน LINE (เปิดในแท็บใหม่)"
		>
			<Icon icon="bi:line" class="text-base" aria-hidden="true" />
			Line
		</a>
		<button 
			onclick={copyLink}
			class="btn btn-sm gap-2 bg-[#FF6B6B] hover:bg-[#ee5a52] text-white border-0"
			aria-label="คัดลอกลิงก์"
		>
			<Icon icon="lucide:copy" class="text-base" aria-hidden="true" />
			Copy Link
		</button>
	</div>

	<!-- Mobile/Tablet: ปุ่มแชร์เดียวพร้อม dropdown -->
	<div class="relative md:hidden">
		<button 
			class="btn btn-secondary btn-sm gap-2"
			onclick={toggleMenu}
			aria-label="แชร์บทความ"
			aria-expanded={showShareMenu}
		>
			<Icon icon="lucide:share-2" class="text-base" aria-hidden="true" />
			แชร์
		</button>

		{#if showShareMenu}
			<div class="absolute right-0 mt-2 w-48 bg-base-100 rounded-lg shadow-xl border border-base-300 z-10">
				<ul class="menu p-2">
					<li>
						<a 
							href="https://www.facebook.com/sharer/sharer.php?u={shareUrl}"
							target="_blank"
							rel="noopener noreferrer"
							class="gap-2"
						>
							<Icon icon="lucide:facebook" class="text-lg text-[#1877F2]" aria-hidden="true" />
							Facebook
						</a>
					</li>
					<li>
						<a 
							href="https://twitter.com/intent/tweet?text={shareTitle}&url={shareUrl}"
							target="_blank"
							rel="noopener noreferrer"
							class="gap-2"
						>
							<Icon icon="ri:twitter-x-fill" class="text-lg text-black" aria-hidden="true" />
							X
						</a>
					</li>
					<li>
						<a 
							href="https://line.me/R/msg/text/?{shareTitle}%0D%0A{shareUrl}"
							target="_blank"
							rel="noopener noreferrer"
							class="gap-2"
						>
							<Icon icon="bi:line" class="text-lg text-[#06C755]" aria-hidden="true" />
							Line
						</a>
					</li>
					<li>
						<button onclick={copyLink} class="gap-2">
							<Icon icon="lucide:copy" class="text-lg text-[#FF6B6B]" aria-hidden="true" />
							คัดลอกลิงก์
						</button>
					</li>
				</ul>
			</div>
		{/if}
	</div>
{/if}

<!-- Toast Notification -->
{#if showToast}
	<div class="toast toast-center toast-middle z-50">
		<div class="alert bg-white border-2 border-green-500 shadow-lg">
			<Icon icon="lucide:check-circle" class="text-green-500 text-2xl" aria-hidden="true" />
			<span class="text-green-700 font-medium">คัดลอกลิงก์แล้ว!</span>
		</div>
	</div>
{/if}