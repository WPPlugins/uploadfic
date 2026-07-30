const { useContext } = wp.element;

const {
  FormToggle,
} = wp.components;

import { FileText, Image, Video, Archive, Code } from 'lucide-react';

import SettingsContext from "../../Contexts/SettingsContext";
import { truncateMiddle } from '../../includes/functions';

export default function Mimes() {
  const { data, setData } = useContext(SettingsContext);

  const {
    mimes
  } = data;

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
        <i className="dashicons dashicons-admin-generic"></i>
        <span>{wp.i18n.__('Mimes Settings', 'mime-upload-anything')}</span>
      </div>
      <div className="settings-content">

        <div className="settings-content-wrap">
          {
            uploadfic?.mimes?.map(({ desc, mime, ext, category }, index) => {
              const IconComponent = getIconByCategory(category);
              const isActive = mimes.includes(ext);
              return (
                <div className="settings-field-content-item" key={index}>

                  <div className="item-header">
                    <div className='item-header-wrap'>
                      <div className={`icon-wrapper ${isActive ? 'active' : ''}`}>
                        <IconComponent className="file-icon" />
                      </div>

                      <h3 className="item-title">{desc}</h3>
                    </div>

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
                    <span className="category-tag">{category}</span>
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
