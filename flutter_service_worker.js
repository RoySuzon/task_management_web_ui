'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "8d20f61c412aa19dd63a1ab15f36c3a7",
"assets/AssetManifest.bin.json": "df54504745728eeb3dd206eab9355866",
"assets/assets/icons/Add%2520Person.svg": "46336d2d4a3c2f3f49ee685addff4e96",
"assets/assets/icons/arrow_chevron_left.svg": "a717981c7286b2d24bf2360fbf731e44",
"assets/assets/icons/Calendar%2520Check.svg": "52d45e07bcc5ed9fd111a22ae1691b69",
"assets/assets/icons/calendar.svg": "f762d603c334cce1cecf53c02569cc1d",
"assets/assets/icons/cam.svg": "414bd3ef16b4793a77f052fe882d14b4",
"assets/assets/icons/cross.svg": "bf4086933105562b4901540dcbd4d554",
"assets/assets/icons/document.svg": "2643394d91d7b9c0c44d294bec3954f1",
"assets/assets/icons/Link.svg": "d2b7904be52546614d5b575768e1fe90",
"assets/assets/icons/mail.svg": "f93b2fbc2918f5447c3ce35fdd85c75d",
"assets/assets/icons/More%2520Vertical.svg": "3226c1b7347dd1c25f88877c9a8760d5",
"assets/assets/icons/pass.svg": "dca2efca209732b88b44a9bb59c5ca59",
"assets/assets/icons/profile.svg": "9d6eb79a3c0878556f34cb909353d1b0",
"assets/assets/icons/roy.svg": "a0d9422c676e973468af47df463e321f",
"assets/assets/icons/Search.svg": "e0b9212a3d372981a8393164c72d1872",
"assets/assets/icons/slider.svg": "da98c023b8fa5b4d125f8bd3402c0650",
"assets/assets/icons/slider1.svg": "f583e700fb6bbc9b6105430e689760f8",
"assets/assets/icons/slider2.svg": "a405cfbe5275753e7f15e10af84391b9",
"assets/assets/icons/slider3.svg": "a2c67dc33196a6a18fce323d3f73f7fe",
"assets/assets/icons/slider4.svg": "52e335575a371eb953b6870daff40513",
"assets/assets/icons/suitcase.svg": "b8969250cc9a4ade5695e7b5a3243d85",
"assets/assets/images/background1.jpeg": "9efa6de38615280d548649e84e82e197",
"assets/assets/images/background10.jpeg": "e62f070b843f5a617dc5b95ddbe90d8f",
"assets/assets/images/background2.jpeg": "047185c9e490026ae391d5afa2171391",
"assets/assets/images/background3.jpg": "cac21da8dbab3bfd5d0feefd0307fc23",
"assets/assets/images/background4.jpeg": "c1655efe8b0d382d87da6c7d0a66de20",
"assets/assets/images/background5.jpeg": "329993b2d9f109ee851142e532f38823",
"assets/assets/images/background6.jpeg": "9a3f28987c11918ebafa1ff0e4f86006",
"assets/assets/images/background7.jpeg": "21cd94deaa9b1369bbe18caf8f572429",
"assets/assets/images/background8.jpeg": "23d75f90ebf2e39e87139b8aaed78e85",
"assets/assets/images/background9.jpeg": "f3633e8d34fc1b4c31ebfb812fd0a055",
"assets/assets/images/profile.jpg": "079e53c4d6e06458a2b4d5a7106b3cdc",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "c8facbfea4f820d75b33e27053080d8f",
"assets/NOTICES": "aad59774fc21bc3ce985e024e71a57bc",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/im_stepper/assets/me.jpg": "487511e754834bdf2e6771376d59707e",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "289fa46958a76c3f6f4096c0252f3ab7",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "d4f91758f326014fe458c7bd78d23e36",
"/": "d4f91758f326014fe458c7bd78d23e36",
"main.dart.js": "dad3899fb3a58f822842bcc831cd987e",
"manifest.json": "0f953c7c85b80d913e012eebe9ed55ba",
"version.json": "cf0f234570d659bb08ef9280fc112799"};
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
