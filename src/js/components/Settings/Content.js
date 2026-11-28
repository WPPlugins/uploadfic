import Mimes from "./Mimes";
import Tools from "./Tools";
import MaxFileSizeLimit from "./MaxFileSizeLimit";

const { useState, useEffect } = wp.element;

const TABS = ['mimes', 'upload_max_size', 'tools'];

// A link such as admin.php?page=uploadfic#upload_max_size opens that tab;
// otherwise reopen the last tab used.
const getInitialTab = () => {
  const fromHash = window.location.hash.replace('#', '');
  if (TABS.includes(fromHash)) {
    return fromHash;
  }
  const saved = localStorage.getItem('uploadfic_tab');
  return TABS.includes(saved) ? saved : 'mimes';
};

export default function Content() {
  const [tab, setTab] = useState(getInitialTab);

  useEffect(() => {
    localStorage.setItem('uploadfic_tab', tab);
    if (window.location.hash && window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
  }, [tab]);

  const menus = [
    {
      id: 'mimes',
      title: wp.i18n.__('Mimes', 'uploadfic'),
      icon: 'dashicons dashicons-admin-generic',
    },
    {
      id: 'upload_max_size',
      title: wp.i18n.__('Upload Max Size', 'uploadfic'),
      icon: 'dashicons dashicons-upload',
    },
    {
      id: 'tools',
      title: wp.i18n.__('Tools', 'uploadfic'),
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