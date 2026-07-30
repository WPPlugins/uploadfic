const { useState, useEffect } = wp.element;

import { SettingsProvider } from "../Contexts/SettingsContext";

import Header from "./Settings/Header";
import Content from "./Settings/Content";

import { showNotification } from "../includes/functions";

export default function Settings() {
    const initData = {
        mimes: ['svg'],
        uploadMaxLimit: ''
    };

    const [data, setData] = useState(initData);
    const [loading, setLoading] = useState(false);

    // save settings
    const handleSaveSettings = () => {
        wp.ajax.post('uploadfic_save_settings', {
            data: data,
            nonce: uploadfic.nonce,
        }).done((response) => {
            // show notification
            showNotification(wp.i18n.__('Settings saved successfully.', 'uploadfic'));
            // save data on localstorage
            localStorage.setItem('uploadficSettings', JSON.stringify(data));
        }).fail((error) => {
            console.log(error);
        })
    }

    // reset settings
    const handleResetSettings = () => {
        // show notification
        showNotification(wp.i18n.__('Settings Reset successfully.', 'uploadfic'));
        // Reset data to an empty object
        setData({});
        // Store an empty object in localStorage
        localStorage.setItem('uploadficSettings', JSON.stringify({}));
    }

    // Get Settings data on init
    useEffect(() => {
        setLoading(true);

        // Check localStorage first
        const storedSettings = localStorage.getItem('uploadficSettings');

        if (!!storedSettings) {
            // Parse and set settings from localStorage
            setData(JSON.parse(storedSettings));
            setLoading(false);
        } else {
            // Fetch settings from the server
            wp.ajax.post('uploadfic_get_settings', {
                nonce: uploadfic.nonce,
            }).done(({ data }) => {
                if (data && typeof data === 'object' && Object.values(data).length > 0) {
                    setData(data);
                    // Save fetched settings to localStorage
                    localStorage.setItem('uploadficSettings', JSON.stringify(data));
                } else {
                    setData(initData);
                    localStorage.setItem('uploadficSettings', JSON.stringify(initData));
                }
                setLoading(false);
            });
        }

    }, []);

    return (
        <div className="uploadfic-settings-wrap">
            <SettingsProvider value={{ data, setData, loading, setLoading, handleSaveSettings, handleResetSettings }}>
                <Header />
                {!loading && <Content />}
            </SettingsProvider>
        </div>
    )
}
