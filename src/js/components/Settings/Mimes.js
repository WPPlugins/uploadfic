const { useContext } = wp.element;

const {
  FormToggle,
} = wp.components;

import { FileText, Image, Video, Archive, Code, Plus, Pencil, Trash2 } from 'lucide-react';

import SettingsContext from "../../Contexts/SettingsContext";
import { truncateMiddle } from '../../includes/functions';

export default function Mimes() {
  const { data, setData, handleSaveSettings } = useContext(SettingsContext);

  const mimes = data.mimes || [];
  const customMimes = data.customMimes || [];
  const builtinMimes = uploadfic?.mimes || [];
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

    const next = { ...data, customMimes: nextCustom, mimes: nextMimes };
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

    const next = {
      ...data,
      customMimes: customMimes.filter((m) => m.ext !== entry.ext),
      mimes: mimes.filter((e) => e !== entry.ext),
    };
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
          <span>{wp.i18n.__('Mimes Settings', 'mime-upload-anything')}</span>
        </div>
        <button type="button" className="button button-primary add-custom-mime" onClick={() => openForm()}>
          <Plus size={16} />
          {__('Add custom MIME', 'uploadfic')}
        </button>
      </div>
      <div className="settings-content">

        <div className="settings-content-wrap">
          {
            [...builtinMimes, ...customMimes.map((m) => ({ ...m, custom: true }))].map(({ desc, mime, ext, category, custom }) => {
              const IconComponent = getIconByCategory(category);
              const isActive = mimes.includes(ext);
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
                        <span className="detail-value">{truncateMiddle(mime)}</span>
                      </p>
                      <p className="detail-row">
                        <span className="detail-label">Extension:</span>
                        <span className="detail-value">.{ext}</span>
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
