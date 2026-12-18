/* Sert la vidéo démo à une vraie URL MP4, avec réponses Range pour Safari/iPad.
   Le MP4 reste stocké en base64 dans js/demo-video-data.js car le connecteur
   GitHub utilisé pour publier le site ne pousse que du texte UTF-8. */
importScripts("js/demo-video-data.js?v=2");

var VIDEO_PATH = "/video/vydel-demo.mp4";
var videoBytes = null;

function getVideoBytes() {
  if (videoBytes) return videoBytes;
  var bin = atob(self.VYDEL_DEMO_VIDEO_B64 || "");
  videoBytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) videoBytes[i] = bin.charCodeAt(i);
  return videoBytes;
}

self.addEventListener("install", function (event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname !== VIDEO_PATH) return;

  var bytes = getVideoBytes();
  var total = bytes.byteLength;
  var headers = {
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=86400"
  };

  if (event.request.method === "HEAD") {
    headers["Content-Length"] = String(total);
    event.respondWith(new Response(null, { status: 200, headers: headers }));
    return;
  }

  var range = event.request.headers.get("range");
  var match = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (match && (match[1] || match[2])) {
    var start, end;
    if (!match[1]) {
      var suffix = parseInt(match[2], 10);
      start = Math.max(total - suffix, 0);
      end = total - 1;
    } else {
      start = parseInt(match[1], 10);
      end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
    }
    if (start > end || start >= total) {
      headers["Content-Range"] = "bytes */" + total;
      event.respondWith(new Response(null, { status: 416, headers: headers }));
      return;
    }
    var chunk = bytes.subarray(start, end + 1);
    headers["Content-Range"] = "bytes " + start + "-" + end + "/" + total;
    headers["Content-Length"] = String(chunk.byteLength);
    event.respondWith(new Response(chunk, { status: 206, headers: headers }));
    return;
  }

  headers["Content-Length"] = String(total);
  event.respondWith(new Response(bytes, { status: 200, headers: headers }));
});
