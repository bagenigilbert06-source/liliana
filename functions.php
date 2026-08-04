<?php
defined('ABSPATH') || exit;

function lilian_atho_theme_setup(): void
{
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');

    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);

    register_nav_menus([
        'primary' => __('Primary Menu', 'lilian-atho'),
    ]);
}

add_action('after_setup_theme', 'lilian_atho_theme_setup');

function lilian_atho_enqueue_assets(): void
{
    wp_enqueue_style(
        'lilian-atho-fonts',
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'lilian-atho-main',
        get_template_directory_uri() . '/assets/css/main.css',
        ['lilian-atho-fonts'],
        (string) filemtime(get_template_directory() . '/assets/css/main.css')
    );

    wp_enqueue_script(
        'lilian-atho-main',
        get_template_directory_uri() . '/assets/js/main.js',
        [],
        (string) filemtime(get_template_directory() . '/assets/js/main.js'),
        true
    );
}

add_action('wp_enqueue_scripts', 'lilian_atho_enqueue_assets');
