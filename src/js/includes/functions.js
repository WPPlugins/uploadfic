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
