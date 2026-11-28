<?php

namespace UPLOADFIC;

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Main
 * @since 1.0.0
 */
final class Main
{
    /**
     * The single instance of the class.
     * @var Main
     * @since 1.0.0
     */
    protected static $instance = null;

    public function __construct()
    {

        $this->includes();
        $this->init_hooks();

        do_action('uploadfic_loaded');
    }

    /**
     * Include required core files used in admin and on the frontend.
     *
     * @return void
     * @since 1.0.0
     *
     */
    public function includes()
    {
        include_once UPLOADFIC_INCLUDES . '/Enqueue.php';
        include_once UPLOADFIC_INCLUDES . '/Hooks.php';
        include_once UPLOADFIC_INCLUDES . '/Ajax.php';
        include_once UPLOADFIC_INCLUDES . '/functions.php';

        if (is_admin()) {
            include_once UPLOADFIC_INCLUDES . '/Admin.php';
        }
    }

    /**
     * Hook into actions and filters.
     *
     * @since 1.0.0
     */
    private function init_hooks()
    {
        // Plugin action links
        add_filter('plugin_action_links_' . plugin_basename(UPLOADFIC_FILE), [$this, 'plugin_action_links']);
    }

    /**
     * Plugin links
     * @since 1.0.0
     */
    public function plugin_action_links($links)
    {
        $links[] = '<a href="' . esc_url(admin_url('admin.php?page=uploadfic')) . '" >' . esc_html__('Settings', 'uploadfic') . '</a>';
        $links[] = '<a href="' . esc_url(admin_url('admin.php?page=uploadfic-getting-started')) . '" >' . esc_html__('Getting Started', 'uploadfic') . '</a>';

        return $links;
    }


    /**
     * Main Instance
     * 
     * Ensure only one instance of the Main is loaded or can be loaded.
     * @return Main
     * @since 1.0.0
     * @static
     */
    static function instance()
    {
        if (is_null(self::$instance)) {
            self::$instance = new self();
        }

        return self::$instance;
    }
}

// kickof wpforms extended
if (!function_exists('uploadfic')) {
    function uploadfic()
    {
        return Main::instance();
    }
}

uploadfic();
