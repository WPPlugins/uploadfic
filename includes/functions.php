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

/**
 * Built-in file types.
 *
 * `mime` is the type Uploadfic registers. `alt` lists other MIME types that
 * PHP's content check reports for real files of this kind; uploads whose
 * detected type is one of them are accepted too (see Hooks::check_custom_filetype).
 * MIME types match WordPress core where core knows the extension.
 *
 * @return array[]
 */
function uploadfic_get_mime_types()
{
    $office_zip = ['application/zip', 'application/octet-stream'];

    return [
        [
            'desc'     => __('SVG Image', 'uploadfic'),
            'mime'     => 'image/svg+xml',
            'ext'      => 'svg',
            'category' => 'image',
            'alt'      => ['image/svg', 'text/xml', 'application/xml'],
        ],
        [
            'desc'     => __('Android Package', 'uploadfic'),
            'mime'     => 'application/vnd.android.package-archive',
            'ext'      => 'apk',
            'category' => 'executable',
            'alt'      => ['application/zip', 'application/java-archive', 'application/octet-stream'],
        ],
        [
            'desc'     => __('JSON File', 'uploadfic'),
            'mime'     => 'application/json',
            'ext'      => 'json',
            'category' => 'code',
            'alt'      => ['text/plain', 'text/json'],
        ],
        [
            'desc'     => __('Cabinet File', 'uploadfic'),
            'mime'     => 'application/vnd.ms-cab-compressed',
            'ext'      => 'cab',
            'category' => 'archive',
            'alt'      => ['application/octet-stream'],
        ],
        [
            'desc'     => __('Word Macro-Enabled Document', 'uploadfic'),
            'mime'     => 'application/vnd.ms-word.document.macroEnabled.12',
            'ext'      => 'docm',
            'category' => 'document',
            'alt'      => $office_zip,
        ],
        [
            'desc'     => __('Word Template', 'uploadfic'),
            'mime'     => 'application/vnd.openxmlformats-officedocument.wordprocessingml.template',
            'ext'      => 'dotx',
            'category' => 'document',
            'alt'      => $office_zip,
        ],
        [
            'desc'     => __('Excel Binary Workbook', 'uploadfic'),
            'mime'     => 'application/vnd.ms-excel.sheet.binary.macroEnabled.12',
            'ext'      => 'xlsb',
            'category' => 'document',
            'alt'      => $office_zip,
        ],
        [
            'desc'     => __('Excel Macro-Enabled Workbook', 'uploadfic'),
            'mime'     => 'application/vnd.ms-excel.sheet.macroEnabled.12',
            'ext'      => 'xlsm',
            'category' => 'document',
            'alt'      => $office_zip,
        ],
        [
            'desc'     => __('Excel Template', 'uploadfic'),
            'mime'     => 'application/vnd.openxmlformats-officedocument.spreadsheetml.template',
            'ext'      => 'xltx',
            'category' => 'document',
            'alt'      => $office_zip,
        ],
        [
            'desc'     => __('PowerPoint Template', 'uploadfic'),
            'mime'     => 'application/vnd.openxmlformats-officedocument.presentationml.template',
            'ext'      => 'potx',
            'category' => 'document',
            'alt'      => $office_zip,
        ],
        [
            'desc'     => __('PowerPoint Add-in', 'uploadfic'),
            'mime'     => 'application/vnd.ms-powerpoint.addin.macroEnabled.12',
            'ext'      => 'ppam',
            'category' => 'document',
            'alt'      => $office_zip,
        ],
        [
            'desc'     => __('RAR Archive', 'uploadfic'),
            'mime'     => 'application/rar',
            'ext'      => 'rar',
            'category' => 'archive',
            'alt'      => ['application/x-rar', 'application/x-rar-compressed', 'application/vnd.rar', 'application/octet-stream'],
        ],
        [
            'desc'     => __('Access Database', 'uploadfic'),
            'mime'     => 'application/vnd.ms-access',
            'ext'      => 'mdb',
            'category' => 'data',
            'alt'      => ['application/x-msaccess', 'application/octet-stream'],
        ],
        [
            'desc'     => __('Project Plan', 'uploadfic'),
            'mime'     => 'application/vnd.ms-project',
            'ext'      => 'mpp',
            'category' => 'document',
            'alt'      => ['application/vnd.ms-office', 'application/x-ole-storage', 'application/octet-stream'],
        ],
        [
            'desc'     => __('QuickTime Video', 'uploadfic'),
            'mime'     => 'video/quicktime',
            'ext'      => 'qt',
            'category' => 'video',
            'alt'      => [],
        ],
        [
            'desc'     => __('MPEG Video', 'uploadfic'),
            'mime'     => 'video/mpeg',
            'ext'      => 'mpe',
            'category' => 'video',
            'alt'      => [],
        ],
        [
            'desc'     => __('Tab-Separated Values', 'uploadfic'),
            'mime'     => 'text/tab-separated-values',
            'ext'      => 'tsv',
            'category' => 'data',
            'alt'      => ['text/plain', 'text/csv'],
        ],
    ];
}

