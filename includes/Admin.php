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

    const GETTING_STARTED_SLUG = 'uploadfic-getting-started';

    private static $instance = null;

    public function __construct()
    {
        add_action('admin_menu', array($this, 'register_menu'));
        add_action('admin_init', array($this, 'maybe_dismiss_welcome_notice'));
        add_action('admin_notices', array($this, 'maybe_show_welcome_notice'));
        add_filter('admin_body_class', array($this, 'admin_body_class'));
    }

    /**
     * Mark the Getting Started screen so its hero can span the full width.
     *
     * @param string $classes
     * @return string
     */
    public function admin_body_class($classes)
    {
        $page = isset($_GET['page']) ? sanitize_key(wp_unslash($_GET['page'])) : '';

        if (self::GETTING_STARTED_SLUG === $page) {
            $classes .= ' uploadfic-getting-started-page';
        }

        return $classes;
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

        $hook = add_submenu_page(
            $slug,
            __('Getting Started - Uploadfic', 'uploadfic'),
            __('Getting Started', 'uploadfic'),
            $capability,
            self::GETTING_STARTED_SLUG,
            array($this, 'render_getting_started')
        );

        // Opening the page counts as seeing the welcome notice.
        add_action('load-' . $hook, array(__CLASS__, 'clear_welcome_notice'));
    }

    public function render_upload_anything_settings()
    {
        echo '<div id="uploadfic-settings" class="uploadfic-settings"></div>';
    }

    public function render_getting_started()
    {
        echo '<div id="uploadfic-getting-started" class="uploadfic-getting-started"></div>';
    }

    /**
     * URL of the Getting Started page.
     *
     * @return string
     */
    public static function getting_started_url()
    {
        return admin_url('admin.php?page=' . self::GETTING_STARTED_SLUG);
    }

    /**
     * Stop showing the welcome notice.
     */
    public static function clear_welcome_notice()
    {
        delete_option('uploadfic_show_welcome');
    }

    /**
     * Handle the notice's "Dismiss" link.
     */
    public function maybe_dismiss_welcome_notice()
    {
        if (empty($_GET['uploadfic_dismiss_welcome']) || !current_user_can('manage_options')) {
            return;
        }

        check_admin_referer('uploadfic_dismiss_welcome');
        self::clear_welcome_notice();

        wp_safe_redirect(remove_query_arg(array('uploadfic_dismiss_welcome', '_wpnonce')));
        exit;
    }

    /**
     * One-time welcome notice after the plugin is first activated.
     */
    public function maybe_show_welcome_notice()
    {
        if (!get_option('uploadfic_show_welcome') || !current_user_can('manage_options')) {
            return;
        }

        // Not on Uploadfic's own pages: the menu is right there.
        $page = isset($_GET['page']) ? sanitize_key(wp_unslash($_GET['page'])) : '';
        if (in_array($page, array('uploadfic', self::GETTING_STARTED_SLUG), true)) {
            return;
        }

        $dismiss_url = wp_nonce_url(add_query_arg('uploadfic_dismiss_welcome', '1'), 'uploadfic_dismiss_welcome');

        printf(
            '<div class="notice notice-info uploadfic-welcome-notice"><p><strong>%1$s</strong> %2$s</p><p><a href="%3$s" class="button button-primary">%4$s</a> <a href="%5$s" class="button-link">%6$s</a></p></div>',
            esc_html__('Thanks for installing Uploadfic!', 'uploadfic'),
            esc_html__('Choose which file types your site accepts, who can upload them and how big they can be.', 'uploadfic'),
            esc_url(self::getting_started_url()),
            esc_html__('Get started', 'uploadfic'),
            esc_url($dismiss_url),
            esc_html__('Dismiss', 'uploadfic')
        );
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
