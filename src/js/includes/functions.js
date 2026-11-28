export function showNotification($text) {
    Swal.fire({
        title: false,
        text: $text,
        icon: 'success',
        toast: true,
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: 'top-end',
        customClass: { container: 'ua-swal ua-notification' },
    });
}

export function useMounted() {
    const [isMounted, setIsMounted] = React.useState(false)

    React.useEffect(() => {
        setIsMounted(true)
    }, [])

    return isMounted
}

/**
 * Truncates a string to show only the beginning and end.
 *
 * @param {string} str The string to truncate.
 * @param {number} [front=15] The number of characters to show from the front.
 * @param {number} [back=10] The number of characters to show from the back.
 * @returns {string}
 */
export function truncateMiddle(str, front = 15, back = 10) {
    if (str.length <= front + back + 3) return str;
    return str.slice(0, front) + '...' + str.slice(-back);
}

const SIZE_UNITS = { KB: 1024, MB: 1024 * 1024, GB: 1024 * 1024 * 1024 };

/**
 * Split a stored size such as "50MB", "1.5 GB" or "100" into number and unit.
 * Mirrors uploadfic_parse_size_to_bytes() in PHP: no unit means MB.
 *
 * @param {string|number} value
 * @returns {{number: string, unit: string}|null} null when empty or invalid.
 */
export function parseSize(value) {
    const match = String(value ?? '').trim().match(/^([0-9]*\.?[0-9]+)\s*(KB|MB|GB|K|M|G)?$/i);
    if (!match) return null;
    const unit = (match[2] || 'MB').toUpperCase();
    return { number: match[1], unit: unit.length === 1 ? `${unit}B` : unit };
}

/**
 * Convert a stored size to bytes, or null when empty, invalid or not above zero.
 *
 * @param {string|number} value
 * @returns {number|null}
 */
export function sizeToBytes(value) {
    const parsed = parseSize(value);
    if (!parsed || parseFloat(parsed.number) <= 0) return null;
    return Math.round(parseFloat(parsed.number) * SIZE_UNITS[parsed.unit]);
}

/**
 * Format bytes for people, e.g. 52428800 -> "50 MB".
 *
 * @param {number} bytes
 * @returns {string}
 */
export function formatBytes(bytes) {
    for (const unit of ['GB', 'MB', 'KB']) {
        if (bytes >= SIZE_UNITS[unit]) {
            return `${parseFloat((bytes / SIZE_UNITS[unit]).toFixed(2))} ${unit}`;
        }
    }
    return `${bytes} B`;
}
