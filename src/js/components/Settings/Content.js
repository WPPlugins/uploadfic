import Mimes from "./Mimes";
import Tools from "./Tools";
import MaxFileSizeLimit from "./MaxFileSizeLimit";

const { useState, useEffect } = wp.element;

export default function Content() {
  const [tab, setTab] = useState(localStorage.getItem('uploadfic_tab') || 'mimes');

  useEffect(() => {
    localStorage.setItem('uploadfic_tab', tab);
  }, [tab]);

  const menus = [
    {
      id: 'mimes',
      title: wp.i18n.__('Mimes', 'mime-upload-anything'),
      icon: 'dashicons dashicons-admin-generic',
    },
    {
      id: 'upload_max_size',
      title: wp.i18n.__('Upload Max Size', 'mime-upload-anything'),
      icon: 'dashicons dashicons-upload',
    },
    {
      id: 'tools',
      title: wp.i18n.__('Tools', 'mime-upload-anything'),
      icon: 'dashicons dashicons-admin-tools',
    },
  ]

  return (
    <div className="uploadfic-settings-content">
      <div className="uploadfic-settings-menu">
        {
          menus.map(({ id, title, icon }) =>
            <div className={`uploadfic-settings-menu-item ${id} ${tab === id ? 'active' : ''} `} onClick={() => setTab(id)} key={id}>
              <i className={icon}></i>
              {title}
            </div>
          )
        }
      </div>

      {tab === 'mimes' && <Mimes />}
      {tab === 'upload_max_size' && <MaxFileSizeLimit />}
      {tab === 'tools' && <Tools />}
    </div>
  )
}