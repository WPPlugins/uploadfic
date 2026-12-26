<?php

namespace UPLOADFIC;

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Ajax
 * @since 1.0.0
 */
class Ajax
{

    private static $instance = null;

    public function __construct()
    {
        add_action('wp_ajax_uploadfic_get_settings', array($this, 'get_settings'));
        add_action('wp_ajax_uploadfic_save_settings', array($this, 'save_settings'));
        add_action('wp_ajax_uploadfic_check_file', array($this, 'check_file'));
    }

    /**
     * Upload checker: report how WordPress and Uploadfic would treat a file,
     * without saving it. PHP deletes the temporary upload when the request ends.
     *
     * @since 1.0.4
     */
    public function check_file()
    {
        if (!check_ajax_referer('uploadfic', 'nonce', false)) {
            wp_send_json_error(__('Invalid nonce', 'uploadfic'));
        }
        if (!current_user_can('manage_options')) {
            wp_send_json_error(__('You do not have permission to check files.', 'uploadfic'));
        }

        // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Checked field by field below.
        $upload = isset($_FILES['file']) && is_array($_FILES['file']) ? $_FILES['file'] : null;

        if (!$upload || !empty($upload['error']) || empty($upload['tmp_name']) || !is_uploaded_file($upload['tmp_name'])) {
            $error = $upload && UPLOAD_ERR_INI_SIZE === (int) $upload['error']
                ? __('This file is larger than your server accepts, so it could not be checked.', 'uploadfic')
                : __('The file could not be read. Please try again.', 'uploadfic');
            wp_send_json_error($error);
        }

        $tmp      = $upload['tmp_name'];
        $filename = sanitize_file_name(wp_unslash((string) $upload['name']));
        $size     = (int) $upload['size'];
        $ext      = strtolower(pathinfo($filename, PATHINFO_EXTENSION));

        // How Uploadfic knows the extension.
        $builtin = [];
        foreach (uploadfic_get_mime_types() as $type) {
            $builtin[$type['ext']] = $type;
        }
        $custom = [];
        foreach ((array) uploadfic_get_settings('customMimes', []) as $item) {
            if (is_array($item) && !empty($item['ext'])) {
                $custom[strtolower((string) $item['ext'])] = $item;
            }
        }
        $enabled = array_map('strval', (array) uploadfic_get_settings('mimes', []));
        $core    = wp_check_filetype($filename, wp_get_mime_types());

        if (in_array($ext, uploadfic_get_blocked_extensions(), true)) {
            $source = 'blocked';
        } elseif (isset($builtin[$ext])) {
            $source = 'builtin';
        } elseif (isset($custom[$ext])) {
            $source = 'custom';
        } elseif (!empty($core['ext'])) {
            $source = 'core';
        } else {
            $source = 'unknown';
        }

        $is_enabled = in_array($ext, $enabled, true) || 'core' === $source;
        $expected   = wp_check_filetype($filename, get_allowed_mime_types());
        $real       = uploadfic_detect_mime($tmp);
        $result     = wp_check_filetype_and_ext($tmp, $filename);
        $accepted   = !empty($result['ext']) && !empty($result['type']);

        // Per role: Media Library access, type allowed, size limit.
        $server = wp_max_upload_size();
        $roles  = [];
        foreach (wp_roles()->roles as $key => $role) {
            $restricted = uploadfic_get_settings('mimeRoles', []);
            $type_ok    = $is_enabled && 'blocked' !== $source
                && (empty($restricted[$ext]) || in_array($key, (array) $restricted[$ext], true));
            $limit      = uploadfic_get_role_limit_bytes($key);
            $limit      = false === $limit ? $server : min($limit, $server);

            $roles[] = [
                'key'       => $key,
                'name'      => translate_user_role($role['name']),
                'canUpload' => !empty($role['capabilities']['upload_files']),
                'typeOk'    => $type_ok,
                'limit'     => (int) $limit,
                'sizeOk'    => $size <= $limit,
            ];
        }

        // What to suggest.
        $action = 'none';
        if ('blocked' === $source) {
            $action = 'blocked';
        } elseif ('unknown' === $source) {
            $action = $real && !uploadfic_is_blocked_mime($real) && preg_match('/^[a-z0-9]{1,10}$/', $ext) ? 'add_custom' : 'none';
        } elseif (!$is_enabled) {
            $action = 'enable';
        } elseif (!$accepted && $real && !uploadfic_is_blocked_mime($real)) {
            $action = 'accept_alt';
        }

        wp_send_json_success([
            'filename'   => $filename,
            'ext'        => $ext,
            'size'       => $size,
            'source'     => $source,
            'enabled'    => $is_enabled,
            'expected'   => $expected['type'] ? $expected['type'] : ($core['type'] ? $core['type'] : ''),
            'detected'   => $real ? $real : '',
            'alternates' => uploadfic_get_alternate_mimes($ext),
            'accepted'   => $accepted,
            'serverMax'  => (int) $server,
            'roles'      => $roles,
            'action'     => $action,
        ]);
    }

