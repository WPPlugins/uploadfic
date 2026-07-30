const { useContext } = wp.element;

import SettingsContext from "../../Contexts/SettingsContext";

export default function Tools() {
	const { handleResetSettings } = useContext(SettingsContext);

	return (
		<div className="uploadfic-settings-content">
			<div className="uploadfic-settings-content-header">
				<i className="dashicons dashicons-admin-tools"></i>
				<span>{wp.i18n.__('Tools', 'mime-upload-anything')}</span>
			</div>
			<div className="settings-content">
				{/* reset data start here */}
				<div className="settings-field">
					<h4 className="settings-field-label">{wp.i18n.__('Reset Data', 'mime-upload-anything')}</h4>
					<div className="settings-field-content">

						<button type="button" className="ua-btn reset-btn" onClick={handleResetSettings}>
							<i className="dashicons dashicons-update"></i>
							{wp.i18n.__('Reset', 'mime-upload-anything')}
						</button>

						<p className="description">{wp.i18n.__('Reset all settings to default.', 'mime-upload-anything')}</p>
					</div>
				</div>
				{/* reset data stop here */}
			</div>
		</div>
	)
}