/**
 * Whether a MIME type is too risky to register or accept, e.g. HTML or PHP.
 *
 * @param  string $mime MIME type.
 * @return bool
 */
function uploadfic_is_blocked_mime($mime)
{
    $mime = strtolower((string) $mime);

    return strpos($mime, 'php') !== false || in_array($mime, [
        'text/html', 'application/xhtml+xml', 'application/x-sh', 'application/x-msdownload',
        'application/x-httpd-php', 'text/javascript', 'application/javascript', 'application/x-executable',
    ], true);
}

/**
 * Whether a string is a well-formed MIME type.
 *
 * @param  string $mime MIME type.
 * @return bool
 */
function uploadfic_is_valid_mime($mime)
{
    $mime = (string) $mime;

    return strlen($mime) <= 127 && (bool) preg_match('/^[a-z0-9][a-z0-9.+_-]*\/[a-z0-9][a-z0-9.+_-]*$/', $mime);
}

/**
 * Other MIME types accepted for an extension: the built-in defaults plus the
 * ones added in the settings ("Also accept").
 *
 * @param  string $ext File extension.
 * @return string[]
 */
function uploadfic_get_alternate_mimes($ext)
{
    $alt = [];

    foreach (uploadfic_get_mime_types() as $type) {
        if ($type['ext'] === $ext && !empty($type['alt'])) {
            $alt = $type['alt'];
            break;
        }
    }

    $saved = uploadfic_get_settings('mimeAlternates', []);
    if (is_array($saved) && !empty($saved[$ext]) && is_array($saved[$ext])) {
        $alt = array_merge($alt, array_map('strval', $saved[$ext]));
    }

    return array_values(array_unique(array_filter($alt, function ($mime) {
        return uploadfic_is_valid_mime($mime) && !uploadfic_is_blocked_mime($mime);
    })));
}

/**
 * Validate the "Also accept" map: { ext: [mime, ...] }.
 * Malformed or risky MIME types are dropped, and so are empty lists.
 *
 * @param  mixed $map Raw map from the settings screen.
 * @return array
 */
function uploadfic_validate_mime_alternates($map)
{
    if (!is_array($map)) {
        return [];
    }

    $clean = [];

    foreach ($map as $ext => $mimes) {
        $ext = strtolower((string) $ext);
        if (!preg_match('/^[a-z0-9]{1,10}$/', $ext) || !is_array($mimes)) {
            continue;
        }

        $list = [];
        foreach ($mimes as $mime) {
            $mime = strtolower(trim((string) $mime));
            if (uploadfic_is_valid_mime($mime) && !uploadfic_is_blocked_mime($mime) && !in_array($mime, $list, true)) {
                $list[] = $mime;
            }
        }

        if (!empty($list)) {
            $clean[$ext] = array_slice($list, 0, 20);
        }
    }

    return $clean;
}

/**
 * The MIME type PHP detects from a file's content, or false when it can't tell.
 *
 * @param  string $file Path to the file.
 * @return string|false
 */
function uploadfic_detect_mime($file)
{
    if (!is_readable($file) || !function_exists('finfo_open')) {
        return false;
    }

    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime  = $finfo ? finfo_file($finfo, $file) : false;
    if ($finfo) {
        finfo_close($finfo);
    }

    return is_string($mime) && $mime !== '' ? strtolower($mime) : false;
}

/**
 * Remove an extension from a MIME list, including from combined keys that
 * WordPress core uses, such as `mov|qt`.
 *
 * @param  array  $mimes Extension pattern => MIME type.
 * @param  string $ext   Extension to remove.
 * @return array
 */
