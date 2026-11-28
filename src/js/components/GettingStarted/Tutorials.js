import Icon from "./Icons";
import { TypesArt, CustomArt, WhoArt, SizeArt, RolesArt, ErrorArt } from "./art";
import { settingsLink, SUPPORT_URL } from "./data";

const { __, sprintf } = wp.i18n;

/**
 * Step-by-step guides. Text between ** ** is a label on screen and is shown
 * as a UI chip, so keep those words in step with the Settings screens.
 */
export const getTutorials = () => [
    {
        id: 'enable-type',
        icon: 'files',
        minutes: 1,
        title: __('Allow a new file type', 'uploadfic'),
        intro: __('Let people upload a file type WordPress blocks by default, such as SVG, JSON or ZIP.', 'uploadfic'),
        art: <TypesArt />,
        tab: 'mimes',
        steps: [
            [__('Open the Mimes tab', 'uploadfic'), __('Go to **Uploadfic → Settings**. The **Mimes** tab lists every file type Uploadfic can allow.', 'uploadfic')],
            [__('Find the file type', 'uploadfic'), __('Each card shows the extension, its MIME type and a category tag, such as image or document.', 'uploadfic')],
            [__('Switch it on', 'uploadfic'), __('Turn on the toggle on the card. You can switch on as many types as you need.', 'uploadfic')],
            [__('Save your changes', 'uploadfic'), __('Click **Save** in the header. The type can now be uploaded in the Media Library.', 'uploadfic')],
        ],
        tip: __('Switching a type off and saving blocks new uploads of it. Files already in the Media Library stay where they are.', 'uploadfic'),
    },
    {
        id: 'custom-mime',
        icon: 'graduation',
        minutes: 2,
        title: __('Add a custom MIME type', 'uploadfic'),
        intro: __('Allow a file type that isn\'t in the list, such as a font or a GPS file.', 'uploadfic'),
        art: <CustomArt />,
        tab: 'mimes',
        steps: [
            [__('Open the form', 'uploadfic'), __('On the **Mimes** tab, click **Add custom MIME**.', 'uploadfic')],
            [__('Enter the extension', 'uploadfic'), __('Type the extension without the dot, for example woff2. Use 1 to 10 letters or numbers.', 'uploadfic')],
            [__('Enter the MIME type', 'uploadfic'), __('Type the file\'s MIME type, for example font/woff2. You can also add a description and pick a category.', 'uploadfic')],
            [__('Add it', 'uploadfic'), __('Click **Add**. The type is saved and switched on straight away, and its card gets a **Custom** tag.', 'uploadfic')],
        ],
        tip: __('Use the MIME type the file really has. MDN keeps a list of common MIME types. For safety, PHP, script and executable files, and text/html, can\'t be added.', 'uploadfic'),
    },
    {
        id: 'who-can-upload',
        icon: 'users',
        minutes: 1,
        title: __('Choose who can upload a file type', 'uploadfic'),
        intro: __('Limit a file type to the user roles you trust, for example SVG for Administrators only.', 'uploadfic'),
        art: <WhoArt />,
        tab: 'mimes',
        steps: [
            [__('Open "Who can upload"', 'uploadfic'), __('On the **Mimes** tab, find the file type\'s card and click its people icon (**Who can upload**).', 'uploadfic')],
            [__('Check the roles', 'uploadfic'), __('Check every role that may upload this type. Roles marked "no Media Library access" can\'t upload any files.', 'uploadfic')],
            [__('Save', 'uploadfic'), __('Click **Save** in the popup. The card\'s **Who can upload:** row now lists the roles.', 'uploadfic')],
            [__('Undo it any time', 'uploadfic'), __('To let everyone upload the type again, uncheck every role and click **Save**. The card shows **Everyone**.', 'uploadfic')],
        ],
        tip: __('This works for types WordPress allows by default too. Limiting PDF to Editors, for example, blocks PDF uploads for every other role.', 'uploadfic'),
    },
    {
        id: 'size-limit',
        icon: 'gauge',
        minutes: 1,
        title: __('Set a maximum upload size', 'uploadfic'),
        intro: __('Stop people from uploading files bigger than you want, for every role at once.', 'uploadfic'),
        art: <SizeArt />,
        tab: 'upload_max_size',
        steps: [
            [__('Open Upload Max Size', 'uploadfic'), __('Go to **Uploadfic → Settings** and open the **Upload Max Size** tab.', 'uploadfic')],
            [__('Turn the limit on', 'uploadfic'), __('Switch on **Enable/Disable Max File Size**.', 'uploadfic')],
            [__('Enter the size', 'uploadfic'), __('Under **General limit**, enter a number and choose **MB** or **GB**. The **Server limit** badge shows the largest file your server accepts.', 'uploadfic')],
            [__('Save your changes', 'uploadfic'), __('Click **Save** in the header.', 'uploadfic')],
        ],
        tip: __('Uploadfic can lower your server\'s limit but not raise it. If you enter more than the server accepts, you\'ll see a warning and uploads stay at the server limit.', 'uploadfic'),
    },
    {
        id: 'role-size',
        icon: 'server',
        minutes: 2,
        title: __('Give each role its own size limit', 'uploadfic'),
        intro: __('Let Administrators upload big files while keeping Authors to something smaller.', 'uploadfic'),
        art: <RolesArt />,
        tab: 'upload_max_size',
        steps: [
            [__('Turn on role limits', 'uploadfic'), __('On the **Upload Max Size** tab, with the size limit on, switch on **Limit By User Role**.', 'uploadfic')],
            [__('Enter a size per role', 'uploadfic'), __('Enter a size next to each role that needs its own limit. Leave a role empty to use the general limit.', 'uploadfic')],
            [__('Check the result', 'uploadfic'), __('The **Users can upload** column shows the limit each role really gets, and warns you when a size is more than your server accepts.', 'uploadfic')],
            [__('Save your changes', 'uploadfic'), __('Click **Save** in the header.', 'uploadfic')],
        ],
        tip: __('A user with several roles gets the largest of their limits. Roles without Media Library access are hidden; click "Show more roles" to set a limit for them too.', 'uploadfic'),
    },
    {
        id: 'troubleshoot',
        icon: 'alert',
        minutes: 3,
        title: __('Fix "not allowed to upload this file type"', 'uploadfic'),
        intro: __('Work through these checks when WordPress still refuses a file.', 'uploadfic'),
        art: <ErrorArt />,
        tab: 'mimes',
        steps: [
            [__('Is the type switched on and saved?', 'uploadfic'), __('On the **Mimes** tab, check the type\'s toggle is on. If you just switched it on, click **Save**.', 'uploadfic')],
            [__('Can this user\'s role upload it?', 'uploadfic'), __('Look at the card\'s **Who can upload:** row. It must say **Everyone** or include the uploader\'s role.', 'uploadfic')],
            [__('Is the MIME type right?', 'uploadfic'), __('WordPress checks the file\'s real content. For a custom type, click the pencil icon and make sure the MIME type matches the file.', 'uploadfic')],
            [__('Is the file too big?', 'uploadfic'), __('A different message means the file is too large. Check the **Upload Max Size** tab and your server limit.', 'uploadfic')],
        ],
        tip: __('Still stuck? Ask on the support forum and include the file extension and the exact error message.', 'uploadfic'),
        help: true,
    },
];

