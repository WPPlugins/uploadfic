import Settings from "./components/Settings";
import Dashboard from "./includes/dashboard";

; (function ($) {
    const app = {

        init: () => {
            app.initSettings();
        },

        ready: () => {
            Dashboard.init();
        },

        initSettings: () => {
            const element = document.getElementById('uploadfic-settings');

            if (element) {
                ReactDOM.render(<Settings />, element);
            }
        },
    }

    app.init();
    $(document).ready(app.ready);

})(jQuery);