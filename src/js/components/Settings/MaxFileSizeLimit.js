const { useContext } = wp.element;

const {
    Button,
    ButtonGroup,
    FormToggle,
    TextControl,
} = wp.components;

import SettingsContext from "../../Contexts/SettingsContext";

export default function MaxFileSizeLimit() {
    const { isPro } = uploadAnything;
    const { data, setData } = useContext(SettingsContext);

    const {
        uploadMaxFileSizeLimitStatus = false,
        uploadMaxFileSizeLimit = ''
    } = data || {};

    return (
        <div className="uploadfic-settings-content">
            <div class="uploadfic-settings-content-header">
                <i class="dashicons dashicons-cloud-upload"></i>
                <span>{wp.i18n.__('Upload Max File Size Settings', 'uploadfic')}</span>
            </div>
            <div className="settings-content">

                <div class="settings-field">
                    <h4 class="settings-field-label">{wp.i18n.__('Enable/Disable Max File Size', 'uploadfic')}</h4>
                    <div class="settings-field-content">

                        <FormToggle
                            checked={uploadMaxFileSizeLimitStatus}
                            onChange={() => setData({ ...data, uploadMaxFileSizeLimitStatus: !uploadMaxFileSizeLimitStatus })}
                        />

                        <p className="description">{wp.i18n.__('Enable or disable the max file size limit.', 'uploadfic')}</p>
                    </div>
                </div>

                {!!uploadMaxFileSizeLimitStatus && <>

                    <div class="settings-field">
                        <h4 class="settings-field-label">{wp.i18n.__('Max File Size Limit', 'uploadfic')}</h4>
                        <div class="settings-field-content">

                            <TextControl
                                value={uploadMaxFileSizeLimit}
                                placeholder={wp.i18n.__('ex: 100', 'uploadfic')}
                                onChange={(value) => setData({ ...data, uploadMaxFileSizeLimit: value })} />

                            <p className="description">{wp.i18n.__('Set your prefred upload max file size limit.', 'uploadfic')}</p>
                        </div>
                    </div>

                </>}
            </div>
        </div>
    )
}
