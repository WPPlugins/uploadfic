const { useContext } = wp.element;

const { Spinner } = wp.components;

import SettingsContext from "../../Contexts/SettingsContext";

export default function Header() {
    const { loading, setLoading, handleSaveSettings } = useContext(SettingsContext);

    return (
        <div className="ua-app-header">
            <div className="header-title">
                <img src={`${uploadfic.pluginUrl}/assets/images/logo.svg`} alt={wp.i18n.__('Uploadfic', 'uploadfic')} />
                {<span>{wp.i18n.__('Uploadfic  Settings', 'uploadfic')}</span>}
            </div>
            <div className="header-actions">
                <button type="button" className="ua-btn save-btn" onClick={() => handleSaveSettings()} disabled={loading}>
                    {loading && <Spinner />}
                    <span className="dashicons dashicons-saved"></span>
                    {wp.i18n.__('Save', 'uploadfic')}
                </button>
            </div>
        </div>
    )
}