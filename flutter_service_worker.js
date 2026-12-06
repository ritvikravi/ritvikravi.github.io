'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"404.html": "21f94a2badfed494af4ed2738cbaec5d",
"assets/AssetManifest.bin": "aa84486e7b9df1f5831c425851187f09",
"assets/AssetManifest.bin.json": "d053cbf8463aff63eadf86451cbcd45b",
"assets/AssetManifest.json": "c01ba6e6a60a8ad03857517517d45030",
"assets/FontManifest.json": "3ba95e877e8d977ed295b7a8efefeff7",
"assets/fonts/MaterialIcons-Regular.otf": "b005f41f180fac5dca43070002fa1caf",
"assets/NOTICES": "c9573a834dd76764de272dd26578e472",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_AMS-Regular.ttf": "657a5353a553777e270827bd1630e467",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Caligraphic-Bold.ttf": "a9c8e437146ef63fcd6fae7cf65ca859",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Caligraphic-Regular.ttf": "7ec92adfa4fe03eb8e9bfb60813df1fa",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Fraktur-Bold.ttf": "46b41c4de7a936d099575185a94855c4",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Fraktur-Regular.ttf": "dede6f2c7dad4402fa205644391b3a94",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Bold.ttf": "9eef86c1f9efa78ab93d41a0551948f7",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-BoldItalic.ttf": "e3c361ea8d1c215805439ce0941a1c8d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Italic.ttf": "ac3b1882325add4f148f05db8cafd401",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Regular.ttf": "5a5766c715ee765aa1398997643f1589",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Math-BoldItalic.ttf": "946a26954ab7fbd7ea78df07795a6cbc",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Math-Italic.ttf": "a7732ecb5840a15be39e1eda377bc21d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Bold.ttf": "ad0a28f28f736cf4c121bcb0e719b88a",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Italic.ttf": "d89b80e7bdd57d238eeaa80ed9a1013a",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Regular.ttf": "b5f967ed9e4933f1c3165a12fe3436df",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Script-Regular.ttf": "55d2dcd4778875a53ff09320a85a5296",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size1-Regular.ttf": "1e6a3368d660edc3a2fbbe72edfeaa85",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size2-Regular.ttf": "959972785387fe35f7d47dbfb0385bc4",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size3-Regular.ttf": "e87212c26bb86c21eb028aba2ac53ec3",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size4-Regular.ttf": "85554307b465da7eb785fd3ce52ad282",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Typewriter-Regular.ttf": "87f56927f1ba726ce0591955c8b3b42d",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "a53b2f3b5e8b70bef185232e6adf43ad",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "262525e2081311609d1fdab966c82bfc",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "269f971cec0d5dc864fe9ae080b19e23",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"CNAME": "0cc8a7197e0229bf6e19d9a58ab6ad61",
"comments-config.json": "075302f2cc837af5c30b39ff0cb59c6c",
"comments.html": "355b286e18367ee18a9e04cc2ab1ab7b",
"content/blog/engineering_superhero.md": "e43e9a745b6e667c784e7f393e87bd11",
"content/blog/icidtsm.md": "2d86d23deda4993d3f907a6b96389c82",
"content/blog/interiit_lead.md": "ef95264ddf6b5cb400f1ae3c74308d72",
"content/blog/meche_ai.md": "97eb39f04a6dc4be2b6441fee2d3861f",
"content/blog/tedx_lead.md": "957a70d957f804df59b40adc23a40ab1",
"content/index.json": "230c6e8da2e197156687b1cc53a949d9",
"content/note_ammabday.md": "6d850afbcb8172d55ce8d0695192eb62",
"content/note_em_dash.md": "f93be79eecc6c80c5b96d7a3f4fed815",
"content/note_sportslove.md": "39732cbd11847d5b2f50f2c61ff489bb",
"content/project_737_max.md": "333f006cceff8c7e5c20b495412b80bf",
"content/project_ebike.md": "aea5ba97505bbcb178021d4c64060d2f",
"content/project_home_gym.md": "7cb04e92eada72c89d795fcee36f98f1",
"content/project_jensen.md": "3e093233b96b24f5046375db7fca0637",
"content/project_meche_fund.md": "58c27f2607db7db3e791ba047bc88b09",
"favicon.png": "f06dfd2094b47e1243a5b444ef08827a",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "e145ac4cdb80a5ca101dcb8f6da207cf",
"giscus-dark.css": "4cb02560e4e46933fa83f678fc9cc935",
"giscus-light.css": "30b658ec2992812864a773e8255c22b3",
"icons/Icon-192.png": "f06dfd2094b47e1243a5b444ef08827a",
"icons/Icon-512.png": "f06dfd2094b47e1243a5b444ef08827a",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"images/2008.jpg": "37b6dd0ad1a17627ad815e1ade484c1c",
"images/2024.jpg": "c81f8ffaa66b1811acd09e3b5d7cc418",
"images/amma-lv.png": "b763e20152bd569370ff3060acb981eb",
"images/amma-ny.png": "e167dfc6d6e0039e563498720c2459ff",
"images/amma2.jpg": "82bb18aa78e09b6fd1e43cf6a428d2fb",
"images/candid_speakers.png": "2ef65575bb8e07e8f8dc1d047d5bf1b4",
"images/cartwheel.png": "6bc2590758a0c322c4f3a7ec4584fec3",
"images/dad3.JPG": "c69f8324bad0316997114399998d74cd",
"images/edge_ai_economic_propagation.gif": "993951316e232aa852c0fb61b5076338",
"images/goodie_bags.png": "3ca0449bb625df143cac42bbd24eb08a",
"images/icidtsm_1.png": "d2c631d15d64fae12f6e97b17305a7d0",
"images/icidtsm_2.jpg": "33a5ec1ebd6cfe25f1c1db9a1b3088d0",
"images/icidtsm_3.png": "d496579dfa362cc07bbe3cb36b5f67a3",
"images/icidtsm_4.png": "7eb5ed9c1522de6efc96a3fd95f3425a",
"images/icidtsm_5.png": "3f7503661de146f9fd47291af0aa5521",
"images/icidtsm_6.png": "dbee9185fd5f593e2516a1cbdeb523ca",
"images/icidtsm_7.png": "a2aa7f4cbe76c2b39bc57ef1c7c924c1",
"images/jadeja.png": "cb80dfa9b5312333dbce8b5e14c75b33",
"images/joshiba_dev.png": "3f2f51ba87e68494e2c1cecf0edb6f89",
"images/koji.jpg": "d937ed159b507686058914c1703e585d",
"images/profile.jpeg": "59ea9c41ed8f5444c01cee70a109d7f3",
"images/profile2.jpeg": "e6efc124e69e959509f9a8f9267e5754",
"images/range.png": "ed277b5ee18b95b642b3ff1d1be59814",
"images/simple_demo.gif": "2fdec7371a92d9097938af01c9413c76",
"images/sketch.jpg": "2921461d1ccd18ee1036e7342903aba8",
"images/soccer.JPG": "2e761b2f32be8d9673d0753adbb03455",
"images/swimming.JPG": "5bb3668e51a796f4275ff381c5d1ec01",
"images/team_speakers.png": "a53f24da27be9eee3be3d2c532fa9537",
"index.html": "3e8cd89faec3b031c0e7bd228d374164",
"/": "3e8cd89faec3b031c0e7bd228d374164",
"main.dart.js": "92ee54bff2d3f752359d80b5a08b7f8e",
"manifest.json": "c1b0f9e5c725ea2df68d620590b2df3d",
"resume.pdf": "070586303cd16d9821974f8f60ddc2d3",
"robots.txt": "06155498493e7786600c9e019cfc7244",
"sitemap.xml": "54b5626216d1777a8e75a10a9a84ad6c",
"version.json": "f3f0b83f9bbaddc8c05f51618c934472"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
