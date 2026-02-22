<?php

if (!defined('ABSPATH')) {
    exit;
}

function zero_wear_theme_setup(): void
{
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');

    register_nav_menus([
        'primary' => __('Primary Menu', 'zero-wear'),
    ]);
}
add_action('after_setup_theme', 'zero_wear_theme_setup');

function zero_wear_enqueue_assets(): void
{
    wp_enqueue_style(
        'zero-wear-fonts',
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'zero-wear-style',
        get_stylesheet_uri(),
        ['zero-wear-fonts'],
        wp_get_theme()->get('Version')
    );

    wp_enqueue_script(
        'zero-wear-app',
        get_template_directory_uri() . '/assets/js/app.js',
        [],
        wp_get_theme()->get('Version'),
        true
    );

    wp_localize_script('zero-wear-app', 'zeroWearConfig', [
        'apiBase' => esc_url_raw(rest_url('zero-wear/v1')),
        'shopierCheckoutUrl' => esc_url(home_url('/?zero_shopier_checkout=1')),
        'currency' => 'TRY',
    ]);
}
add_action('wp_enqueue_scripts', 'zero_wear_enqueue_assets');

function zero_wear_register_product_cpt(): void
{
    register_post_type('zero_product', [
        'labels' => [
            'name' => __('Products', 'zero-wear'),
            'singular_name' => __('Product', 'zero-wear'),
        ],
        'public' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-products',
        'supports' => ['title', 'editor', 'thumbnail'],
        'has_archive' => true,
        'rewrite' => ['slug' => 'urunler'],
    ]);

    register_taxonomy('zero_category', 'zero_product', [
        'label' => __('Product Categories', 'zero-wear'),
        'public' => true,
        'hierarchical' => true,
        'show_in_rest' => true,
        'rewrite' => ['slug' => 'kategori'],
    ]);
}
add_action('init', 'zero_wear_register_product_cpt');

function zero_wear_register_meta(): void
{
    register_post_meta('zero_product', 'zero_price', [
        'show_in_rest' => true,
        'single' => true,
        'type' => 'number',
        'sanitize_callback' => 'floatval',
    ]);
}
add_action('init', 'zero_wear_register_meta');

function zero_wear_register_rest_routes(): void
{
    register_rest_route('zero-wear/v1', '/products', [
        'methods' => 'GET',
        'callback' => 'zero_wear_get_products',
        'permission_callback' => '__return_true',
    ]);

    register_rest_route('zero-wear/v1', '/shopier-link', [
        'methods' => 'POST',
        'callback' => 'zero_wear_get_shopier_link',
        'permission_callback' => '__return_true',
    ]);
}
add_action('rest_api_init', 'zero_wear_register_rest_routes');

function zero_wear_get_products(WP_REST_Request $request): WP_REST_Response
{
    $search = sanitize_text_field((string) $request->get_param('search'));
    $category = sanitize_text_field((string) $request->get_param('category'));

    $args = [
        'post_type' => 'zero_product',
        'posts_per_page' => 50,
        's' => $search,
    ];

    if ($category && $category !== 'all') {
        $args['tax_query'] = [[
            'taxonomy' => 'zero_category',
            'field' => 'slug',
            'terms' => $category,
        ]];
    }

    $query = new WP_Query($args);
    $items = [];

    foreach ($query->posts as $post) {
        $product_id = $post->ID;
        $terms = get_the_terms($product_id, 'zero_category');
        $category_slug = ($terms && !is_wp_error($terms)) ? $terms[0]->slug : 'uncategorized';

        $items[] = [
            'id' => $product_id,
            'title' => get_the_title($product_id),
            'description' => wp_strip_all_tags(get_the_excerpt($product_id) ?: get_post_field('post_content', $product_id)),
            'category' => $category_slug,
            'price' => (float) get_post_meta($product_id, 'zero_price', true),
            'image' => get_the_post_thumbnail_url($product_id, 'large') ?: '',
        ];
    }

    return new WP_REST_Response($items, 200);
}

function zero_wear_get_shopier_link(WP_REST_Request $request): WP_REST_Response
{
    $shopier_url = get_option('zero_shopier_checkout_url', 'https://www.shopier.com');

    return new WP_REST_Response([
        'checkoutUrl' => esc_url_raw($shopier_url),
        'note' => 'Canlıda Shopier ödeme oluşturma/imzalama işlemini burada sunucu tarafında yapın.',
    ], 200);
}

function zero_wear_add_settings_page(): void
{
    register_setting('zero_wear_settings', 'zero_shopier_checkout_url', [
        'type' => 'string',
        'sanitize_callback' => 'esc_url_raw',
        'default' => 'https://www.shopier.com',
    ]);

    add_options_page(
        __('ZERO Wear Settings', 'zero-wear'),
        __('ZERO Wear Settings', 'zero-wear'),
        'manage_options',
        'zero-wear-settings',
        'zero_wear_render_settings_page'
    );
}
add_action('admin_menu', 'zero_wear_add_settings_page');

function zero_wear_render_settings_page(): void
{
    ?>
    <div class="wrap">
        <h1>ZERO Wear Settings</h1>
        <form method="post" action="options.php">
            <?php settings_fields('zero_wear_settings'); ?>
            <table class="form-table" role="presentation">
                <tr>
                    <th scope="row"><label for="zero_shopier_checkout_url">Shopier Checkout URL</label></th>
                    <td>
                        <input type="url" class="regular-text" id="zero_shopier_checkout_url" name="zero_shopier_checkout_url" value="<?php echo esc_attr((string) get_option('zero_shopier_checkout_url', 'https://www.shopier.com')); ?>" />
                    </td>
                </tr>
            </table>
            <?php submit_button(); ?>
        </form>
    </div>
    <?php
}
