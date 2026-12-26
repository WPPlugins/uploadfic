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
        add_filter('upload_mimes', array($this, 'allow_mime_types'), 10, 2);
        add_filter('wp_check_filetype_and_ext', array($this, 'check_custom_filetype'), 10, 3);
        add_filter('upload_size_limit', array( $this, 'filter_upload_size_limit' ));
        add_filter('wp_handle_upload_prefilter', array($this, 'enforce_upload_size_limit'));
        add_action('admin_notices', array($this, 'maybe_show_limit_notice'));
    }

    /**
     * Allow mime types
     *
     * Types restricted to certain roles are only added for users in one of
     * those roles, and removed for everyone else.
     *
     * @since 1.0.0
     *
     * @param  array            $mimes
     * @param  WP_User|int|null $user  The user being checked, or null for the current user.
     * @return array
     */
    public function allow_mime_types($mimes, $user = null)
    {
        $mimes_types = uploadfic_get_mime_types();
        $custom_mimes = uploadfic_get_settings('mimes');

        if (is_array($custom_mimes) && !empty($custom_mimes)) {
            foreach ($custom_mimes as $ext) {
                if (!is_string($ext)) { continue;
                }

                if (!uploadfic_user_can_upload_ext($ext, $user)) {
                    // Also drops the type if WordPress core allows it on its own.
                    $mimes = uploadfic_remove_ext_from_mimes($mimes, $ext);
                    continue;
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
            if (uploadfic_user_can_upload_ext($type['ext'], $user)) {
                $mimes[$type['ext']] = $type['mime'];
            } else {
                $mimes = uploadfic_remove_ext_from_mimes($mimes, $type['ext']);
            }
        }

        // "Who can upload" also applies while the type is switched off in
        // Uploadfic, since WordPress core may still allow it.
        $restricted = uploadfic_get_settings('mimeRoles', []);
        foreach (is_array($restricted) ? array_keys($restricted) : [] as $ext) {
            if (!uploadfic_user_can_upload_ext((string) $ext, $user)) {
                $mimes = uploadfic_remove_ext_from_mimes($mimes, (string) $ext);
            }
        }

        return $mimes;
    }

    /**
     * Accept files that WordPress's content check rejected, when the type is
     * allowed for this user and either:
     * - the content matches one of the extension's "Also accept" MIME types
     *   (built-in defaults plus the ones added in the settings), or
     * - it is an enabled custom type (trusted by extension, as before 1.0.4).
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

        // The type this user may upload for this extension, if any.
        $allowed = wp_check_filetype($filename, get_allowed_mime_types());
        if (empty($allowed['ext']) || empty($allowed['type'])) {
            return $data;
        }

        $ext = strtolower((string) $allowed['ext']);
        if (!uploadfic_user_can_upload_ext($ext)) {
            return $data;
        }

        $accepted = [
            'ext'             => $allowed['ext'],
            'type'            => $allowed['type'],
            'proper_filename' => false,
        ];

        $real = uploadfic_detect_mime($file);
        if (false !== $real && in_array($real, uploadfic_get_alternate_mimes($ext), true)) {
            return $accepted;
        }

        foreach (uploadfic_get_enabled_custom_mimes() as $type) {
            if ($type['ext'] === $ext) {
                return $accepted;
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
        $parsed = uploadfic_get_upload_limit_bytes();

        // Limit switched off or invalid: leave WordPress's limit untouched.
        if ($parsed === false) {
            return $bytes;
        }

        // Never report a limit higher than what the server can actually accept.
        return min($parsed, $bytes);
    }

    /**
     * Reject uploads above the current user's limit on the server too.
     * WordPress only applies `upload_size_limit` in the browser uploader, so
     * uploads through the REST API, other forms or plugins would skip it.
     *
     * @param  array $file A single entry from $_FILES.
     * @return array
     */
    public function enforce_upload_size_limit($file)
    {
        if (!empty($file['error']) || !isset($file['size'])) {
            return $file;
        }

        $limit = uploadfic_get_upload_limit_bytes();

        if (false !== $limit && (int) $file['size'] > $limit) {
            $file['error'] = sprintf(
                /* translators: %s: maximum upload size, e.g. 2 MB */
                __('This file is too large. The maximum upload size for your account is %s.', 'uploadfic'),
                size_format($limit)
            );
        }

        return $file;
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

        $requested_bytes = uploadfic_get_upload_limit_bytes();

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
