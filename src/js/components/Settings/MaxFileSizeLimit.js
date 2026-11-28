const { useContext, useState } = wp.element;

const { FormToggle } = wp.components;

import SettingsContext from "../../Contexts/SettingsContext";
import SizeInput from "./SizeInput";
import { sizeToBytes, formatBytes } from "../../includes/functions";

export default function MaxFileSizeLimit() {
    const { userRoles, serverUploadBytes } = uploadfic;
    const { data, setData } = useContext(SettingsContext);
    const { __, sprintf } = wp.i18n;
    const [showAllRoles, setShowAllRoles] = useState(false);

    const {
        uploadMaxFileSizeLimitStatus = false,
        uploadMaxFileSizeLimit = '2MB',
        uploadMaxFileSizeByRole = false,
        uploadMaxFileSizeLimitByRole = {},
    } = data || {};

    const serverBytes = Number(serverUploadBytes) || 0;
    const generalBytes = sizeToBytes(uploadMaxFileSizeLimit || '2MB');
    const generalInvalid = !!uploadMaxFileSizeLimit && generalBytes === null;
    const capped = (bytes) => (serverBytes > 0 ? Math.min(bytes, serverBytes) : bytes);
    const overServer = (bytes) => serverBytes > 0 && bytes > serverBytes;

    // Roles that can use the Media Library first. The rest are hidden unless
    // they already have a limit or the user asks to see them.
    const roles = Object.entries(userRoles || {})
        .map(([key, info]) => ({ key, name: info.name || key, canUpload: !!info.canUpload }))
        .sort((a, b) => Number(b.canUpload) - Number(a.canUpload));
    const isVisible = (role) => showAllRoles || role.canUpload || !!uploadMaxFileSizeLimitByRole[role.key];
    const hiddenCount = roles.filter((role) => !isVisible(role)).length;

    const setRoleLimit = (key, value) => {
        const next = { ...uploadMaxFileSizeLimitByRole, [key]: value };
        if (value === '') {
            delete next[key];
        }
        setData({ ...data, uploadMaxFileSizeLimitByRole: next });
    };

    // What a role actually gets, shown next to its input.
    const renderEffective = (value) => {
        const own = sizeToBytes(value);

        if (value && own === null) {
            return <span className="ua-effective is-error">{__('Enter a number above 0', 'uploadfic')}</span>;
        }
        if (own === null) {
            return (
                <span className="ua-effective is-muted">
                    {generalBytes !== null
                        ? sprintf(
                            /* translators: %s: general upload limit, e.g. 2 MB */
                            __('%s (general limit)', 'uploadfic'),
                            formatBytes(capped(generalBytes))
                        )
                        : __('General limit', 'uploadfic')}
                </span>
            );
        }
        if (overServer(own)) {
            return (
                <span className="ua-effective is-warning" title={__('Your server does not accept larger files.', 'uploadfic')}>
                    {sprintf(
                        /* translators: %s: server upload limit, e.g. 64 MB */
                        __('%s (server maximum)', 'uploadfic'),
                        formatBytes(serverBytes)
                    )}
                </span>
            );
        }
        return <span className="ua-effective">{formatBytes(own)}</span>;
    };

    return (
        <div className="uploadfic-settings-content">
            <div className="uploadfic-settings-content-header">
                <i className="dashicons dashicons-cloud-upload"></i>
                <span>{__('Upload Max File Size Settings', 'uploadfic')}</span>
            </div>

            <div className="settings-content">
                {/* Main toggle */}
                <div className="settings-field">
                    <h4 className="settings-field-label">{__('Enable/Disable Max File Size', 'uploadfic')}</h4>
                    <div className="settings-field-content">
                        <FormToggle
                            checked={uploadMaxFileSizeLimitStatus}
                            onChange={() => setData({ ...data, uploadMaxFileSizeLimitStatus: !uploadMaxFileSizeLimitStatus })}
                        />
                        <p className="description">{__('Enable or disable the max file size limit.', 'uploadfic')}</p>
                    </div>
                </div>

                {!!uploadMaxFileSizeLimitStatus && (
                    <>
                        {/* General limit */}
                        <div className="settings-field">
                            <h4 className="settings-field-label">{__('Upload Size Limit', 'uploadfic')}</h4>
                            <div className="settings-field-content">
                                <div className="ua-size-row">
                                    <SizeInput
                                        value={uploadMaxFileSizeLimit}
                                        placeholder="2"
                                        label={__('Upload Size Limit', 'uploadfic')}
                                        invalid={generalInvalid}
                                        onChange={(value) => setData({ ...data, uploadMaxFileSizeLimit: value })}
                                    />
                                    {serverBytes > 0 && (
                                        <span className="ua-badge">
                                            {sprintf(
                                                /* translators: %s: server upload limit, e.g. 64 MB */
                                                __('Server limit: %s', 'uploadfic'),
                                                formatBytes(serverBytes)
                                            )}
                                        </span>
                                    )}
                                </div>

                                {generalInvalid && (
                                    <p className="ua-field-message is-error">{__('Enter a number above 0.', 'uploadfic')}</p>
                                )}
                                {!generalInvalid && generalBytes !== null && overServer(generalBytes) && (
                                    <p className="ua-field-message is-warning">
                                        {sprintf(
                                            /* translators: %s: server upload limit, e.g. 64 MB */
                                            __('This is more than your server accepts, so uploads stay limited to %s. Ask your host to raise upload_max_filesize and post_max_size.', 'uploadfic'),
                                            formatBytes(serverBytes)
                                        )}
                                    </p>
                                )}
                                <p className="description">
                                    {uploadMaxFileSizeByRole
                                        ? __('Applies to everyone without a role limit below, including visitors uploading through forms.', 'uploadfic')
                                        : __('Maximum file size anyone can upload. Uploadfic can lower your server limit but not raise it.', 'uploadfic')}
                                </p>
                            </div>
                        </div>

                        {/* Per-role toggle */}
                        <div className="settings-field">
                            <h4 className="settings-field-label">{__('Limit By User Role', 'uploadfic')}</h4>
                            <div className="settings-field-content">
                                <FormToggle
                                    checked={uploadMaxFileSizeByRole}
                                    onChange={() => setData({ ...data, uploadMaxFileSizeByRole: !uploadMaxFileSizeByRole })}
                                />
                                <p className="description">{__('Give user roles their own maximum file size.', 'uploadfic')}</p>
                            </div>
                        </div>

                        {/* Per-role table */}
                        {!!uploadMaxFileSizeByRole && (
                            <div className="settings-field ua-role-limits">
                                <div className="ua-role-table" role="table" aria-label={__('Upload size limit by user role', 'uploadfic')}>
                                    <div className="ua-role-table-head" role="row">
                                        <span role="columnheader">{__('Role', 'uploadfic')}</span>
                                        <span role="columnheader">{__('Max file size', 'uploadfic')}</span>
                                        <span role="columnheader">{__('Users can upload', 'uploadfic')}</span>
                                    </div>

                                    {roles.filter(isVisible).map(({ key, name, canUpload }) => (
                                        <div className="ua-role-table-row" role="row" key={key}>
                                            <span className="ua-role-name" role="cell">
                                                {name}
                                                {!canUpload && <small>{__('No Media Library access', 'uploadfic')}</small>}
                                            </span>
                                            <span role="cell">
                                                <SizeInput
                                                    value={uploadMaxFileSizeLimitByRole[key] || ''}
                                                    placeholder={__('General', 'uploadfic')}
                                                    label={sprintf(
                                                        /* translators: %s: user role name, e.g. Editor */
                                                        __('Max file size for %s', 'uploadfic'),
                                                        name
                                                    )}
                                                    invalid={!!uploadMaxFileSizeLimitByRole[key] && sizeToBytes(uploadMaxFileSizeLimitByRole[key]) === null}
                                                    onChange={(value) => setRoleLimit(key, value)}
                                                />
                                            </span>
                                            <span role="cell">{renderEffective(uploadMaxFileSizeLimitByRole[key])}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="ua-role-table-footer">
                                    <p className="description">{__('Leave a role empty to use the general limit. A user with several roles gets the largest of their limits.', 'uploadfic')}</p>
                                    {(hiddenCount > 0 || showAllRoles) && (
                                        <button type="button" className="button-link" onClick={() => setShowAllRoles(!showAllRoles)}>
                                            {showAllRoles
                                                ? __('Hide roles without Media Library access', 'uploadfic')
                                                : sprintf(
                                                    /* translators: %d: number of hidden roles */
                                                    __('Show %d more roles (no Media Library access)', 'uploadfic'),
                                                    hiddenCount
                                                )}
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