// Turn **label** into a UI chip.
function Rich({ text }) {
    return text.split(/\*\*(.+?)\*\*/g).map((part, index) => (
        index % 2 === 1 ? <span key={index} className="ua-gs-ui">{part}</span> : part
    ));
}

/**
 * Compact tutorial list for the Get Started tab.
 */
export function TutorialList({ openTutorial }) {
    return (
        <div className="ua-gs-tutorial-grid">
            {getTutorials().map(({ id, icon, title, minutes }, index) => (
                <button key={id} type="button" className="ua-gs-card ua-gs-tutorial-tile is-link" onClick={() => openTutorial(id)}>
                    <span className="ua-gs-chip ua-gs-chip--blue"><Icon name={icon} /></span>
                    <span className="ua-gs-tutorial-tile-text">
                        <small>{sprintf(__('Tutorial %d', 'uploadfic'), index + 1)}</small>
                        <strong>{title}</strong>
                        <span className="ua-gs-meta"><Icon name="clock" size={13} />{sprintf(__('%d min', 'uploadfic'), minutes)}</span>
                    </span>
                    <span className="ua-gs-corner"><Icon name="arrowRight" size={14} /></span>
                </button>
            ))}
        </div>
    );
}

/**
 * The Tutorials tab: guide list on the left, the open guide on the right.
 */
