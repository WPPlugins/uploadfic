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
			'userRoles' 	=> wp_roles()->roles,
			'currentUploadSize' => self::get_current_upload_size(),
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

	private static function get_current_upload_size()
	{
		$upload_max = ini_get('upload_max_filesize');
		$post_max   = ini_get('post_max_size');

		$bytes = 0;
		if (!empty($upload_max)) {
			$last = strtolower($upload_max[strlen($upload_max) - 1]);
			switch ($last) {
				case 'g': $bytes = floatval($upload_max) * 1024 * 1024 * 1024; break;
				case 'm': $bytes = floatval($upload_max) * 1024 * 1024; break;
				case 'k': $bytes = floatval($upload_max) * 1024; break;
				default:  $bytes = floatval($upload_max);
			}
		}
		if (!empty($post_max)) {
			$last = strtolower($post_max[strlen($post_max) - 1]);
			switch ($last) {
				case 'g': $bytes = min($bytes, floatval($post_max) * 1024 * 1024 * 1024); break;
				case 'm': $bytes = min($bytes, floatval($post_max) * 1024 * 1024); break;
				case 'k': $bytes = min($bytes, floatval($post_max) * 1024); break;
				default:  $bytes = min($bytes, floatval($post_max));
			}
		}

		if ($bytes >= 1024 * 1024) {
			return round($bytes / (1024 * 1024)) . 'MB';
		} elseif ($bytes >= 1024) {
			return round($bytes / 1024) . 'KB';
		}
		return $bytes . ' bytes';
	}
}

Enqueue::instance();
