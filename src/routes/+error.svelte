<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';

	// ตรวจจับ Status และ Message จาก SvelteKit
	const status = $derived(page.status);
	const error = $derived(page.error);

	// กำหนดรายละเอียดตาม Error Code
	const errorDetails = $derived({
		404: {
			title: 'ไม่พบหน้าที่คุณต้องการ',
			description: 'ขอโทษครับ หน้าที่คุณกำลังมองหาอาจถูกย้าย ลบ หรือไม่เคยมีอยู่จริง',
			icon: 'lucide:search-x',
			color: 'text-warning',
			bgColor: 'bg-warning/10'
		},
		500: {
			title: 'เกิดข้อผิดพลาดภายในระบบ',
			description: 'ขออภัยด้วยครับ มีบางอย่างผิดพลาดที่ฝั่งเซิร์ฟเวอร์ เรากำลังเร่งตรวจสอบและแก้ไข',
			icon: 'lucide:alert-triangle',
			color: 'text-error',
			bgColor: 'bg-error/10'
		},
		403: {
			title: 'คุณไม่มีสิทธิ์เข้าถึงหน้านี้',
			description: 'หน้านี้ถูกจำกัดการเข้าถึงเฉพาะเจ้าหน้าที่หรือผู้ที่ได้รับอนุญาตเท่านั้น',
			icon: 'lucide:lock',
			color: 'text-error',
			bgColor: 'bg-error/10'
		}
	}[status] || {
		title: 'เกิดข้อผิดพลาดบางอย่าง',
		description: error?.message || 'เราไม่พบข้อมูลที่คุณต้องการในขณะนี้ กรุณาลองใหม่อีกครั้ง',
		icon: 'lucide:alert-circle',
		color: 'text-info',
		bgColor: 'bg-info/10'
	});
</script>

<svelte:head>
	<title>{status} - {errorDetails.title} | KONGDED</title>
	<meta name="description" content={errorDetails.description} />
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="bg-base-100 min-h-screen">
	<div class="container mx-auto px-6 py-16 md:py-24">
		<div class="max-w-2xl mx-auto">
			
			<!-- Error Icon & Status -->
			<div class="text-center mb-12">
				<div class="inline-flex items-center justify-center w-32 h-32 rounded-full {errorDetails.bgColor} mb-8 relative">
					<Icon icon={errorDetails.icon} class="h-16 w-16 {errorDetails.color}" aria-hidden="true" />
					<div class="absolute -bottom-2 -right-2 w-16 h-16 bg-base-200 rounded-full flex items-center justify-center shadow-lg border-4 border-base-100">
						<span class="text-2xl font-bold {errorDetails.color}" role="status">{status}</span>
					</div>
				</div>

				<h1 class="text-3xl md:text-5xl font-bold mb-4">{errorDetails.title}</h1>
				<p class="text-lg md:text-xl text-base-content/70 leading-relaxed max-w-xl mx-auto">
					{errorDetails.description}
				</p>
			</div>

			<!-- Action Buttons -->
			<div class="flex flex-wrap justify-center gap-3 mb-12">
				<a href="/" class="btn btn-primary gap-2" data-sveltekit-preload-data="hover">
					<Icon icon="lucide:home" class="h-5 w-5" aria-hidden="true" />
					กลับหน้าแรก
				</a>
				<button onclick={() => window.history.back()} class="btn btn-outline gap-2">
					<Icon icon="lucide:arrow-left" class="h-5 w-5" aria-hidden="true" />
					ย้อนกลับ
				</button>
			</div>

			<div class="divider text-sm opacity-50">หรือลองดูหน้าเหล่านี้</div>

			<!-- Quick Links -->
			<nav aria-label="Quick navigation links">
				<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
					<a 
						href="/content" 
						class="card bg-base-200 hover:bg-base-300 transition-all shadow-sm hover:shadow-md border border-base-300 hover:border-primary"
						data-sveltekit-preload-data="hover"
					>
						<div class="card-body p-5 items-center text-center">
							<Icon icon="lucide:newspaper" class="h-8 w-8 text-blue-500 mb-2" aria-hidden="true" />
							<h2 class="text-sm font-bold">บทความทั้งหมด</h2>
						</div>
					</a>

					<a 
						href="/categories" 
						class="card bg-base-200 hover:bg-base-300 transition-all shadow-sm hover:shadow-md border border-base-300 hover:border-primary"
						data-sveltekit-preload-data="hover"
					>
						<div class="card-body p-5 items-center text-center">
							<Icon icon="lucide:folder-open" class="h-8 w-8 text-emerald-500 mb-2" aria-hidden="true" />
							<h2 class="text-sm font-bold">หมวดหมู่</h2>
						</div>
					</a>

					<a 
						href="/tags" 
						class="card bg-base-200 hover:bg-base-300 transition-all shadow-sm hover:shadow-md border border-base-300 hover:border-primary"
						data-sveltekit-preload-data="hover"
					>
						<div class="card-body p-5 items-center text-center">
							<Icon icon="lucide:tags" class="h-8 w-8 text-purple-500 mb-2" aria-hidden="true" />
							<h2 class="text-sm font-bold">ป้ายกำกับ</h2>
						</div>
					</a>

					<a 
						href="/contact" 
						class="card bg-base-200 hover:bg-base-300 transition-all shadow-sm hover:shadow-md border border-base-300 hover:border-primary"
						data-sveltekit-preload-data="hover"
					>
						<div class="card-body p-5 items-center text-center">
							<Icon icon="lucide:mail" class="h-8 w-8 text-accent mb-2" aria-hidden="true" />
							<h2 class="text-sm font-bold">ติดต่อเรา</h2>
						</div>
					</a>
				</div>
			</nav>

			<!-- Help Text -->
			<div class="mt-12 text-center">
				<div class="card bg-base-200 border border-base-300">
					<div class="card-body p-6">
						<div class="flex items-start gap-4 text-left">
							<Icon icon="lucide:info" class="h-6 w-6 text-info mt-1 shrink-0" aria-hidden="true" />
							<div class="flex-1">
								<h3 class="font-bold text-lg mb-2">ต้องการความช่วยเหลือ?</h3>
								<p class="text-sm text-base-content/70 mb-4">
									หากคุณคิดว่านี่เป็นข้อผิดพลาดของระบบ หรือต้องการความช่วยเหลือเพิ่มเติม 
									กรุณาติดต่อทีมงานของเราได้ตลอดเวลา
								</p>
								<a href="/contact" class="btn btn-sm btn-info gap-2" data-sveltekit-preload-data="hover">
									<Icon icon="lucide:message-circle" class="h-4 w-4" aria-hidden="true" />
									ติดต่อฝ่ายสนับสนุน
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>

		</div>
	</div>
</div>