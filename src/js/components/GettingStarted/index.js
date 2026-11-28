import Icon from "./Icons";
import {
    PLUGIN_URL, SUPPORT_URL, REVIEW_URL, settingsLink,
    getSetup, getFaqs, getReleases, getBadgeLabel,
} from "./data";
import { TypesArt, CustomArt, RolesArt } from "./art";
import Tutorials, { TutorialList, getTutorials } from "./Tutorials";

const { useState, useEffect } = wp.element;
const { __, sprintf } = wp.i18n;

const TABS = ['overview', 'tutorials', 'faq', 'whats-new'];

// ?page=uploadfic-getting-started&tab=faq opens that tab, and
// &tab=tutorials&guide=custom-mime opens that tutorial.
const getInitialTab = () => {
    const tab = new URLSearchParams(window.location.search).get('tab');
    return TABS.includes(tab) ? tab : 'overview';
};

const getInitialGuide = () => {
    const guide = new URLSearchParams(window.location.search).get('guide');
    const ids = getTutorials().map((t) => t.id);
    return ids.includes(guide) ? guide : ids[0];
};

/* ------------------------------------------------------------------ Hero */

function Hero({ openTutorial }) {
    return (
        <header className="ua-gs-hero">
            <div className="ua-gs-hero-glow" aria-hidden="true"></div>
            <div className="ua-gs-hero-grid" aria-hidden="true"></div>

            <span className="ua-gs-hero-version">
                {sprintf(__('Version %s', 'uploadfic'), uploadfic.version)}
            </span>

            <div className="ua-gs-hero-inner">
                <img className="ua-gs-hero-logo" src={`${uploadfic.pluginUrl}/assets/images/logo.svg`} alt="" />
                <h1>
                    {__('Welcome to Uploadfic.', 'uploadfic')}
                    <span className="ua-gs-hero-accent">{__('Any file type, on your terms.', 'uploadfic')}</span>
                </h1>
                <p>{__('Allow the files WordPress blocks, and decide who can upload them and how big they can be.', 'uploadfic')}</p>
                <div className="ua-gs-hero-actions">
                    <a className="ua-gs-cta" href={settingsLink('mimes')}>
                        {__('Choose your file types', 'uploadfic')}
                        <Icon name="arrowRight" />
                    </a>
                    <button type="button" className="ua-gs-cta-ghost" onClick={() => openTutorial(getTutorials()[0].id)}>
                        <Icon name="graduation" />
                        {__('Start a tutorial', 'uploadfic')}
                    </button>
                </div>
            </div>
        </header>
    );
}

/* ------------------------------------------------------------------ Tabs */

function TabNav({ tab, setTab }) {
    const items = [
        { id: 'overview', icon: 'compass', label: __('Get Started', 'uploadfic') },
        { id: 'tutorials', icon: 'graduation', label: __('Tutorials', 'uploadfic') },
        { id: 'faq', icon: 'question', label: __('FAQ', 'uploadfic') },
        { id: 'whats-new', icon: 'rocket', label: __('What\'s New', 'uploadfic') },
    ];

    return (
        <div className="ua-gs-tabs-wrap">
            <nav className="ua-gs-tabs" role="tablist" aria-label={__('Getting Started sections', 'uploadfic')}>
                {items.map(({ id, icon, label }) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        id={`ua-gs-tab-${id}`}
                        aria-selected={tab === id}
                        aria-controls="ua-gs-panel"
                        className={tab === id ? 'is-active' : ''}
                        onClick={() => setTab(id)}
                    >
                        <Icon name={icon} size={16} />
                        {label}
                    </button>
                ))}
            </nav>
        </div>
    );
}

function SectionHeading({ title, text }) {
    return (
        <div className="ua-gs-heading">
            <h2>{title}</h2>
            {text && <p>{text}</p>}
        </div>
    );
}

/* -------------------------------------------------------------- Overview */

function SetupCards() {
    const { cards, svgOpen } = getSetup();

    return (
        <section className="ua-gs-section">
            <SectionHeading
                title={__('Your setup at a glance', 'uploadfic')}
                text={__('A live summary of your saved settings.', 'uploadfic')}
            />

            <div className="ua-gs-stats">
                {cards.map(({ id, icon, label, value, note, href }) => {
                    const body = (
                        <>
                            <span className="ua-gs-stat-top">
                                <span className="ua-gs-chip ua-gs-chip--blue"><Icon name={icon} /></span>
                                {href && <span className="ua-gs-corner"><Icon name="arrowUpRight" size={14} /></span>}
                            </span>
                            <span className="ua-gs-stat-value">{value}</span>
                            <span className="ua-gs-stat-label">{label}</span>
                            <span className="ua-gs-stat-note">{note}</span>
                        </>
                    );

                    return href
                        ? <a key={id} className="ua-gs-card ua-gs-stat is-link" href={href}>{body}</a>
                        : <div key={id} className="ua-gs-card ua-gs-stat">{body}</div>;
                })}
            </div>

            {svgOpen && (
                <div className="ua-gs-callout" role="note">
                    <span className="ua-gs-chip ua-gs-chip--amber"><Icon name="shield" /></span>
                    <div>
                        <strong>{__('SVG uploads are open to every uploader.', 'uploadfic')}</strong>
                        <span>{__('SVG files can contain scripts. Limit SVG to roles you trust, such as Administrator.', 'uploadfic')}</span>
                    </div>
                    <a href={settingsLink('mimes')} className="ua-gs-link">
                        {__('Limit SVG uploads', 'uploadfic')}
                        <Icon name="arrowRight" size={14} />
                    </a>
                </div>
            )}
        </section>
    );
}

