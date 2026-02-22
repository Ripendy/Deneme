# ZERO Wear - WordPress Custom Theme

Bu repo artık ZERO Wear için **hazır tema kullanılmadan** geliştirilen WordPress tema altyapısını içerir.

## Neden WordPress?
- Ürün, fiyat, açıklama ve görselleri panelden yönetmek için
- Kategori ve içerik yönetimini kolaylaştırmak için
- API (REST) desteği ile frontend + ödeme entegrasyonlarını sürdürülebilir yapmak için

## Tema Konumu
- `wordpress-theme/zero-wear/`

## Eklenen Yapı
- Özel WordPress tema dosyaları (`style.css`, `functions.php`, `front-page.php`, `header.php`, `footer.php`, `index.php`)
- Özel ürün içerik tipi: `zero_product`
- Özel kategori taksonomisi: `zero_category`
- Ürün fiyatı metası: `zero_price`
- REST API endpointleri:
  - `GET /wp-json/zero-wear/v1/products`
  - `POST /wp-json/zero-wear/v1/shopier-link`
- Frontend JS: kategori filtreleme, arama, sepete ekleme, sepet toplamı

## Shopier Notu
`POST /shopier-link` endpointi şu an güvenli placeholder link döner.
Canlı sistemde Shopier ödeme oluşturma/imzalama işlemlerini **sunucu tarafında** burada gerçekleştirin.

## Kurulum (cPanel)
1. WordPress kurun.
2. `wordpress-theme/zero-wear` klasörünü `wp-content/themes/` içine yükleyin.
3. WordPress admin > Görünüm > Temalar kısmından `ZERO Wear Custom` temasını aktif edin.
4. Admin panelden ürünleri `zero_product` olarak girin.
5. `zero_price` meta alanını ve `zero_category` kategorilerini doldurun.
6. Ayarlar > ZERO Wear Settings bölümünden Shopier checkout URL girin.
