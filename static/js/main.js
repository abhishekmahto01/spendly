// main.js — YouTube video popup
(function () {
    var modal = document.getElementById('video-modal');
    if (!modal) return;

    var ORIGIN = 'https://www.youtube-nocookie.com';
    var iframe = document.getElementById('video-iframe');
    var titleEl = document.getElementById('video-modal-title');
    var endScreen = document.getElementById('video-end');
    var currentId = null;

    function play(id) {
        currentId = id;
        endScreen.hidden = true;
        iframe.src = ORIGIN + '/embed/' + encodeURIComponent(id) +
            '?autoplay=1&rel=0&modestbranding=1&enablejsapi=1&origin=' +
            encodeURIComponent(window.location.origin);
    }

    function open(card) {
        titleEl.textContent = card.dataset.videoTitle || '';
        play(card.dataset.videoId);
        modal.showModal();
    }

    function close() {
        if (modal.open) modal.close();
    }

    // Stop playback whenever the modal closes (button, Esc, backdrop, end screen)
    modal.addEventListener('close', function () {
        iframe.src = 'about:blank';
        currentId = null;
        endScreen.hidden = true;
    });

    document.querySelectorAll('.video-card').forEach(function (card) {
        card.addEventListener('click', function () { open(card); });
    });

    document.getElementById('video-close').addEventListener('click', close);
    document.getElementById('video-end-close').addEventListener('click', close);
    document.getElementById('video-replay').addEventListener('click', function () {
        if (currentId) play(currentId);
    });

    // Click on the dark backdrop (outside the player) closes it
    modal.addEventListener('click', function (e) {
        if (e.target === modal) close();
    });

    // Ask YouTube to report player state so we can detect the end of the video
    iframe.addEventListener('load', function () {
        if (!currentId || !iframe.contentWindow) return;
        iframe.contentWindow.postMessage(
            JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), ORIGIN);
    });

    window.addEventListener('message', function (e) {
        if (e.origin !== ORIGIN || e.source !== iframe.contentWindow) return;
        var data;
        try { data = JSON.parse(e.data); } catch (err) { return; }
        var ended = (data.event === 'onStateChange' && data.info === 0) ||
                    (data.event === 'infoDelivery' && data.info && data.info.playerState === 0);
        if (ended) endScreen.hidden = false;
    });
})();
