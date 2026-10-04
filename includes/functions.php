<?php

if(! defined('ABSPATH')) { exit;
}

/**
 * Get Uploadfic settings
 *
 * @param  string $key
 * @param  string $default
 * @return void
 */
function uploadfic_get_settings($key = null, $default = null)
{

    $settings = get_option('uploadfic_settings');

    if ($key === null) {
        return $settings;
    }

    return isset($settings[$key]) ? $settings[$key] : $default;
}


function uploadfic_get_mime_types()
{
    return [
        [
            'desc' => __('SVG Image', 'uploadfic'),
            'mime' => 'image/svg+xml',
            'ext' => 'svg',
            'category' => 'image',
        ],
        [
            'desc' => __('Android Package', 'uploadfic'),
            'mime' => 'application/vnd.android.package-archive',
            'ext' => 'apk',
            'category' => 'executable',
        ],
        [
            'desc' => __('Dts Image', 'uploadfic'),
            'mime' => 'image/jpeg',
            'ext' => 'dts',
            'category' => 'image',
        ],
        [
            'desc' => __('JSON File', 'uploadfic'),
            'mime' => 'application/json',
            'ext' => 'json',
            'category' => 'code',
        ],
        [
            'desc' => __('Cabinet File', 'uploadfic'),
            'mime' => 'application/vnd.ms-cab-compressed',
            'ext' => 'cab',
            'category' => 'archive',
        ],
        [
            'desc' => __('Word Macro-Enabled Document', 'uploadfic'),
            'mime' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'ext' => 'docm',
            'category' => 'document',
        ],
        [
            'desc' => __('Word Template', 'uploadfic'),
            'mime' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'ext' => 'dotx',
            'category' => 'document',
        ],
        [
            'desc' => __('Excel Binary Workbook', 'uploadfic'),
            'mime' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'ext' => 'xlsb',
            'category' => 'document',
        ],
        [
            'desc' => __('Excel Macro-Enabled Workbook', 'uploadfic'),
            'mime' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'ext' => 'xlsm',
            'category' => 'document',
        ],
        [
            'desc' => __('Excel Template', 'uploadfic'),
            'mime' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'ext' => 'xltx',
            'category' => 'document',
        ],
        [
            'desc' => __('PowerPoint Template', 'uploadfic'),
            'mime' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
            'ext' => 'potx',
            'category' => 'document',
        ],
        [
            'desc' => __('PowerPoint Add-in', 'uploadfic'),
            'mime' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
            'ext' => 'ppam',
            'category' => 'document',
        ],
        [
            'desc' => __('RAR Archive', 'uploadfic'),
            'mime' => 'application/x-rar',
            'ext' => 'rar',
            'category' => 'archive',
        ],
        [
            'desc' => __('Access Database', 'uploadfic'),
            'mime' => 'application/x-msaccess',
            'ext' => 'mdb',
            'category' => 'data',
        ],
        [
            'desc' => __('Project Plan', 'uploadfic'),
            'mime' => 'application/vnd.ms-office',
            'ext' => 'mpp',
            'category' => 'document',
        ],
        [
            'desc' => __('QuickTime Video', 'uploadfic'),
            'mime' => 'video/quicktime',
            'ext' => 'qt',
            'category' => 'video',
        ],
        [
            'desc' => __('MPEG Video', 'uploadfic'),
            'mime' => 'video/mpeg',
            'ext' => 'mpe',
            'category' => 'video',
        ],
        [
            'desc' => __('Tab-Separated Values', 'uploadfic'),
            'mime' => 'text/plain',
            'ext' => 'tsv',
            'category' => 'data',
        ],
        [
            'desc' => __('Flash Movie', 'uploadfic'),
            'mime' => 'application/x-shockwave-flash',
            'ext' => 'swf',
            'category' => 'video',
        ],
    ];
}

/**
 * Extensions that must never be allowed as custom MIME types.
 *
 * @return string[]
 */
function uploadfic_get_blocked_extensions()
{
    return [
        'php', 'php3', 'php4', 'php5', 'php7', 'php8', 'phtml', 'phar', 'pht', 'phps',
        'exe', 'sh', 'bash', 'bat', 'cmd', 'com', 'msi', 'cgi', 'pl', 'py', 'asp', 'aspx',
        'jsp', 'htaccess', 'htpasswd', 'ini', 'dll', 'scr', 'vbs', 'ps1',
    ];
}

/**
 * Allowed categories for custom MIME entries.
 *
 * @return string[]
 */
function uploadfic_get_mime_categories()
{
    return ['image', 'video', 'audio', 'archive', 'code', 'document', 'data', 'executable', 'other'];
}

/**
 * Validate and normalise a list of custom MIME entries.
 *
 * @param  mixed $list Raw list of [ext, mime, desc, category] entries.
 * @return array{0: array, 1: string} Clean entries and an error message ('' when valid).
 */
