<?php

namespace UPLOADFIC;

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Admin
 * @since 1.0.0
 */
class Admin
{

    private static $instance = null;

    public function __construct()
    {
        add_action('admin_menu', array($this, 'register_menu'));
    }

    public function register_menu()
    {
        $slug = 'uploadfic';
        $capability = 'manage_options';

        add_menu_page(
            __('Uploadfic', 'uploadfic'),
            __('Uploadfic', 'uploadfic'),
            $capability,
            $slug,
            array($this, 'render_upload_anything_settings'),
            UPLOADFIC_ASSETS . '/images/icon.svg',
            89
        );

        add_submenu_page(
            $slug,
            __('Settings - Uploadfic', 'uploadfic'),
            __('Settings', 'uploadfic'),
            $capability,
            $slug,
        );
    }

    public function render_upload_anything_settings()
    {
        echo '<div id="uploadfic-settings" class="uploadfic-settings"></div>';
    }

    public static function instance()
    {
        if (null === self::$instance) {
            self::$instance = new self;
        }

        return self::$instance;
    }
}

Admin::instance();
