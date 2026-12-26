import { formatBytes, sizeToBytes } from "../../includes/functions";

const { __, sprintf } = wp.i18n;

export const PLUGIN_URL = 'https://wordpress.org/plugins/uploadfic/';
export const SUPPORT_URL = 'https://wordpress.org/support/plugin/uploadfic/';
export const REVIEW_URL = 'https://wordpress.org/support/plugin/uploadfic/reviews/#new-post';

// Link to a tab of the Settings page (Settings/Content.js reads the hash).
export const settingsLink = (tab) => `${uploadfic.settingsUrl}#${tab}`;

const getSettings = () => {
    const saved = uploadfic.data;
    return saved && typeof saved === 'object' ? saved : {};
};

const listExts = (exts) => exts.slice(0, 5).map((ext) => ext.toUpperCase()).join(', ')
    /* translators: %d: number of other file types */
    + (exts.length > 5 ? ` ${sprintf(__('+%d more', 'uploadfic'), exts.length - 5)}` : '');

/**
 * Live summary of the saved settings for the "Your setup" cards.
 */
export function getSetup() {
    const settings = getSettings();

    const builtin = (uploadfic.mimes || []).map((m) => m.ext);
    const custom = (settings.customMimes || []).map((m) => m.ext);
    const known = [...builtin, ...custom];
    const enabled = (settings.mimes || []).map(String).filter((ext) => known.includes(ext));

    const roleMap = settings.mimeRoles && typeof settings.mimeRoles === 'object' ? settings.mimeRoles : {};
    const restricted = enabled.filter((ext) => Array.isArray(roleMap[ext]) && roleMap[ext].length > 0);

    const serverBytes = Number(uploadfic.serverUploadBytes) || 0;
    const limitOn = settings.uploadMaxFileSizeLimitStatus === true;
    const byRole = settings.uploadMaxFileSizeByRole === true;
    const generalBytes = sizeToBytes(settings.uploadMaxFileSizeLimit || '2MB');

    const cards = [
        {
            id: 'types',
            icon: 'files',
            label: __('File types enabled', 'uploadfic'),
            value: String(enabled.length),
            note: enabled.length ? listExts(enabled) : __('Only WordPress defaults', 'uploadfic'),
            href: settingsLink('mimes'),
        },
        {
            id: 'size',
            icon: 'gauge',
            label: __('Upload size limit', 'uploadfic'),
            value: limitOn && generalBytes ? formatBytes(generalBytes) : __('Off', 'uploadfic'),
            note: limitOn
                ? (byRole ? __('Per-role limits on', 'uploadfic') : __('Same for every role', 'uploadfic'))
                : __('Server limit applies', 'uploadfic'),
            href: settingsLink('upload_max_size'),
        },
        {
            id: 'roles',
            icon: 'users',
            label: __('Role restrictions', 'uploadfic'),
            value: restricted.length ? String(restricted.length) : __('None', 'uploadfic'),
            note: restricted.length
                ? listExts(restricted)
                : __('Every uploader can use every type', 'uploadfic'),
            href: settingsLink('mimes'),
        },
        {
            id: 'server',
            icon: 'server',
            label: __('Server maximum', 'uploadfic'),
            value: serverBytes ? formatBytes(serverBytes) : __('Unknown', 'uploadfic'),
            note: __('Set by your host in PHP', 'uploadfic'),
            href: null,
        },
    ];

    // SVG is enabled by default and isn't sanitized, so point it out.
    const svgOpen = enabled.includes('svg') && !restricted.includes('svg');

    return { cards, svgOpen, enabledCount: enabled.length };
}

