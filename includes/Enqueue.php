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
		// The menu icon is shown on every admin page, so size it everywhere.
		wp_add_inline_style('admin-menu', '#adminmenu .toplevel_page_uploadfic .menu-top img{width:27px;height:27px;}');

		// Everything else is only needed on Uploadfic's own pages.
		if (!self::is_plugin_page($hook)) {
			return;
		}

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
		wp_set_script_translations('uploadfic-admin', 'uploadfic', UPLOADFIC_PATH . '/languages');
		wp_localize_script('uploadfic-admin', 'uploadfic', $this->get_localize_data($hook));
	}

	public function get_localize_data($hook = null)
	{

		$data = [
			'nonce'     	=> wp_create_nonce('uploadfic'),
			'isPro'     	=> false,
			'isLoggedIn'	=> is_user_logged_in(),
			'data' 			=> get_option('uploadfic_settings'),
			'userRoles' 	=> self::get_roles_for_js(),
			'currentUploadSize' => self::get_current_upload_size(),
			'serverUploadBytes' => self::get_server_upload_bytes(),
		];

		if (is_admin()) {
			$data['homeUrl'] 	= home_url();
			$data['ajaxUrl'] 	= admin_url('admin-ajax.php');
			$data['pluginUrl'] 	= UPLOADFIC_URL;
			$data['adminUrl'] 	= admin_url();
			$data['mimes']		= uploadfic_get_mime_types();
			$data['version']	= UPLOADFIC_VERSION;
			$data['settingsUrl'] = admin_url('admin.php?page=uploadfic');
			$data['uploadLimitBytes'] = (int) uploadfic_get_upload_limit_bytes();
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

	/**
	 * Whether the current admin screen is the Settings or Getting Started page.
	 *
	 * The submenu hook name starts with the translated menu title, so the
	 * page slug is checked instead of the hook for submenu pages.
	 *
	 * @param string $hook
	 * @return bool
	 */
	private static function is_plugin_page($hook)
	{
		if ('toplevel_page_uploadfic' === $hook) {
			return true;
		}

		$page = isset($_GET['page']) ? sanitize_key(wp_unslash($_GET['page'])) : '';

		return 'uploadfic-getting-started' === $page;
	}

	/**
	 * Roles for the settings screen: translated name and whether the role can
	 * use the Media Library (upload_files).
	 *
	 * @return array
	 */
	private static function get_roles_for_js()
	{
		$roles = [];
		foreach (wp_roles()->roles as $key => $role) {
			$roles[$key] = [
				'name'      => translate_user_role($role['name']),
				'canUpload' => !empty($role['capabilities']['upload_files']),
			];
		}
		return $roles;
	}

	/**
	 * Largest upload the server accepts, in bytes (the smaller of PHP's
	 * upload_max_filesize and post_max_size). 0 means unknown/unlimited.
	 *
	 * @return int
	 */
	private static function get_server_upload_bytes()
	{
		$sizes = array_filter([
			wp_convert_hr_to_bytes((string) ini_get('upload_max_filesize')),
			wp_convert_hr_to_bytes((string) ini_get('post_max_size')),
		], function ($bytes) {
			return $bytes > 0;
		});

		return empty($sizes) ? 0 : (int) min($sizes);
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
