const { useState, useEffect } = wp.element;

import { SettingsProvider } from "../Contexts/SettingsContext";

import Header from "./Settings/Header";
import Content from "./Settings/Content";

import { showNotification } from "../includes/functions";

// Same defaults as Install::create_default_data().
const defaultData = {
    mimes: ['svg'],
};

// Settings are printed into the page by PHP (Enqueue::get_localize_data), so the
// server is always the source of truth.
const getInitialData = () => {
    const saved = uploadfic.data;
    return saved && typeof saved === 'object' && Object.keys(saved).length > 0 ? saved : defaultData;
};

export default function Settings() {
    const [data, setData] = useState(getInitialData);
    const [loading, setLoading] = useState(false);

    // Drop the browser copy older versions kept, so it can't shadow server data.
    useEffect(() => {
        localStorage.removeItem('uploadficSettings');
    }, []);

    // save settings
    // `override` lets callers save a just-updated state before React re-renders.
    const handleSaveSettings = (override, successMessage) => {
        const payload = override && typeof override === 'object' && !override.nativeEvent ? override : data;
        setLoading(true);

        return wp.ajax.post('uploadfic_save_settings', {
            data: payload,
            nonce: uploadfic.nonce,
        }).done(() => {
            showNotification(successMessage || wp.i18n.__('Settings saved successfully.', 'uploadfic'));
        }).fail((error) => {
            console.log(error);
            Swal.fire({
                icon: 'error',
                text: typeof error === 'string' ? error : wp.i18n.__('Could not save settings.', 'uploadfic'),
                customClass: { container: 'ua-swal' },
            });
        }).always(() => setLoading(false));
    }

    // reset settings on the server, after confirmation
    const handleResetSettings = () => {
        Swal.fire({
            icon: 'warning',
            text: wp.i18n.__('Reset all settings to default? Your enabled MIME types, custom MIME types and upload size settings will be removed.', 'uploadfic'),
            showCancelButton: true,
            confirmButtonText: wp.i18n.__('Reset', 'uploadfic'),
            cancelButtonText: wp.i18n.__('Cancel', 'uploadfic'),
            customClass: { container: 'ua-swal' },
        }).then(({ isConfirmed }) => {
            if (!isConfirmed) {
                return;
            }

            handleSaveSettings(defaultData, wp.i18n.__('Settings Reset successfully.', 'uploadfic'))
                .done(() => setData(defaultData));
        });
    }

    return (
        <div className="uploadfic-settings-wrap">
            <SettingsProvider value={{ data, setData, loading, setLoading, handleSaveSettings, handleResetSettings }}>
                <Header />
                <Content />
            </SettingsProvider>
        </div>
    )
}