function Steps() {
    const steps = [
        {
            art: <TypesArt />,
            title: __('Enable file types', 'uploadfic'),
            text: __('Switch on SVG, JSON, ZIP and more, then click Save.', 'uploadfic'),
            action: __('Open Mimes', 'uploadfic'),
            href: settingsLink('mimes'),
        },
        {
            art: <CustomArt />,
            title: __('Add a custom MIME type', 'uploadfic'),
            text: __('Not in the list? Enter its extension and MIME type. It\'s enabled right away.', 'uploadfic'),
            action: __('Add a custom type', 'uploadfic'),
            href: settingsLink('mimes'),
        },
        {
            art: <RolesArt />,
            title: __('Set who and how much', 'uploadfic'),
            text: __('Pick the roles that can upload each type, and give each role its own size limit.', 'uploadfic'),
            action: __('Open Upload Max Size', 'uploadfic'),
            href: settingsLink('upload_max_size'),
        },
    ];

    return (
        <section className="ua-gs-section">
            <SectionHeading
                title={__('Three steps to your first upload', 'uploadfic')}
                text={__('Each one takes less than a minute.', 'uploadfic')}
            />
            <div className="ua-gs-steps">
                {steps.map(({ art, title, text, action, href }, index) => (
                    <a key={title} className="ua-gs-card ua-gs-step" href={href}>
                        <div className="ua-gs-step-art">
                            <span className="ua-gs-step-number">{index + 1}</span>
                            {art}
                        </div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                        <span className="ua-gs-link">{action}<Icon name="arrowRight" size={14} /></span>
                    </a>
                ))}
            </div>
        </section>
    );
}

function HelpCards({ setTab }) {
    const cards = [
        {
            icon: 'book', tone: 'amber',
            title: __('Plugin guide', 'uploadfic'),
            text: __('Every feature explained on the plugin page.', 'uploadfic'),
            href: PLUGIN_URL,
        },
        {
            icon: 'lifeBuoy', tone: 'blue',
            title: __('Support forum', 'uploadfic'),
            text: __('Ask a question and we\'ll help you out.', 'uploadfic'),
            href: SUPPORT_URL,
        },
        {
            icon: 'question', tone: 'violet',
            title: __('Common questions', 'uploadfic'),
            text: __('Quick answers to the usual upload problems.', 'uploadfic'),
            onClick: () => setTab('faq'),
        },
    ];

    return (
        <section className="ua-gs-section ua-gs-panel-soft">
            <SectionHeading
                title={__('Stuck? We\'ve got you.', 'uploadfic')}
                text={__('Read the guide, check the FAQ, or ask us.', 'uploadfic')}
            />
            <div className="ua-gs-help">
                {cards.map(({ icon, tone, title, text, href, onClick }) => {
                    const body = (
                        <>
                            <span className="ua-gs-stat-top">
                                <span className={`ua-gs-chip ua-gs-chip--${tone}`}><Icon name={icon} /></span>
                                <span className="ua-gs-corner"><Icon name={href ? 'arrowUpRight' : 'arrowRight'} size={14} /></span>
                            </span>
                            <strong>{title}</strong>
                            <span>{text}</span>
                        </>
                    );

                    return href
                        ? <a key={title} className="ua-gs-card ua-gs-help-card is-link" href={href} target="_blank" rel="noopener noreferrer">{body}</a>
                        : <button key={title} type="button" className="ua-gs-card ua-gs-help-card is-link" onClick={onClick}>{body}</button>;
                })}
            </div>
        </section>
    );
}

function ReviewBanner() {
    return (
        <section className="ua-gs-review">
            <div>
                <span className="ua-gs-stars" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((n) => <Icon key={n} name="star" size={16} />)}
                </span>
                <strong>{__('Enjoying Uploadfic?', 'uploadfic')}</strong>
                <span>{__('A quick review helps other people find it, and tells us what to build next.', 'uploadfic')}</span>
            </div>
            <a className="ua-gs-review-btn" href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
                {__('Leave a review', 'uploadfic')}
                <Icon name="arrowRight" size={14} />
            </a>
        </section>
    );
}

