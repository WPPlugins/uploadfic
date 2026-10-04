<?php

/**
 * Plugin Name:       Uploadfic - Upload Any Mime Types
 * Plugin URI:        https://wordpress.org/plugins/uploadfic/
 * Description:       Uploadfic lets you enable unfiltered uploads in WordPress SVG, Excel, Docs, and more. Supports all MIME types easily and securely.
 * Version:           1.0.2
 * Requires at least: 5.2
 * Requires PHP:      7.4
 * Author:            Pluginfic
 * Author URI:        https://profiles.wordpress.org/pluginfic
 * Text Domain:       uploadfic
 * Domain Path:       /languages/
 * License:           GPL-2.0+
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 */

// If this file is called directly, abort.
if (!defined('ABSPATH')) {
	exit; // Exit if accessed directly.
}

/** define constants */
define( 'UPLOADFIC_VERSION', '1.0.2' );
define('UPLOADFIC_FILE', __FILE__);
define('UPLOADFIC_PATH', dirname(UPLOADFIC_FILE));
define('UPLOADFIC_INCLUDES', UPLOADFIC_PATH . '/includes');
define('UPLOADFIC_URL', plugins_url('', UPLOADFIC_FILE));
define('UPLOADFIC_ASSETS', UPLOADFIC_URL . '/assets');

/*
 * The code that runs during plugin activation
 *
 * @since 1.0.0
 */
register_activation_hook(UPLOADFIC_FILE, function () {

	if (! class_exists('UPLOADFIC\Install')) {
		require_once UPLOADFIC_INCLUDES . '/Install.php';
	}

	UPLOADFIC\Install::activate();
});


/**
 * The core plugin class that is used to define internationalization,
 * admin-specific hooks, and public-facing site hooks.
 *
 * @since 1.0.0
 */
add_action('plugins_loaded', function () {
	include_once UPLOADFIC_INCLUDES . '/Main.php';
});
