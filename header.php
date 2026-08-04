<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
    <div class="container header-inner">

        <a class="site-logo" href="<?php echo esc_url(home_url('/')); ?>">
            LILIAN <span>ATHO</span>
        </a>

        <button
            class="menu-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="primary-navigation"
            aria-label="Open navigation"
        >
            <span></span>
            <span></span>
            <span></span>
        </button>

        <nav
            class="primary-nav"
            id="primary-navigation"
            aria-label="<?php esc_attr_e('Primary navigation', 'lilian-atho'); ?>"
        >
            <?php
            if (has_nav_menu('primary')) {
                wp_nav_menu([
                    'theme_location' => 'primary',
                    'container'      => false,
                    'menu_class'     => 'menu',
                    'fallback_cb'    => false,
                ]);
            } else {
                ?>
                <ul class="menu">
                    <li><a href="#about">About</a></li>
                    <li><a href="#ventures">Ventures</a></li>
                    <li><a href="#speaking">Speaking</a></li>
                    <li><a href="#impact">Impact</a></li>
                </ul>
                <?php
            }
            ?>

            <a class="nav-cta" href="#contact">Connect</a>
        </nav>

    </div>
</header>

<main id="main-content">
