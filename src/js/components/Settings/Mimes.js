const { useContext } = wp.element;

const {
  FormToggle,
} = wp.components;

import { FileText, Image, Video, Archive, Code, Plus, Pencil, Trash2, Users, Layers } from 'lucide-react';

import SettingsContext from "../../Contexts/SettingsContext";
import { truncateMiddle } from '../../includes/functions';

export default function Mimes() {
  const { data, setData, handleSaveSettings } = useContext(SettingsContext);

  const mimes = data.mimes || [];
  const customMimes = data.customMimes || [];
  const builtinMimes = uploadfic?.mimes || [];
  const mimeRoles = data.mimeRoles || {};
  const mimeAlternates = data.mimeAlternates || {};
  const userRoles = uploadfic?.userRoles || {};
  const categories = ['image', 'video', 'audio', 'archive', 'code', 'document', 'data', 'executable', 'other'];
  const __ = wp.i18n.__;

  const escapeHtml = (str) => String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Open the add/edit modal. `entry` is the custom type being edited (if any).
  const openForm = async (entry = null) => {
    const { value } = await Swal.fire({
      title: entry ? __('Edit custom MIME type', 'uploadfic') : __('Add custom MIME type', 'uploadfic'),
      customClass: { container: 'ua-swal', popup: 'ua-mime-modal' },
      showCloseButton: true,
      showCancelButton: true,
      confirmButtonText: entry ? __('Update', 'uploadfic') : __('Add', 'uploadfic'),
      html: `
        <input id="ua-mime-ext" class="swal2-input" placeholder="${__('Extension (e.g. webp)', 'uploadfic')}" value="${escapeHtml(entry?.ext)}">
        <input id="ua-mime-type" class="swal2-input" placeholder="${__('MIME type (e.g. image/webp)', 'uploadfic')}" value="${escapeHtml(entry?.mime)}">
        <input id="ua-mime-desc" class="swal2-input" placeholder="${__('Description', 'uploadfic')}" value="${escapeHtml(entry?.desc)}">
        <select id="ua-mime-cat" class="swal2-select">
          ${categories.map((c) => `<option value="${c}" ${(entry?.category || 'other') === c ? 'selected' : ''}>${c}</option>`).join('')}
        </select>`,
      focusConfirm: false,
      preConfirm: () => {
        const ext = document.getElementById('ua-mime-ext').value.trim().replace(/^\./, '').toLowerCase();
        const mime = document.getElementById('ua-mime-type').value.trim().toLowerCase();
        const desc = document.getElementById('ua-mime-desc').value.trim();
        const category = document.getElementById('ua-mime-cat').value;

        if (!/^[a-z0-9]{1,10}$/.test(ext)) {
          Swal.showValidationMessage(__('Extension must be 1-10 letters or numbers.', 'uploadfic'));
          return false;
        }
        if (!/^[a-z0-9][a-z0-9.+_-]*\/[a-z0-9][a-z0-9.+_-]*$/.test(mime)) {
          Swal.showValidationMessage(__('Enter a valid MIME type, e.g. image/webp.', 'uploadfic'));
          return false;
        }
        const taken = builtinMimes.some((m) => m.ext === ext)
          || customMimes.some((m) => m.ext === ext && m.ext !== entry?.ext);
        if (taken) {
          Swal.showValidationMessage(__('This extension already exists.', 'uploadfic'));
          return false;
        }
        return { ext, mime, desc: desc || `${ext.toUpperCase()} ${__('File', 'uploadfic')}`, category };
      },
    });

    if (!value) return;

    const nextCustom = entry
      ? customMimes.map((m) => (m.ext === entry.ext ? value : m))
      : [...customMimes, value];
    // New types start enabled; on edit, carry the enabled state over to the new extension.
    const base = entry ? mimes.filter((e) => e !== entry.ext) : mimes;
    const nextMimes = (!entry || mimes.includes(entry.ext)) ? [...base, value.ext] : base;

    // On edit, carry the role restriction over to the new extension too.
    const nextRoles = { ...mimeRoles };
    if (entry && entry.ext !== value.ext && nextRoles[entry.ext]) {
      nextRoles[value.ext] = nextRoles[entry.ext];
      delete nextRoles[entry.ext];
    }
    const nextAlternates = { ...mimeAlternates };
    if (entry && entry.ext !== value.ext && nextAlternates[entry.ext]) {
      nextAlternates[value.ext] = nextAlternates[entry.ext];
      delete nextAlternates[entry.ext];
    }

    const next = { ...data, customMimes: nextCustom, mimes: nextMimes, mimeRoles: nextRoles, mimeAlternates: nextAlternates };
    setData(next);
    // Persist right away so the custom type survives a page reload.
    handleSaveSettings(next);
  };

  const deleteCustom = async (entry) => {
    const { isConfirmed } = await Swal.fire({
      title: __('Delete this custom type?', 'uploadfic'),
      text: `.${entry.ext}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: __('Delete', 'uploadfic'),
      customClass: { container: 'ua-swal' },
    });
    if (!isConfirmed) return;

    const nextRoles = { ...mimeRoles };
    delete nextRoles[entry.ext];
    const nextAlternates = { ...mimeAlternates };
    delete nextAlternates[entry.ext];

    const next = {
      ...data,
      customMimes: customMimes.filter((m) => m.ext !== entry.ext),
      mimes: mimes.filter((e) => e !== entry.ext),
      mimeRoles: nextRoles,
      mimeAlternates: nextAlternates,
    };
    setData(next);
    handleSaveSettings(next);
  };

  // Names of the roles allowed to upload a type, or null when it isn't restricted.
  const allowedRoleNames = (ext) => {
    const roles = mimeRoles[ext];
    if (!Array.isArray(roles) || roles.length === 0) return null;
    return roles.map((key) => userRoles[key]?.name || key);
  };

  // Choose which roles may upload a type. No roles checked = no restriction.
  const openRoles = async ({ ext, desc }) => {
    const current = mimeRoles[ext] || [];
    const checkboxes = Object.entries(userRoles).map(([key, { name, canUpload }]) => `
      <label class="ua-role-option">
        <input type="checkbox" value="${escapeHtml(key)}" ${current.includes(key) ? 'checked' : ''}>
        <span>${escapeHtml(name)}</span>
        ${canUpload ? '' : `<small>${escapeHtml(__('no Media Library access', 'uploadfic'))}</small>`}
      </label>`).join('');

    const { value } = await Swal.fire({
      title: __('Who can upload this type?', 'uploadfic'),
      customClass: { container: 'ua-swal', popup: 'ua-roles-modal' },
      showCloseButton: true,
      showCancelButton: true,
      confirmButtonText: __('Save', 'uploadfic'),
      html: `
        <p class="ua-roles-intro">${escapeHtml(desc)} (.${escapeHtml(ext)})</p>
        <div class="ua-role-list">${checkboxes}</div>
        <p class="ua-roles-help">${escapeHtml(__('Only users with a checked role can upload this file type. Leave every role unchecked to allow anyone who can upload files.', 'uploadfic'))}</p>`,
      focusConfirm: false,
      preConfirm: () => Array.from(
        document.querySelectorAll('.ua-roles-modal .ua-role-list input:checked')
      ).map((input) => input.value),
    });

    if (!value) return;

    const nextRoles = { ...mimeRoles };
    if (value.length > 0) {
      nextRoles[ext] = value;
    } else {
      delete nextRoles[ext];
    }

    const next = { ...data, mimeRoles: nextRoles };
    setData(next);
    handleSaveSettings(next);
  };

  // "Also accept": other MIME types that files of this extension may be detected as.
  const openAlternates = async ({ ext, desc, mime, alt = [] }) => {
    const current = mimeAlternates[ext] || [];
    const builtinList = alt.length
      ? `<p class="ua-roles-help">${escapeHtml(__('Always accepted:', 'uploadfic'))} ${alt.map((m) => `<code>${escapeHtml(m)}</code>`).join(' ')}</p>`
      : '';

    const { value } = await Swal.fire({
      title: __('Also accept these MIME types', 'uploadfic'),
      customClass: { container: 'ua-swal', popup: 'ua-roles-modal' },
      showCloseButton: true,
      showCancelButton: true,
      confirmButtonText: __('Save', 'uploadfic'),
      html: `
        <p class="ua-roles-intro">${escapeHtml(desc)} (.${escapeHtml(ext)}) · <code>${escapeHtml(mime)}</code></p>
        <textarea id="ua-alt-list" class="swal2-textarea" rows="4" placeholder="application/octet-stream">${escapeHtml(current.join('\n'))}</textarea>
        ${builtinList}
        <p class="ua-roles-help">${escapeHtml(__('One per line. Use this when WordPress reads a real file as a different type and refuses it. The Upload checker on the Tools tab shows the type it reads.', 'uploadfic'))}</p>`,
      focusConfirm: false,
      preConfirm: () => {
        const list = document.getElementById('ua-alt-list').value
          .split(/[\s,]+/).map((m) => m.trim().toLowerCase()).filter(Boolean);
        const bad = list.find((m) => !/^[a-z0-9][a-z0-9.+_-]*\/[a-z0-9][a-z0-9.+_-]*$/.test(m));
        if (bad) {
          Swal.showValidationMessage(`${__('Enter a valid MIME type, e.g. image/webp.', 'uploadfic')} (${bad})`);
          return false;
        }
        return [...new Set(list)];
      },
    });

    if (!value) return;

    const nextAlternates = { ...mimeAlternates };
    if (value.length > 0) {
      nextAlternates[ext] = value;
    } else {
      delete nextAlternates[ext];
    }

    const next = { ...data, mimeAlternates: nextAlternates };
    setData(next);
    handleSaveSettings(next);
  };

  const getIconByCategory = (category) => {
    switch (category) {
      case 'image':
        return Image;
      case 'video':
        return Video;
      case 'archive':
        return Archive;
      case 'code':
        return Code;
      default:
        return FileText;
    }
  };

  return (
    <div className="uploadfic-settings-content">
      <div className="uploadfic-settings-content-header">
        <div className="uploadfic-settings-content-header-title">
          <i className="dashicons dashicons-admin-generic"></i>
          <span>{wp.i18n.__('Mimes Settings', 'uploadfic')}</span>
        </div>
        <button type="button" className="button button-primary add-custom-mime" onClick={() => openForm()}>
          <Plus size={16} />
          {__('Add custom MIME', 'uploadfic')}
        </button>
      </div>
      <div className="settings-content">

        <div className="settings-content-wrap">
          {
            [...builtinMimes, ...customMimes.map((m) => ({ ...m, custom: true }))].map(({ desc, mime, ext, category, custom, alt = [] }) => {
              const IconComponent = getIconByCategory(category);
              const isActive = mimes.includes(ext);
              const roleNames = allowedRoleNames(ext);
              const extraCount = alt.length + (mimeAlternates[ext] || []).length;
              return (
                <div className="settings-field-content-item" key={ext}>

                  <div className="item-header">
                    <div className='item-header-wrap'>
                      <div className={`icon-wrapper ${isActive ? 'active' : ''}`}>
                        <IconComponent className="file-icon" />
                      </div>

                      <h3 className="item-title">{desc}</h3>
                    </div>

                    <div className="item-actions">
                      <button type="button" className={`button-link roles ${roleNames ? 'is-restricted' : ''}`} aria-label={__('Who can upload', 'uploadfic')} title={__('Who can upload', 'uploadfic')} onClick={() => openRoles({ ext, desc })}><Users size={16} /></button>
                      <button type="button" className={`button-link roles ${(mimeAlternates[ext] || []).length ? 'is-restricted' : ''}`} aria-label={__('Also accept', 'uploadfic')} title={__('Also accept other MIME types', 'uploadfic')} onClick={() => openAlternates({ ext, desc, mime, alt })}><Layers size={16} /></button>
                      {custom && (
                        <>
                          <button type="button" className="button-link" aria-label={__('Edit', 'uploadfic')} onClick={() => openForm({ ext, mime, desc, category })}><Pencil size={16} /></button>
                          <button type="button" className="button-link delete" aria-label={__('Delete', 'uploadfic')} onClick={() => deleteCustom({ ext, mime, desc, category })}><Trash2 size={16} /></button>
                        </>
                      )}
                      <FormToggle
                        checked={mimes.includes(ext)}
                        onChange={() => {
                          const updatedMimes = mimes.includes(ext)
                            ? mimes.filter(mime => mime !== ext) // remove
                            : [...mimes, ext]; // add

                          setData({ ...data, mimes: updatedMimes });
                        }}
                      />
                    </div>
                  </div>

                  <div className="item-content">
                    <div className="item-details">
                      <p className="detail-row">
                        <span className="detail-label">MIME Type:</span>
                        <span className="detail-value" title={[mime, ...alt, ...(mimeAlternates[ext] || [])].join(', ')}>
                          {truncateMiddle(mime)}{extraCount > 0 && <span className="ua-extra-count"> +{extraCount}</span>}
                        </span>
                      </p>
                      <p className="detail-row">
                        <span className="detail-label">Extension:</span>
                        <span className="detail-value">.{ext}</span>
                      </p>
                      <p className="detail-row">
                        <span className="detail-label">{__('Who can upload:', 'uploadfic')}</span>
                        <span className="detail-value" title={roleNames ? roleNames.join(', ') : ''}>
                          {roleNames ? truncateMiddle(roleNames.join(', '), 18, 8) : __('Everyone', 'uploadfic')}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="item-status">
                    <span className={`status-badge ${isActive ? 'status-enabled' : 'status-disabled'}`}>
                      {isActive ? 'Enabled' : 'Disabled'}
                    </span>
                    <div className="item-tags">
                      <span className="category-tag">{category}</span>
                      {custom && <span className="category-tag">{__('Custom', 'uploadfic')}</span>}
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>

      </div>
    </div>
  )
}
