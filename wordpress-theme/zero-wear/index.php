<?php
if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>
<main class="site-container" style="padding:2rem 0;">
  <h1><?php bloginfo('name'); ?></h1>
  <p><?php bloginfo('description'); ?></p>
</main>
<?php get_footer(); ?>
