(function () {
    'use strict';

    function addStyle() {
        const style = document.createElement('style');

        style.innerHTML = `
        /* ================================
           LAMPA OLED PURE BLACK
           Only replaces backgrounds
           ================================ */

        body,
        .app,
        .activity,
        .activity__content,
        .full-start,
        .full-start-new,
        .main,
        .background,
        .black--style,
        .menu,
        .menu__content,
        .menu__body,
        .head {
            background: #000000 !important;
            background-image: none !important;
        }

        .settings,
        .settings-param,
        .settings-folder,
        .selectbox,
        .search-source,
        .torrent-stream,
        .broadcast__scan,
        .files,
        .explorer,
        .notice {
            background: #050505 !important;
            background-image: none !important;
        }

        .player-panel,
        .player-info,
        .player-controls {
            background: rgba(0, 0, 0, 0.92) !important;
        }

        .card__gradient,
        .full-start__background,
        .cover__gradient,
        .player-panel__gradient {
            background-image: none !important;
        }

        .menu__item.focus,
        .card.focus,
        .focus {
            background: rgba(255, 255, 255, 0.06) !important;
            box-shadow: none !important;
        }

        .menu__text,
        .card__title,
        .head__title,
        .settings-param__name {
            color: #ffffff !important;
        }

        * {
            backdrop-filter: none !important;
        }
        `;

        document.head.appendChild(style);
    }

    function start() {
        addStyle();

        if (window.Lampa && Lampa.Noty) {
            Lampa.Noty.show('OLED Black enabled');
        }

        console.log('OLED Black loaded');
    }

    if (window.appready) {
        start();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') start();
        });
    }
})();