export const getFaqs = () => [
    {
        q: __('Why does WordPress say "Sorry, you are not allowed to upload this file type"?', 'uploadfic'),
        a: __('Check that the type is switched on and saved, and that it isn\'t limited to roles the uploader doesn\'t have. For a custom type, WordPress also checks the file\'s content, so use the exact MIME type for that file. MDN keeps a list of common MIME types.', 'uploadfic'),
    },
    {
        q: __('Can Uploadfic raise my server\'s upload limit?', 'uploadfic'),
        a: __('No. Uploadfic can lower the limit but not raise it above what your server accepts. To allow bigger files, ask your host to increase upload_max_filesize and post_max_size in PHP, and any web server body-size limit.', 'uploadfic'),
    },
    {
        q: __('A user can\'t upload anything at all. Why?', 'uploadfic'),
        a: __('Their role has no Media Library access (the upload_files capability). Uploadfic doesn\'t give roles that access. By default, Subscribers and Contributors can\'t upload files.', 'uploadfic'),
    },
    {
        q: __('Is it safe to allow SVG uploads?', 'uploadfic'),
        a: __('SVG files can contain scripts that run when the file is opened. Only let roles you trust upload SVG: click the people icon on the SVG card and choose the roles.', 'uploadfic'),
    },
    {
        q: __('How do I add a file type that isn\'t in the list?', 'uploadfic'),
        a: __('On the Mimes tab, click Add custom MIME, then enter the extension (for example woff2) and its MIME type (for example font/woff2). It is saved and enabled right away. Risky types such as PHP and executable files are blocked.', 'uploadfic'),
    },
    {
        q: __('What happens when a user has several roles with different size limits?', 'uploadfic'),
        a: __('They get the largest of their limits. Roles without their own limit use the general limit.', 'uploadfic'),
    },
    {
        q: __('Do the size limits apply outside the Media Library?', 'uploadfic'),
        a: __('Yes. Limits are checked on the server too, so they also apply to uploads through the REST API and plugins that use WordPress\'s upload handling.', 'uploadfic'),
    },
    {
        q: __('What happens to uploaded files if I disable a type or remove the plugin?', 'uploadfic'),
        a: __('Files already in your Media Library stay there. Only new uploads of that type are blocked.', 'uploadfic'),
    },
];

// Kept in step with the changelog in readme.txt.
export const getReleases = () => {
    const NEW = 'new';
    const IMPROVED = 'improved';
    const FIX = 'fix';

    return [
        {
            version: '1.0.4',
            items: [
                [NEW, __('Upload checker on the Tools tab. Drop in a file to see why WordPress refuses it, which roles can upload it, and fix it in one click.', 'uploadfic')],
                [NEW, __('"Also accept" other MIME types for any file type, for files that WordPress reads as a different type (for example a ZIP-based APK). Built-in types accept their common variants out of the box.', 'uploadfic')],
                [FIX, __('Built-in Office (macro and template), RAR, Access, Project and TSV types now use WordPress\'s correct MIME types.', 'uploadfic')],
                [FIX, __('"Who can upload" now also applies to types that are switched off in Uploadfic, and to types WordPress lists together (such as .mov and .qt).', 'uploadfic')],
                [FIX, __('Removed the DTS and Flash (SWF) types, which were mapped to the wrong or an obsolete MIME type.', 'uploadfic')],
                [FIX, __('Removed an attempt to change the server\'s upload limit, which had no effect. Uploadfic can lower the limit, not raise it.', 'uploadfic')],
            ],
        },
        {
            version: '1.0.3',
            items: [
                [NEW, __('Getting Started page with a summary of your setup, step-by-step tutorials and answers to common upload problems.', 'uploadfic')],
                [NEW, __('Choose which user roles can upload each file type.', 'uploadfic')],
                [NEW, __('Set a different maximum upload size for each user role.', 'uploadfic')],
                [NEW, __('Size limits are also checked on the server, so they apply to REST API and plugin uploads.', 'uploadfic')],
                [IMPROVED, __('Redesigned Upload Max Size tab with MB/GB units, a server limit badge and a live preview of each role\'s limit.', 'uploadfic')],
                [IMPROVED, __('Reset asks for confirmation and resets your settings on the server.', 'uploadfic')],
                [IMPROVED, __('Uploadfic\'s styles and scripts load only on its own pages.', 'uploadfic')],
                [FIX, __('The upload size limit no longer applies when its toggle is off.', 'uploadfic')],
                [FIX, __('Settings always load from the server, so the settings screen no longer shows outdated values.', 'uploadfic')],
                [FIX, __('Settings screen text can now be translated.', 'uploadfic')],
            ],
        },
        {
            version: '1.0.2',
            items: [[NEW, __('Add your own custom MIME types.', 'uploadfic')]],
        },
        {
            version: '1.0.1',
            items: [[NEW, __('Set a maximum upload file size.', 'uploadfic')]],
        },
        {
            version: '1.0.0',
            items: [[NEW, __('First release.', 'uploadfic')]],
        },
    ];
};

export const getBadgeLabel = (type) => ({
    new: __('New', 'uploadfic'),
    improved: __('Improved', 'uploadfic'),
    fix: __('Fix', 'uploadfic'),
}[type]);

