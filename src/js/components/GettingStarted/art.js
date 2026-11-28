import Icon from "./Icons";

const { __ } = wp.i18n;

// Decorative mini-previews of Uploadfic's settings screens. All aria-hidden.

export function TypesArt() {
    const rows = [['SVG', true], ['JSON', true], ['ZIP', false]];
    return (
        <div className="ua-gs-art ua-gs-art--types" aria-hidden="true">
            {rows.map(([ext, on]) => (
                <div key={ext} className="ua-gs-art-row">
                    <span className="ua-gs-art-ext">{ext}</span>
                    <span className="ua-gs-art-lines"><i></i><i></i></span>
                    <span className={`ua-gs-art-toggle ${on ? 'is-on' : ''}`}><i></i></span>
                </div>
            ))}
        </div>
    );
}

export function CustomArt() {
    return (
        <div className="ua-gs-art ua-gs-art--custom" aria-hidden="true">
            <div className="ua-gs-art-row ua-gs-art-head">
                <span className="ua-gs-art-ext">WOFF2</span>
                <span className="ua-gs-art-lines"><i></i><i></i></span>
            </div>
            <div className="ua-gs-art-fields">
                <div className="ua-gs-art-field"><small>{__('Extension', 'uploadfic')}</small><span>woff2</span></div>
                <div className="ua-gs-art-field"><small>{__('MIME type', 'uploadfic')}</small><span>font/woff2</span></div>
            </div>
            <span className="ua-gs-art-button">{__('Add', 'uploadfic')}</span>
        </div>
    );
}

export function RolesArt() {
    const roles = [['Administrator', '2 GB', true], ['Editor', '200 MB', true], ['Author', '20 MB', false]];
    return (
        <div className="ua-gs-art ua-gs-art--roles" aria-hidden="true">
            {roles.map(([role, size, checked]) => (
                <div key={role} className="ua-gs-art-row">
                    <span className={`ua-gs-art-check ${checked ? 'is-on' : ''}`}>{checked && <Icon name="check" size={11} />}</span>
                    <span className="ua-gs-art-role">{role}</span>
                    <span className="ua-gs-art-size">{size}</span>
                </div>
            ))}
        </div>
    );
}

export function WhoArt() {
    const roles = [['Administrator', true], ['Editor', true], ['Author', false]];
    return (
        <div className="ua-gs-art ua-gs-art--roles" aria-hidden="true">
            <div className="ua-gs-art-title">{__('Who can upload this type?', 'uploadfic')}</div>
            {roles.map(([role, checked]) => (
                <div key={role} className="ua-gs-art-row">
                    <span className={`ua-gs-art-check ${checked ? 'is-on' : ''}`}>{checked && <Icon name="check" size={11} />}</span>
                    <span className="ua-gs-art-role">{role}</span>
                </div>
            ))}
        </div>
    );
}

export function SizeArt() {
    return (
        <div className="ua-gs-art ua-gs-art--size" aria-hidden="true">
            <div className="ua-gs-art-row">
                <span className="ua-gs-art-role">{__('Enable/Disable Max File Size', 'uploadfic')}</span>
                <span className="ua-gs-art-toggle is-on"><i></i></span>
            </div>
            <div className="ua-gs-art-sizeinput">
                <span className="ua-gs-art-number">50</span>
                <span className="ua-gs-art-unit">MB</span>
                <span className="ua-gs-art-badge">{__('Server limit: 2 GB', 'uploadfic')}</span>
            </div>
        </div>
    );
}

export function ErrorArt() {
    return (
        <div className="ua-gs-art ua-gs-art--error" aria-hidden="true">
            <div className="ua-gs-art-row">
                <span className="ua-gs-art-ext">GPX</span>
                <span className="ua-gs-art-lines"><i></i><i></i></span>
            </div>
            <div className="ua-gs-art-error">
                <Icon name="alert" size={14} />
                <span>{__('Sorry, you are not allowed to upload this file type.', 'uploadfic')}</span>
            </div>
        </div>
    );
}
