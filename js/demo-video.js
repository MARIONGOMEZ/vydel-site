/* Vidéo démo : chargement paresseux quand la section approche, lecture muette en boucle. */
(function () {
  var video = document.getElementById("vydel-demo-video");
  if (!video) return;
  var loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    var s = document.createElement("script");
    s.src = "js/demo-video-data.js";
    s.onload = function () {
      try {
        var b64 = window.VYDEL_DEMO_VIDEO_B64 || "";
        var bin = atob(b64), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        video.src = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        video.muted = true;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          var p = video.play(); if (p && p.catch) p.catch(function () {});
        }
      } catch (e) { /* poster + contrôles restent affichés */ }
    };
    document.head.appendChild(s);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { load(); io.disconnect(); }
    }, { rootMargin: "400px" });
    io.observe(video);
  } else { load(); }
})();
