import Settings from "./components/Settings";
import GettingStarted from "./components/GettingStarted";
import Dashboard from "./includes/dashboard";

; (function ($) {
    // Render a React app into an element, if the element is on the page.
    const mount = (id, app) => {
        const element = document.getElementById(id);

        if (!element) {
            return;
        }

        const { createRoot, render } = wp.element;

        if (typeof createRoot === 'function') {
            // WordPress 6.2+ (React 18): concurrent root, no deprecation warning.
            createRoot(element).render(app);
        } else {
            // Older WordPress (React 17 or earlier) has no createRoot.
            render(app, element);
        }
    };

    const app = {

        init: () => {
            mount('uploadfic-settings', <Settings />);
            mount('uploadfic-getting-started', <GettingStarted />);
        },

        ready: () => {
            Dashboard.init();
        },
    }

    app.init();
    $(document).ready(app.ready);

})(jQuery);