export default function Tutorials({ guide, setGuide }) {
    const tutorials = getTutorials();
    const index = Math.max(0, tutorials.findIndex((t) => t.id === guide));
    const current = tutorials[index];
    const next = tutorials[index + 1];

    const open = (id) => {
        setGuide(id);
        const panel = document.querySelector('.ua-gs-tutorial');
        if (panel && panel.getBoundingClientRect().top < 100) {
            window.scrollTo({ top: panel.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
        }
    };

    return (
        <section className="ua-gs-section">
            <div className="ua-gs-heading">
                <h2>{__('Learn Uploadfic, step by step', 'uploadfic')}</h2>
                <p>{__('Short guides for everything Uploadfic does. Pick one to get started.', 'uploadfic')}</p>
            </div>

            <div className="ua-gs-tutorials">
                <nav className="ua-gs-card ua-gs-tutorial-nav" aria-label={__('Tutorials', 'uploadfic')}>
                    {tutorials.map((t, i) => (
                        <button
                            key={t.id}
                            type="button"
                            className={t.id === current.id ? 'is-active' : ''}
                            aria-current={t.id === current.id ? 'step' : undefined}
                            onClick={() => open(t.id)}
                        >
                            <span className="ua-gs-tutorial-nav-num">{i + 1}</span>
                            <span className="ua-gs-tutorial-nav-text">
                                <strong>{t.title}</strong>
                                <small>{sprintf(__('%d min', 'uploadfic'), t.minutes)}</small>
                            </span>
                        </button>
                    ))}
                </nav>

                <article className="ua-gs-card ua-gs-tutorial" key={current.id}>
                    <header className="ua-gs-tutorial-head">
                        <span className="ua-gs-meta">
                            {sprintf(__('Tutorial %1$d of %2$d', 'uploadfic'), index + 1, tutorials.length)}
                            <span aria-hidden="true">·</span>
                            <Icon name="clock" size={13} />
                            {sprintf(__('%d min', 'uploadfic'), current.minutes)}
                        </span>
                        <h3>{current.title}</h3>
                        <p>{current.intro}</p>
                    </header>

                    <div className="ua-gs-tutorial-art">{current.art}</div>

                    <ol className="ua-gs-tutorial-steps">
                        {current.steps.map(([title, text], i) => (
                            <li key={title}>
                                <span className="ua-gs-tutorial-step-num">{i + 1}</span>
                                <div>
                                    <strong>{title}</strong>
                                    <p><Rich text={text} /></p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    {current.tip && (
                        <div className="ua-gs-tip">
                            <Icon name="bulb" size={18} />
                            <p><strong>{__('Tip:', 'uploadfic')}</strong> {current.tip}</p>
                        </div>
                    )}

                    <footer className="ua-gs-tutorial-foot">
                        <a className="ua-gs-btn" href={current.help ? SUPPORT_URL : settingsLink(current.tab)} {...(current.help ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                            {current.help ? __('Ask on the support forum', 'uploadfic') : __('Try it in Settings', 'uploadfic')}
                            <Icon name={current.help ? 'arrowUpRight' : 'arrowRight'} size={14} />
                        </a>
                        {next && (
                            <button type="button" className="ua-gs-next" onClick={() => open(next.id)}>
                                <small>{__('Next tutorial', 'uploadfic')}</small>
                                <span>{next.title}<Icon name="arrowRight" size={14} /></span>
                            </button>
                        )}
                    </footer>
                </article>
            </div>
        </section>
    );
}