function uploadfic_validate_custom_mimes($list)
{
    if (!is_array($list)) {
        return [[], ''];
    }

    $builtin = wp_list_pluck(uploadfic_get_mime_types(), 'ext');
    $blocked = uploadfic_get_blocked_extensions();
    $clean   = [];
    $seen    = [];

    foreach ($list as $item) {
        if (!is_array($item)) {
            return [[], __('Invalid custom MIME entry.', 'uploadfic')];
        }

        $ext  = strtolower(ltrim(trim((string) ($item['ext'] ?? '')), '.'));
        $mime = strtolower(trim((string) ($item['mime'] ?? '')));

        if (!preg_match('/^[a-z0-9]{1,10}$/', $ext)) {
            /* translators: %s: file extension */
            return [[], sprintf(__('Invalid extension: %s', 'uploadfic'), $ext)];
        }
        if (in_array($ext, $blocked, true)) {
            /* translators: %s: file extension */
            return [[], sprintf(__('The extension .%s is not allowed for security reasons.', 'uploadfic'), $ext)];
        }
        if (in_array($ext, $builtin, true) || isset($seen[$ext])) {
            /* translators: %s: file extension */
            return [[], sprintf(__('The extension .%s already exists.', 'uploadfic'), $ext)];
        }
        if (strlen($mime) > 127 || !preg_match('/^[a-z0-9][a-z0-9.+_-]*\/[a-z0-9][a-z0-9.+_-]*$/', $mime)) {
            /* translators: %s: MIME type */
            return [[], sprintf(__('Invalid MIME type: %s', 'uploadfic'), $mime)];
        }
        if (strpos($mime, 'php') !== false || in_array($mime, ['text/html', 'application/xhtml+xml', 'application/x-sh', 'application/x-msdownload'], true)) {
            /* translators: %s: MIME type */
            return [[], sprintf(__('The MIME type %s is not allowed for security reasons.', 'uploadfic'), $mime)];
        }

        $desc = mb_substr(sanitize_text_field((string) ($item['desc'] ?? '')), 0, 100);
        $cat  = (string) ($item['category'] ?? '');

        $seen[$ext] = true;
        $clean[]    = [
            'ext'      => $ext,
            'mime'     => $mime,
            'desc'     => $desc !== '' ? $desc : strtoupper($ext) . ' ' . __('File', 'uploadfic'),
            'category' => in_array($cat, uploadfic_get_mime_categories(), true) ? $cat : 'other',
        ];
    }

    return [$clean, ''];
}

/**
 * Get custom MIME entries that are stored, valid and enabled.
 *
 * @return array[]
 */
function uploadfic_get_enabled_custom_mimes()
{
    $enabled = uploadfic_get_settings('mimes');
    if (!is_array($enabled) || empty($enabled)) {
        return [];
    }

    $enabled = array_map('strval', $enabled);
    $custom  = [];

    foreach ((array) uploadfic_get_settings('customMimes', []) as $item) {
        // Re-validate one by one so a single bad entry can't block the rest.
        list($clean) = uploadfic_validate_custom_mimes([$item]);
        if (!empty($clean) && in_array($clean[0]['ext'], $enabled, true)) {
            $custom[] = $clean[0];
        }
    }

    return $custom;
}

function uploadfic_sanitize_array($array)
{
    foreach ($array as $key => &$value) {
        if (is_array($value)) {
            $value = uploadfic_sanitize_array($value);
        } elseif (in_array($value, ['true', 'false'])) {
            $value = filter_var($value, FILTER_VALIDATE_BOOLEAN);
        } elseif (is_numeric($value)) {
            if (strpos($value, '.') !== false) {
                $value = floatval($value);
            } elseif (filter_var($value, FILTER_VALIDATE_INT) !== false && $value <= PHP_INT_MAX) {
                $value = intval($value);
            } else {
                // Keep large integers or non-integer values as string
                $value = sanitize_text_field($value);
            }
        } else {
            $value = wp_kses_post($value);
        }
    }
    return $array;
}

/**
 * Parse size to bytes
 *
 * @param string $input
 * @return int|false Returns the size in bytes, or false if the input is invalid.
 */
function uploadfic_parse_size_to_bytes( $input )
{
    $input = trim((string) $input);

    if ($input === '' ) {
        return false;
    }

    // Match number + optional unit (KB, MB, GB, K, M, G - case insensitive).
    if (! preg_match('/^([0-9]*\.?[0-9]+)\s*(KB|MB|GB|K|M|G)?$/i', $input, $m) ) {
        return false;
    }

    $number = (float) $m[1];
    $unit   = isset($m[2]) ? strtoupper($m[2]) : '';

    if ($number <= 0 ) {
        return false;
    }

    switch ( $unit ) {
    case 'GB':
    case 'G':
        $bytes = $number * 1024 * 1024 * 1024;
        break;
    case 'KB':
    case 'K':
        $bytes = $number * 1024;
        break;
    case 'MB':
    case 'M':
    case '': // No unit given -> assume MB.
        $bytes = $number * 1024 * 1024;
        break;
    default:
        return false;
    }

    return (int) round($bytes);
}
