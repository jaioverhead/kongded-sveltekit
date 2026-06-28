<script lang="ts">
  const currentYear = new Date().getFullYear();
</script>

<footer class="footer bg-base-300 text-base-content p-6" role="contentinfo">
  <div class="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
    <!-- Left - Copyright -->
    <aside class="text-center md:text-left order-2 md:order-1">
      <p>© {currentYear} <strong>KONGDED</strong> - All rights reserved</p>
    </aside>
    
    <!-- Right - Navigation Menu -->
    <nav class="flex flex-wrap justify-center md:justify-end gap-6 order-1 md:order-2" aria-label="Footer navigation">
      <a href="/" class="link link-hover" data-sveltekit-preload-data="hover">หน้าแรก</a>
      <a href="/about" class="link link-hover" data-sveltekit-preload-data="hover">เกี่ยวกับเรา</a>
      <a href="/contact" class="link link-hover" data-sveltekit-preload-data="hover">ติดต่อเรา</a>
      <a href="/cookies" class="link link-hover" data-sveltekit-preload-data="hover">นโยบายคุกกี้</a>
      <a href="/legal" class="link link-hover" data-sveltekit-preload-data="hover">นโยบายและข้อกำหนด</a>
    </nav>
  </div>
</footer>