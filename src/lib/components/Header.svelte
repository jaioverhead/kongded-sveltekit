<script lang="ts">
  import Icon from '@iconify/svelte';
  import { browser } from '$app/environment';
  
  // Svelte 5 Runes - reactive state
  let isMenuOpen = $state(false);
  let modalRef: HTMLDivElement | undefined;
  
  // Theme Toggle Logic - อ่านจาก DOM attribute ที่ app.html set ไว้แล้ว
  // เพื่อป้องกัน Theme Flash และ Double Loading
  let isDark = $state(
    browser && document.documentElement.getAttribute('data-theme') === 'dark'
  );

  function toggleTheme() {
    isDark = !isDark;
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  // Mobile Menu Logic
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }

  function closeMenu() {
    isMenuOpen = false;
  }
  
  // Focus management & body scroll lock
  $effect(() => {
    if (isMenuOpen && browser) {
      // Focus first focusable element in modal
      const firstFocusable = modalRef?.querySelector('button, a');
      if (firstFocusable instanceof HTMLElement) {
        setTimeout(() => firstFocusable.focus(), 0);
      }
      
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else if (browser) {
      document.body.style.overflow = '';
    }
  });
</script>

<div class="sticky top-0 z-50">
  <nav class="navbar bg-base-100 shadow-md min-h-16" aria-label="Main navigation">
    <div class="container mx-auto flex items-center px-4">
      
      <!-- Mobile/Tablet: Hamburger (Left), Logo (Center), Theme (Right) -->
      <div class="flex lg:hidden w-full items-center">
        <!-- Left: Hamburger -->
        <button 
          class="btn btn-ghost btn-circle"
          onclick={toggleMenu}
          aria-label="Open main menu"
          aria-expanded={isMenuOpen}
        >
          <Icon icon="lucide:menu" width="24" height="24" class="h-6 w-6" />
        </button>

        <!-- Center: Logo -->
        <div class="flex-1 flex justify-center">
          <a href="/" class="flex items-center gap-2 group" data-sveltekit-preload-data="hover">
            <img 
              src="/logo.webp" 
              alt="KONGDED Logo" 
              width="40" 
              height="40"
              fetchpriority="high"
              loading="eager"
              decoding="async"
              class="h-10 w-auto group-hover:scale-110 transition-transform duration-300" 
            />
            <span class="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:from-secondary group-hover:to-primary transition-all duration-300">
              KONGDED
            </span>
          </a>
        </div>

        <!-- Right: Theme Toggle -->
        <button 
          class="btn btn-ghost btn-circle"
          onclick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={isDark}
        >
          {#if isDark}
            <Icon icon="lucide:sun" width="20" height="20" class="h-5 w-5 text-yellow-400" />
          {:else}
            <Icon icon="lucide:moon" width="20" height="20" class="h-5 w-5 text-blue-600" />
          {/if}
        </button>
      </div>

      <!-- Desktop: Logo + Menu (Left), Social + Theme (Right) -->
      <div class="hidden lg:flex w-full items-center justify-between">
        <!-- Left: Logo + Menu -->
        <div class="flex items-center gap-6">
          <a href="/" class="flex items-center gap-3 group" data-sveltekit-preload-data="hover">
            <img 
              src="/logo.webp" 
              alt="KONGDED Logo" 
              width="48" 
              height="48"
              fetchpriority="high"
              loading="eager"
              decoding="async"
              class="h-12 w-auto"
            />
            <span class="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:from-secondary group-hover:to-primary transition-all duration-300">
              KONGDED
            </span>
          </a>

          <ul class="menu menu-horizontal px-1 gap-1">
            <li>
              <a href="/content" class="flex items-center gap-2" data-sveltekit-preload-data="hover">
                <Icon icon="lucide:newspaper" width="20" height="20" class="h-5 w-5 text-blue-500" />
                บทความทั้งหมด
              </a>
            </li>
            <li>
              <a href="/categories" class="flex items-center gap-2" data-sveltekit-preload-data="hover">
                <Icon icon="lucide:folder-open" width="20" height="20" class="h-5 w-5 text-emerald-500" />
                หมวดหมู่ทั้งหมด
              </a>
            </li>
            <li>
              <a href="/tags" class="flex items-center gap-2" data-sveltekit-preload-data="hover">
                <Icon icon="lucide:tags" width="20" height="20" class="h-5 w-5 text-purple-500" />
                ป้ายกำกับทั้งหมด
              </a>
            </li>
          </ul>
        </div>

        <!-- Right: Social + Theme -->
        <div class="flex items-center gap-2">
          <!-- Social Media Icons -->
          <div class="flex gap-2">
            <a 
              href="https://facebook.com/kongded" 
              target="_blank" 
              rel="noopener noreferrer me"
              class="btn btn-ghost btn-circle btn-sm" 
              aria-label="Follow us on Facebook"
            >
              <Icon icon="lucide:facebook" width="20" height="20" class="w-5 h-5 text-[#1877F2]" />
            </a>

            <a 
              href="https://x.com/kongded" 
              target="_blank" 
              rel="noopener noreferrer me"
              class="btn btn-ghost btn-circle btn-sm" 
              aria-label="Follow us on X (Twitter)"
            >
              <Icon icon="ri:twitter-x-fill" width="20" height="20" class="h-5 w-5" />
            </a>

            <a 
              href="https://youtube.com/@kongded" 
              target="_blank" 
              rel="noopener noreferrer me"
              class="btn btn-ghost btn-circle btn-sm" 
              aria-label="Subscribe to our YouTube channel"
            >
              <Icon icon="lucide:youtube" width="20" height="20" class="h-5 w-5 text-[#FF0000]" />
            </a>

            <a 
              href="https://tiktok.com/@kongded" 
              target="_blank" 
              rel="noopener noreferrer me"
              class="btn btn-ghost btn-circle btn-sm" 
              aria-label="Follow us on TikTok"
            >
              <Icon icon="ri:tiktok-fill" width="20" height="20" class="h-5 w-5" />
            </a>

            <a 
              href="https://instagram.com/kongded" 
              target="_blank" 
              rel="noopener noreferrer me"
              class="btn btn-ghost btn-circle btn-sm" 
              aria-label="Follow us on Instagram"
            >
              <Icon icon="lucide:instagram" width="20" height="20" class="h-5 w-5 text-[#E4405F]" />
            </a>
          </div>

          <!-- Theme Toggle -->
          <button 
            class="btn btn-ghost btn-circle"
            onclick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
          >
            {#if isDark}
              <Icon icon="lucide:sun" class="h-5 w-5 text-yellow-400" />
            {:else}
              <Icon icon="lucide:moon" class="h-5 w-5 text-blue-600" />
            {/if}
          </button>
        </div>
      </div>

    </div>
  </nav>
  
  <!-- Colorful Border - Full Width -->
  <div class="flex h-1" role="presentation" aria-hidden="true">
    <div class="flex-1 bg-error"></div>
    <div class="flex-1 bg-warning"></div>
    <div class="flex-1 bg-accent"></div>
    <div class="flex-1 bg-secondary"></div>
    <div class="flex-1 bg-success"></div>
    <div class="flex-1 bg-info"></div>
  </div>
</div>

<!-- Mobile Menu Modal (Center Popup with Vertical Scroll) -->
{#if isMenuOpen}
  <div 
    class="modal modal-open" 
    bind:this={modalRef}
    role="dialog" 
    aria-modal="true" 
    aria-labelledby="mobile-menu-title"
  >
    <div class="modal-box max-w-md max-h-[80vh] overflow-y-auto">
      <div class="flex justify-between items-center mb-6">
        <div class="flex items-center gap-2">
          <img 
            src="/logo.webp" 
            alt="KONGDED" 
            width="32" 
            height="32"
            loading="lazy"
            decoding="async"
            class="h-8 w-auto" 
          />
          <h2 id="mobile-menu-title" class="text-2xl font-bold">เมนู</h2>
        </div>
        <button 
          onclick={closeMenu}
          class="btn btn-ghost btn-circle btn-sm"
          aria-label="Close menu"
        >
          <Icon icon="lucide:x" width="24" height="24" class="h-6 w-6" />
        </button>
      </div>

      <ul class="menu menu-lg w-full p-0">
        <!-- Main Menu Items -->
        <li class="menu-title">
          <span class="text-primary font-bold flex items-center gap-2">
            <Icon icon="lucide:layout-grid" width="20" height="20" class="h-5 w-5" />
            เมนูหลัก
          </span>
        </li>
        <li>
          <a href="/content" onclick={closeMenu} class="flex items-center gap-3 py-4" data-sveltekit-preload-data="hover">
            <Icon icon="lucide:newspaper" width="24" height="24" class="h-6 w-6 text-blue-500" />
            <span class="text-base">บทความทั้งหมด</span>
          </a>
        </li>
        <li>
          <a href="/categories" onclick={closeMenu} class="flex items-center gap-3 py-4" data-sveltekit-preload-data="hover">
            <Icon icon="lucide:folder-open" width="24" height="24" class="h-6 w-6 text-emerald-500" />
            <span class="text-base">หมวดหมู่ทั้งหมด</span>
          </a>
        </li>
        <li>
          <a href="/tags" onclick={closeMenu} class="flex items-center gap-3 py-4" data-sveltekit-preload-data="hover">
            <Icon icon="lucide:tags" width="24" height="24" class="h-6 w-6 text-purple-500" />
            <span class="text-base">ป้ายกำกับทั้งหมด</span>
          </a>
        </li>

        <div class="divider my-2"></div>

        <!-- Social Media Section -->
        <li class="menu-title">
          <span class="text-secondary font-bold flex items-center gap-2">
            <Icon icon="lucide:heart" width="20" height="20" class="h-5 w-5" />
            ติดตามเรา
          </span>
        </li>
        <li>
          <a 
            href="https://facebook.com/kongded" 
            target="_blank" 
            rel="noopener noreferrer me"
            onclick={closeMenu}
            class="flex items-center gap-3 py-4"
          >
            <Icon icon="lucide:facebook" width="24" height="24" class="h-6 w-6 text-[#1877F2]" />
            <span class="text-base">Facebook</span>
          </a>
        </li>
        <li>
          <a 
            href="https://x.com/kongded" 
            target="_blank" 
            rel="noopener noreferrer me"
            onclick={closeMenu}
            class="flex items-center gap-3 py-4"
          >
            <Icon icon="ri:twitter-x-fill" width="24" height="24" class="h-6 w-6" />
            <span class="text-base">X (Twitter)</span>
          </a>
        </li>
        <li>
          <a 
            href="https://youtube.com/@kongded" 
            target="_blank" 
            rel="noopener noreferrer me"
            onclick={closeMenu}
            class="flex items-center gap-3 py-4"
          >
            <Icon icon="lucide:youtube" width="24" height="24" class="h-6 w-6 text-[#FF0000]" />
            <span class="text-base">YouTube</span>
          </a>
        </li>
        <li>
          <a 
            href="https://tiktok.com/@kongded" 
            target="_blank" 
            rel="noopener noreferrer me"
            onclick={closeMenu}
            class="flex items-center gap-3 py-4"
          >
            <Icon icon="ri:tiktok-fill" width="24" height="24" class="h-6 w-6" />
            <span class="text-base">TikTok</span>
          </a>
        </li>
        <li>
          <a 
            href="https://instagram.com/kongded" 
            target="_blank" 
            rel="noopener noreferrer me"
            onclick={closeMenu}
            class="flex items-center gap-3 py-4"
          >
            <Icon icon="lucide:instagram" width="24" height="24" class="h-6 w-6 text-[#E4405F]" />
            <span class="text-base">Instagram</span>
          </a>
        </li>
      </ul>
    </div>
    
    <!-- Click backdrop to close -->
    <button 
      type="button"
      class="modal-backdrop" 
      onclick={closeMenu}
      aria-label="Close menu"
    ></button>
  </div>
{/if}