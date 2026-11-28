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

        $data['mimeRoles'] = uploadfic_validate_mime_roles($data['mimeRoles'] ?? []);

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