function Overview({ setTab, openTutorial }) {
    return (
        <>
            <SetupCards />
            <Steps />
            <section className="ua-gs-section">
                <SectionHeading
                    title={__('Learn Uploadfic, step by step', 'uploadfic')}
                    text={__('Short tutorials that walk you through each setting.', 'uploadfic')}
                />
                <TutorialList openTutorial={openTutorial} />
            </section>
            <HelpCards setTab={setTab} />
            <ReviewBanner />
        </>
    );
}

/* ------------------------------------------------------------------- FAQ */

function Faq() {
    const [open, setOpen] = useState(0);

    return (
        <section className="ua-gs-section ua-gs-narrow">
            <SectionHeading
                title={__('Questions worth asking', 'uploadfic')}
                text={__('What Uploadfic changes, and what it leaves to your server.', 'uploadfic')}
            />
            <div className="ua-gs-card ua-gs-accordion">
                {getFaqs().map(({ q, a }, index) => {
                    const isOpen = open === index;
                    return (
                        <div key={q} className={`ua-gs-accordion-item ${isOpen ? 'is-open' : ''}`}>
                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={`ua-gs-faq-${index}`}
                                    onClick={() => setOpen(isOpen ? -1 : index)}
                                >
                                    {q}
                                    <Icon name="chevronDown" />
                                </button>
                            </h3>
                            <div id={`ua-gs-faq-${index}`} className="ua-gs-accordion-body" hidden={!isOpen}>
                                <p>{a}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            <p className="ua-gs-after">
                {__('Still stuck?', 'uploadfic')}{' '}
                <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">{__('Ask on the support forum', 'uploadfic')}</a>
            </p>
        </section>
    );
}

/* ------------------------------------------------------------ What's new */

function WhatsNew() {
    return (
        <section className="ua-gs-section ua-gs-narrow">
            <SectionHeading
                title={__('What\'s new in Uploadfic', 'uploadfic')}
                text={sprintf(__('The latest releases, newest first. You are on version %s.', 'uploadfic'), uploadfic.version)}
            />
            <div className="ua-gs-card ua-gs-releases">
                {getReleases().map(({ version, items }) => (
                    <div key={version} className="ua-gs-release">
                        <div className="ua-gs-release-meta">
                            <strong>{version}</strong>
                            {version === uploadfic.version && (
                                <span className="ua-gs-installed">{__('Installed', 'uploadfic')}</span>
                            )}
                        </div>
                        <ul>
                            {items.map(([type, text]) => (
                                <li key={text}>
                                    <span className={`ua-gs-badge ua-gs-badge--${type}`}>{getBadgeLabel(type)}</span>
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ Page */

export default function GettingStarted() {
    const [tab, setTab] = useState(getInitialTab);
    const [guide, setGuide] = useState(getInitialGuide);

    // Keep the tab (and open tutorial) in the URL so it survives a reload and can be shared.
    useEffect(() => {
        const url = new URL(window.location.href);
        if (tab === 'overview') {
            url.searchParams.delete('tab');
        } else {
            url.searchParams.set('tab', tab);
        }
        if (tab === 'tutorials') {
            url.searchParams.set('guide', guide);
        } else {
            url.searchParams.delete('guide');
        }
        window.history.replaceState(null, '', url.toString());
    }, [tab, guide]);

    const changeTab = (next) => {
        setTab(next);
        // If the reader has scrolled past the hero, bring the new panel's top into view.
        const hero = document.querySelector('.ua-gs-hero');
        if (hero) {
            // Leave room for the admin bar and the sticky tab bar.
            const target = hero.getBoundingClientRect().bottom + window.scrollY - 70;
            if (window.scrollY > target) {
                window.scrollTo({ top: target, behavior: 'smooth' });
            }
        }
    };

    // Opening a tutorial always scrolls to it, even from the hero.
    const openTutorial = (id) => {
        setGuide(id);
        setTab('tutorials');
        const hero = document.querySelector('.ua-gs-hero');
        if (hero) {
            window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY - 70, behavior: 'smooth' });
        }
    };

    return (
        <div className="ua-gs">
            <Hero openTutorial={openTutorial} />
            <TabNav tab={tab} setTab={changeTab} />
            <div id="ua-gs-panel" className="ua-gs-body" role="tabpanel" aria-labelledby={`ua-gs-tab-${tab}`}>
                {tab === 'overview' && <Overview setTab={changeTab} openTutorial={openTutorial} />}
                {tab === 'tutorials' && <Tutorials guide={guide} setGuide={setGuide} />}
                {tab === 'faq' && <Faq />}
                {tab === 'whats-new' && <WhatsNew />}
            </div>
        </div>
    );
}