    /**
     * Get Settings
     * @since 1.0.0
     */
    public function get_settings()
    {
        // Check nonce
        if (!check_ajax_referer('uploadfic', 'nonce', false)) {
            wp_send_json_error(__('Invalid nonce', 'uploadfic'));
        }
        // Check permission
        if (!current_user_can('manage_options')) {
            wp_send_json_error(__('You do not have permission to get tables', 'uploadfic'));
        }

        $data = get_option('uploadfic_settings');

        // check data is array
        $data = !empty($data) ? $data : [];

        wp_send_json_success([
            'data' => $data,
        ]);
    }

    /**
     * Save Settings
     *
     * @return void
     */
    public function save_settings()
    {
        // Check nonce
        if (!check_ajax_referer('uploadfic', 'nonce', false)) {
            wp_send_json_error(__('Invalid nonce', 'uploadfic'));
        }
        // Check permission
        if (!current_user_can('manage_options')) {
            wp_send_json_error(__('You do not have permission to get tables', 'uploadfic'));
        }

        $data = ! empty($_POST['data']) ? uploadfic_sanitize_array($_POST['data']) : [];

        if (empty($data)) {
            wp_send_json_error();
            return;
        }

        if (isset($data['customMimes'])) {
            list($custom, $error) = uploadfic_validate_custom_mimes($data['customMimes']);
            if ($error !== '') {
                wp_send_json_error($error);
                return;
            }
            $data['customMimes'] = $custom;
        }

        $general = trim((string) ($data['uploadMaxFileSizeLimit'] ?? ''));
        if ($general !== '' && false === uploadfic_parse_size_to_bytes($general)) {
            /* translators: %s: entered size */
            wp_send_json_error(sprintf(__('Invalid upload size limit: %s. Use a number with MB or GB, e.g. 50MB.', 'uploadfic'), $general));
            return;
        }

        $data['mimeRoles']      = uploadfic_validate_mime_roles($data['mimeRoles'] ?? []);
        $data['mimeAlternates'] = uploadfic_validate_mime_alternates($data['mimeAlternates'] ?? []);

        list($role_limits, $error) = uploadfic_validate_role_size_limits($data['uploadMaxFileSizeLimitByRole'] ?? []);
        if ($error !== '') {
            wp_send_json_error($error);
            return;
        }
        $data['uploadMaxFileSizeLimitByRole'] = $role_limits;

        // Keep every enabled extension a string (sanitize casts numeric ones to int).
        if (isset($data['mimes']) && is_array($data['mimes'])) {
            $data['mimes'] = array_values(array_map('strval', $data['mimes']));
        }

        update_option('uploadfic_settings', $data);
        wp_send_json_success('Success');
    }

    public static function instance()
    {
        if (null === self::$instance) {
            self::$instance = new self;
        }

        return self::$instance;
    }
}

Ajax::instance();
