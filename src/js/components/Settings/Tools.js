const { useContext } = wp.element;

import SettingsContext from "../../Contexts/SettingsContext";
import UploadChecker from "./UploadChecker";

export default function Tools() {
	const { handleResetSettings } = useContext(SettingsContext);

	return (
		<div className="uploadfic-settings-content">
			<div className="uploadfic-settings-content-header">
				<i className="dashicons dashicons-admin-tools"></i>
				<span>{wp.i18n.__('Tools', 'uploadfic')}</span>
			</div>
			<div className="settings-content">
				<div className="settings-field">
					<h4 className="settings-field-label">{wp.i18n.__('Upload checker', 'uploadfic')}</h4>
					<div className="settings-field-content">
						<UploadChecker />
					</div>
				</div>

				{/* reset data start here */}
				<div className="settings-field">
					<h4 className="settings-field-label">{wp.i18n.__('Reset Data', 'uploadfic')}</h4>
					<div className="settings-field-content">

						<button type="button" className="ua-btn reset-btn" onClick={handleResetSettings}>
							<i className="dashicons dashicons-update"></i>
							{wp.i18n.__('Reset', 'uploadfic')}
						</button>

						<p className="description">{wp.i18n.__('Reset all settings to default.', 'uploadfic')}</p>
					</div>
				</div>
				{/* reset data stop here */}
			</div>
		</div>
	)
}
