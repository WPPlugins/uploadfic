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
