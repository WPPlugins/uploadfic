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
        add_filter('wp_check_filetype_and_ext', array($this, 'check_custom_filetype'), 10, 3);
        add_filter('upload_size_limit', array( $this, 'filter_upload_size_limit' ));
        add_action('plugins_loaded', array($this, 'runtime_settings'), 1);
        add_action('admin_notices', array($this, 'maybe_show_limit_notice'));
    }

    /**
     * Allow mime types
     *
     * @since 1.0.0
     *
     * @param  array $mimes
     * @return array
     */
    public function allow_mime_types($mimes)
    {
        $mimes_types = uploadfic_get_mime_types();
        $custom_mimes = uploadfic_get_settings('mimes');

        if (is_array($custom_mimes) && !empty($custom_mimes)) {
            foreach ($custom_mimes as $ext) {
                if (!is_string($ext)) { continue;
                }

                foreach ($mimes_types as $type) {
                    if (isset($type['ext']) && $type['ext'] === $ext) {
                        $mimes[$ext] = $type['mime'];
                        break;
                    }
                }
            }
        }

        foreach (uploadfic_get_enabled_custom_mimes() as $type) {
            $mimes[$type['ext']] = $type['mime'];
        }

        return $mimes;
    }

    /**
     * Trust the extension/MIME of enabled custom types when WordPress's
     * content check can't confirm them.
     *
     * @param  array  $data     Values for extension, mime type and corrected filename.
     * @param  string $file     Full path to the file.
     * @param  string $filename The name of the file.
     * @return array
     */
    public function check_custom_filetype($data, $file, $filename)
    {
        if (!empty($data['ext']) && !empty($data['type'])) {
            return $data;
        }

        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));

        foreach (uploadfic_get_enabled_custom_mimes() as $type) {
            if ($type['ext'] === $ext) {
                return [
                    'ext'             => $ext,
                    'type'            => $type['mime'],
                    'proper_filename' => false,
                ];
            }
        }

        return $data;
    }

    /**
     * Filter WordPress's own reported upload size limit.
     * 
     * @param  int $bytes The current upload size limit in bytes.
     * @return int The modified upload size limit in bytes.
     */
    public function filter_upload_size_limit( $bytes )
    {
        $default = '2MB';
        $stored  = uploadfic_get_settings('uploadMaxFileSizeLimit', $default);
        $parsed  = uploadfic_parse_size_to_bytes($stored);

        if ($parsed === false) {
            $parsed = uploadfic_parse_size_to_bytes($default);
        }
        if ($parsed === false) {
            return $bytes;
        }

        // Never report a limit higher than what the server can actually accept.
        return min($parsed, $bytes);
    }

    public function runtime_settings()
    {
        $filesize_limit  = uploadfic_get_settings('uploadMaxFileSizeLimit', '2MB');
        if (!empty($filesize_limit)) {
         	// phpcs:ignore Squiz.PHP.DiscouragedFunctions.Discouraged
            @ini_set('upload_max_filesize', $filesize_limit);

			// phpcs:ignore Squiz.PHP.DiscouragedFunctions.Discouraged
            @ini_set('post_max_size', $filesize_limit);
        }
    }

        /**
         * Show an admin notice if the plugin's configured upload limit
         * exceeds what the server can actually accept, so the site admin
         * knows to fix it in php.ini / .htaccess / nginx.conf / vhost
         * config rather than assuming the plugin setting alone is enough.
         *
         * @since 1.0.0
         */
    public function maybe_show_limit_notice()
    {
        if (!current_user_can('manage_options')) {
            return;
        }

        $default        = '2MB';
        $stored         = uploadfic_get_settings('uploadMaxFileSizeLimit', $default);
        $requested_bytes = uploadfic_parse_size_to_bytes($stored);

        if ($requested_bytes === false) {
            return;
        }

        $actual_bytes = wp_max_upload_size();

        if ($requested_bytes > $actual_bytes) {
            $requested_readable = size_format($requested_bytes);
            $actual_readable    = size_format($actual_bytes);

            printf(
                '<div class="notice notice-warning is-dismissible"><p>%s</p></div>',
                sprintf(
                    /* translators: 1: configured limit, 2: actual server limit */
                    esc_html__('Uploadfic: your configured upload limit (%1$s) exceeds what this server currently allows (%2$s). Update upload_max_filesize and post_max_size in php.ini, and any web server body-size limit (Apache LimitRequestBody / mod_security SecRequestBodyLimit, or Nginx client_max_body_size), then reload the server.', 'uploadfic'),
                    esc_html($requested_readable),
                    esc_html($actual_readable)
                )
            );
        }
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
