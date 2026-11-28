<?php

namespace UPLOADFIC;

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Install
 * @since 1.0.0
 */
class Install
{
    /**
     * Plugin activation stuffs
     *
     * @since 1.0.0
     */
    public static function activate()
    {
        self::create_default_data();
        self::queue_welcome_notice();
    }

    /**
     * Show the welcome notice once, on the first activation only.
     *
     * @since 1.0.3
     */
    private static function queue_welcome_notice()
    {
        if (get_option('uploadfic_welcome_queued')) {
            return;
        }

        update_option('uploadfic_welcome_queued', 1, false);
        update_option('uploadfic_show_welcome', 1, false);
    }

    /**
     * Create plugin settings default data
     *
     * @since 1.0.0
     */
    private static function create_default_data()
    {

        $version      = get_option('uploadfic_version');
        $install_time = get_option('uploadfic_install_time', '');
        $settings     = get_option('uploadfic_settings');

        if (empty($version)) {
            update_option('uploadfic_version', UPLOADFIC_VERSION);
        }

        if (empty($settings)) {
            update_option('uploadfic_settings', array(
                'mimes' => array('svg')
            ));
        }

        if (empty($install_time)) {
            update_option('uploadfic_install_time', current_time('timestamp'));
        }
    }
}
