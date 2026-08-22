const { useContext } = wp.element;

const {
    Button,
    ButtonGroup,
    FormToggle,
    TextControl,
} = wp.components;

import SettingsContext from "../../Contexts/SettingsContext";

export default function MaxFileSizeLimit() {
    const { isPro, userRoles, currentUploadSize } = uploadfic;
    const { data, setData } = useContext(SettingsContext);

    const {
        uploadMaxFileSizeLimitStatus = false,
        uploadMaxFileSizeLimit = '2MB' || currentUploadSize,
        uploadMaxFileSizeByRole = false,
        uploadMaxFileSizeLimitByRole = {},
    } = data || {};

    // Get role names from user_roles
    const roleOptions = [];
    if (userRoles) {
        for (const [key, info] of Object.entries(userRoles)) {
            roleOptions.push({
                key,
                name: info.name || wp.i18n.__('Role ' + key, 'uploadfic'),
            });
        }
    }

    return (
        <div className="uploadfic-settings-content">
            <div className="uploadfic-settings-content-header">
                <i className="dashicons dashicons-cloud-upload"></i>
                <span>{wp.i18n.__('Upload Max File Size Settings', 'uploadfic')}</span>
            </div>

            <div className="settings-content">
                {/* Main toggle */}
                <div className="settings-field">
                    <h4 className="settings-field-label">{wp.i18n.__('Enable/Disable Max File Size', 'uploadfic')}</h4>
                    <div className="settings-field-content">
                        <FormToggle
                            checked={uploadMaxFileSizeLimitStatus}
                            onChange={() => setData({ ...data, uploadMaxFileSizeLimitStatus: !uploadMaxFileSizeLimitStatus })}
                        />
                        <p className="description">{wp.i18n.__('Enable or disable the max file size limit.', 'uploadfic')}</p>
                    </div>
                </div>

                {!!uploadMaxFileSizeLimitStatus && (
                    <>

                        {/* Size input section */}
                        <div className="settings-field">
                            <h4 className="settings-field-label">{wp.i18n.__('Upload Size Limit', 'uploadfic')}</h4>
                            <div className="settings-field-content">
                                <TextControl
                                    value={uploadMaxFileSizeLimit}
                                    placeholder={wp.i18n.__('ex: 100', 'uploadfic')}
                                    onChange={(value) => setData({ ...data, uploadMaxFileSizeLimit: value })}
                                />

                                <div className="has-form-tip">{wp.i18n.__('Maximum file size that users can upload. Supported formats: MB or GB.', 'uploadfic')}</div>
                            </div>
                        </div>

                        {/* Limit type selector */}
                        {/* <div className="settings-field">
                            <h4 className="settings-field-label">{wp.i18n.__('Max File Size Limit By Role', 'uploadfic')}</h4>
                            <div className="settings-field-content">
                                <FormToggle
                                    checked={uploadMaxFileSizeByRole}
                                    onChange={() => setData({ ...data, uploadMaxFileSizeByRole: !uploadMaxFileSizeByRole })}
                                />
                                <p className="description">{wp.i18n.__('Enable role-based upload limits. Each user role can have different maximum file size.', 'uploadfic')}</p>
                            </div>
                        </div> */}

                        {/* Role-based limits section */}
                        {/* {uploadMaxFileSizeByRole &&
                            roleOptions.length > 0 &&
                            roleOptions.map(({ key, name }) => (
                                <div className="settings-field" key={key}>
                                    <h4 className="settings-field-label">
                                        {wp.i18n.__(`Max File Size Limit for ${name}`, 'uploadfic')}
                                    </h4>

                                    <div className="settings-field-content">
                                        <div className="role-limit-item">
                                            <TextControl
                                                value={
                                                    data.uploadMaxFileSizeLimitByRole?.[key] || ''
                                                }
                                                placeholder={wp.i18n.__('ex: 50', 'uploadfic')}
                                                onChange={(value) =>
                                                    setData({
                                                        ...data,
                                                        uploadMaxFileSizeLimitByRole: {
                                                            ...data.uploadMaxFileSizeLimitByRole,
                                                            [key]: value,
                                                        },
                                                    })
                                                }
                                            />
                                        </div>

                                        <p className="description">
                                            {wp.i18n.__(
                                                'Set maximum upload size for this user role:',
                                                'uploadfic'
                                            )}
                                        </p>
                                    </div>
                                </div>
                            ))} */}
                    </>
                )}
            </div>
        </div>
    );
}