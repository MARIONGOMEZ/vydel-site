/* Vidéo démo Vydel : source MP4 directe servie par sw-demo-video.js.
   Safari/iPad a besoin d'une vraie URL avec réponses Range ; l'ancien
   chargement en Blob URL après IntersectionObserver laissait les contrôles
   sans source quand on appuyait sur Lecture. */
(function () {
  var video = document.getElementById("vydel-demo-video");
  if (!video) return;
  var fallback = document.getElementById("vydel-demo-video-link-2") || document.getElementById("vydel-demo-video-link");
  var directSrc = video.getAttribute("data-src") || "video/vydel-demo.mp4";
  var started = false;
  var fallbackStarted = false;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  video.muted = true;
  video.setAttribute("muted", "");
  video.playsInline = true;
  video.preload = "metadata";

  function tryPlay() {
    if (reduced) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () { /* contrôles natifs disponibles */ });
  }

  function setDirectSource() {
    if (started) return;
    started = true;
    video.src = directSrc;
    if (fallback) fallback.href = directSrc;
    video.load();
    tryPlay();
  }

  function loadDataFallback() {
    if (fallbackStarted) return;
    fallbackStarted = true;
    var s = document.createElement("script");
    s.src = "js/demo-video-data.js?v=2";
    s.onload = function () {
      try {
        var b64 = window.VYDEL_DEMO_VIDEO_B64 || "";
        var bin = atob(b64), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        var blobUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        video.src = blobUrl;
        if (fallback) fallback.href = blobUrl;
        video.load();
        tryPlay();
      } catch (e) {
        if (fallback && window.VYDEL_DEMO_VIDEO_B64) {
          fallback.href = "data:video/mp4;base64," + window.VYDEL_DEMO_VIDEO_B64;
        }
      }
    };
    s.onerror = function () { /* poster + lien de secours restent affichés */ };
    document.head.appendChild(s);
  }

  video.addEventListener("error", function () {
    if (started && !fallbackStarted) loadDataFallback();
  }, true);
  video.addEventListener("click", function () {
    if (!started) setDirectSource();
    if (video.paused) {
      var p = video.play();
      if (p && p.catch) p.catch(function () { loadDataFallback(); });
    }
  });

  if ("serviceWorker" in navigator) {
    var ready = navigator.serviceWorker.register("sw-demo-video.js", { scope: "./" })
      .then(function () { return navigator.serviceWorker.ready; });
    var timeout = new Promise(function (_, reject) {
      setTimeout(function () { reject(new Error("service worker timeout")); }, 4000);
    });
    Promise.race([ready, timeout]).then(function () {
      if (navigator.serviceWorker.controller) {
        setDirectSource();
      } else {
        navigator.serviceWorker.addEventListener("controllerchange", setDirectSource, { once: true });
        setTimeout(setDirectSource, 1500);
      }
    }).catch(loadDataFallback);
  } else {
    loadDataFallback();
  }
})();
