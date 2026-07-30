<?php

namespace UPLOADFIC;

if (! defined('ABSPATH')) exit;

class Enqueue
{

	private static $instance = null;

	public function __construct()
	{
		// Admin scripts
		add_action('admin_enqueue_scripts', array($this, 'admin_scripts'));
	}

	/**
	 * Admin Assets
	 *
	 * @param [type] $hook
	 * @return void
	 */
	public function admin_scripts($hook)
	{

		// Styles
		$style_deps = array('wp-components');

		wp_enqueue_style('uploadfic-swal', UPLOADFIC_URL . '/assets/vendor/sweetalert2/sweetalert2.min.css', $style_deps, '11.4.8');

		wp_enqueue_style('uploadfic-admin', UPLOADFIC_URL . '/assets/css/admin.css', $style_deps, UPLOADFIC_VERSION);

		// default dependencies
		$deps = array(
			'jquery',
			'wp-util',
			'wp-i18n',
			'wp-element',
			'wp-components',
		);

		wp_enqueue_script('uploadfic-swal', UPLOADFIC_URL . '/assets/vendor/sweetalert2/sweetalert2.min.js', $deps, '11.4.8', true);
		wp_enqueue_script('uploadfic-admin', UPLOADFIC_URL . '/assets/js/admin.js', $deps, UPLOADFIC_VERSION, true);
		wp_localize_script('uploadfic-admin', 'uploadfic', $this->get_localize_data($hook));
	}

	public function get_localize_data($hook = null)
	{

		$data = [
			'nonce'     	=> wp_create_nonce('uploadfic'),
			'isPro'     	=> false,
			'isLoggedIn'	=> is_user_logged_in(),
			'data' 			=> get_option('uploadfic_settings'),
		];

		if (is_admin()) {
			$data['homeUrl'] 	= home_url();
			$data['ajaxUrl'] 	= admin_url('admin-ajax.php');
			$data['pluginUrl'] 	= UPLOADFIC_URL;
			$data['adminUrl'] 	= admin_url();
			$data['mimes']		= uploadfic_get_mime_types();
		}

		return apply_filters('uploadfic_localize_data', $data, $hook);
	}

	public static function instance()
	{
		if (null === self::$instance) {
			self::$instance = new self;
		}

		return self::$instance;
	}
}

Enqueue::instance();