function uploadfic_remove_ext_from_mimes($mimes, $ext)
{
    foreach ($mimes as $pattern => $mime) {
        $exts = explode('|', (string) $pattern);
        if (!in_array($ext, $exts, true)) {
            continue;
        }

        unset($mimes[$pattern]);
        $rest = array_diff($exts, [$ext]);
        if (!empty($rest)) {
            $mimes[implode('|', $rest)] = $mime;
        }
    }

    return $mimes;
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
        if (!uploadfic_is_valid_mime($mime)) {
            /* translators: %s: MIME type */
            return [[], sprintf(__('Invalid MIME type: %s', 'uploadfic'), $mime)];
        }
        if (uploadfic_is_blocked_mime($mime)) {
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
 * Resolve a user the way WordPress passes it to `upload_mimes`.
 *
 * @param  WP_User|int|null $user User object, user ID, or null for the current user.
 * @return WP_User|null The user, or null for a visitor / unknown user.
 */
function uploadfic_resolve_user($user = null)
{
    if (null === $user) {
        $user = wp_get_current_user();
    } elseif (is_numeric($user)) {
        $user = get_userdata((int) $user);
    }

    return ($user instanceof WP_User && $user->exists()) ? $user : null;
}

/**
 * Whether a user may upload files with the given extension, based on the
 * per-type role restriction. Types with no roles selected are open to anyone
 * WordPress already lets upload.
 *
 * @param  string           $ext  File extension.
 * @param  WP_User|int|null $user User object, user ID, or null for the current user.
 * @return bool
 */
function uploadfic_user_can_upload_ext($ext, $user = null)
{
    $map = uploadfic_get_settings('mimeRoles', []);
    if (!is_array($map) || empty($map[$ext]) || !is_array($map[$ext])) {
        return true;
    }

    $user = uploadfic_resolve_user($user);
    if (null === $user) {
        return false;
    }

    // Network super admins may have no role on the current site.
    if (is_multisite() && is_super_admin($user->ID)) {
        return true;
    }

    return (bool) array_intersect((array) $user->roles, array_map('strval', $map[$ext]));
}

/**
 * Validate the per-type role map: { ext: [role, ...] }.
 * Unknown roles and malformed extensions are dropped; types with no roles left
 * are removed, which means "no restriction".
 *
 * @param  mixed $map Raw map from the settings screen.
 * @return array
 */
function uploadfic_validate_mime_roles($map)
{
    if (!is_array($map)) {
        return [];
    }

    $valid_roles = array_keys(wp_roles()->roles);
    $clean       = [];

    foreach ($map as $ext => $roles) {
        $ext = strtolower((string) $ext);
        if (!preg_match('/^[a-z0-9]{1,10}$/', $ext) || !is_array($roles)) {
            continue;
        }
        $roles = array_values(array_intersect(array_map('strval', $roles), $valid_roles));
        if (!empty($roles)) {
            $clean[$ext] = $roles;
        }
    }

    return $clean;
}

/**
 * Validate per-role size limits: { role: '50MB' }.
 *
 * @param  mixed $limits Raw limits from the settings screen.
 * @return array{0: array, 1: string} Clean limits and an error message ('' when valid).
 */
function uploadfic_validate_role_size_limits($limits)
{
    if (!is_array($limits)) {
        return [[], ''];
    }

    $roles = wp_roles()->roles;
    $clean = [];

    foreach ($limits as $role => $size) {
        $role = (string) $role;
        $size = trim((string) $size);
        if (!isset($roles[$role]) || $size === '') {
            continue;
        }
        if (false === uploadfic_parse_size_to_bytes($size)) {
            return [[], sprintf(
                /* translators: 1: user role name, 2: entered size */
                __('Invalid upload size for %1$s: %2$s. Use a number with MB or GB, e.g. 50MB.', 'uploadfic'),
                translate_user_role($roles[$role]['name']),
                $size
            )];
        }
        $clean[$role] = $size;
    }

    return [$clean, ''];
}

/**
 * Get the upload size limit configured in Uploadfic, in bytes.
 *
 * When per-role limits are on, a user gets the largest limit among their
 * roles; roles without their own limit use the general limit.
 *
 * @param  WP_User|int|null $user User object, user ID, or null for the current user.
 * @return int|false The limit in bytes, or false when the limit is switched off
 *                   or the stored value is invalid.
 */
function uploadfic_get_upload_limit_bytes($user = null)
{
    if (true !== uploadfic_get_settings('uploadMaxFileSizeLimitStatus', false)) {
        return false;
    }

    $user = uploadfic_resolve_user($user);
    $best = false;

    foreach ($user ? (array) $user->roles : [] as $role) {
        $bytes = uploadfic_get_role_own_limit_bytes($role);
        if (false !== $bytes && (false === $best || $bytes > $best)) {
            $best = $bytes;
        }
    }

    return false !== $best ? $best : uploadfic_get_general_limit_bytes();
}

/**
 * A role's own size limit, in bytes: false when per-role limits are off or the
 * role has none (it then uses the general limit).
 *
 * @param  string $role Role key.
 * @return int|false
 */
function uploadfic_get_role_own_limit_bytes($role)
{
    if (true !== uploadfic_get_settings('uploadMaxFileSizeByRole', false)) {
        return false;
    }

    $limits = (array) uploadfic_get_settings('uploadMaxFileSizeLimitByRole', []);

    return isset($limits[$role]) ? uploadfic_parse_size_to_bytes($limits[$role]) : false;
}

/**
 * The size limit for one role, in bytes, or false when the limit is off.
 *
 * @param  string $role Role key.
 * @return int|false
 */
function uploadfic_get_role_limit_bytes($role)
{
    if (true !== uploadfic_get_settings('uploadMaxFileSizeLimitStatus', false)) {
        return false;
    }

    $own = uploadfic_get_role_own_limit_bytes($role);

    return false !== $own ? $own : uploadfic_get_general_limit_bytes();
}

/**
 * The general size limit, in bytes (ignores the on/off toggle).
 *
 * @return int|false
 */
function uploadfic_get_general_limit_bytes()
{
    // '2MB' matches the value the settings screen shows when none is saved.
    $stored = uploadfic_get_settings('uploadMaxFileSizeLimit', '');
    if ($stored === '' || $stored === null) {
        $stored = '2MB';
    }

    return uploadfic_parse_size_to_bytes($stored);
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
