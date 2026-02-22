<?php
if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>
<header class="topbar">
  <div class="brand">ZERO</div>
  <nav class="menu" aria-label="Kategoriler">
    <button class="chip is-active" data-category="all">Tümü</button>
    <button class="chip" data-category="esofman">Eşofman</button>
    <button class="chip" data-category="tisort">Tişört</button>
    <button class="chip" data-category="compression">Compression</button>
  </nav>
  <button id="cart-toggle" class="cart-toggle" aria-label="Sepeti aç">Sepet <span id="cart-count">0</span></button>
</header>

<main class="site-container">
  <section class="hero">
    <h1>MODERN DURUŞ. NET ÇİZGİ. ZERO.</h1>
    <p>ZERO, kaliteyi ulaşılabilir fiyatlarla buluşturma vizyonuyla yola çıktı. Ürün yönetimi WordPress panelinden yapılır ve API üzerinden storefront'a akar.</p>
  </section>

  <section class="toolbar" aria-label="Ürün arama ve filtre">
    <input id="search" type="search" placeholder="Ürün ara (ör. zero eşofman, compression)" />
  </section>

  <section>
    <div class="section-head">
      <h2>Ürünlerimiz</h2>
      <p id="result-info">0 ürün</p>
    </div>
    <div id="product-grid" class="product-grid" aria-live="polite"></div>
  </section>
</main>

<aside id="cart-drawer" class="cart-drawer" aria-label="Sepet" aria-hidden="true">
  <div class="cart-head">
    <h3>Sepetim</h3>
    <button id="close-cart" aria-label="Sepeti kapat">✕</button>
  </div>
  <div id="cart-items" class="cart-items"></div>
  <div class="cart-footer">
    <p>Toplam: <strong id="cart-total">₺0</strong></p>
    <a id="shopier-link" class="checkout" href="https://www.shopier.com" target="_blank" rel="noopener">Shopier ile Ödemeye Geç</a>
  </div>
</aside>

<?php get_footer(); ?>
