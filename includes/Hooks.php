<?php

namespace UPLOADFIC;

defined('ABSPATH') || exit();

class Hooks
{

	private static $instance = null;

	/**
	 * Constructor
	 */
	public function __construct()
	{
		add_filter('upload_mimes', array($this, 'allow_mime_types'));
	}

	/**
	 * Allow mime types
	 *
	 * @since 1.0.0
	 *
	 * @param array $mimes
	 * @return array
	 */
	public function allow_mime_types($mimes)
	{
		$mimes_types = uploadfic_get_mime_types();
		$custom_mimes = uploadfic_get_settings('mimes');

		if (is_array($custom_mimes) && !empty($custom_mimes)) {
			foreach ($custom_mimes as $ext) {
				if (!is_string($ext)) continue;

				foreach ($mimes_types as $type) {
					if (isset($type['ext']) && $type['ext'] === $ext) {
						$mimes[$ext] = $type['mime'];
						break;
					}
				}
			}
		}

		return $mimes;
	}

	public static function instance()
	{
		if (null === self::$instance) {
			self::$instance = new self;
		}

		return self::$instance;
	}
}

Hooks::instance();
