/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-43e44e5a'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "93c26be9403b723fcf1d5c512219f20a"
  }, {
    "url": "pwa-512x512.png",
    "revision": "f2ecff2b4043e2fec97805b7bcf00d70"
  }, {
    "url": "pwa-192x192.png",
    "revision": "3026956ed7c9047df6c4c659744007dd"
  }, {
    "url": "index.html",
    "revision": "885eebaee7cba63e7047e557cf214fc1"
  }, {
    "url": "favicon.ico",
    "revision": "6c4ff644f62a1bcc76603f4a32886ad4"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "2965bafb164c7ba1b1c9458813cc17ec"
  }, {
    "url": "images/biochemic-lotus-mortar-3d.png",
    "revision": "7536ee1944c35c8af51a4c52910f0b6a"
  }, {
    "url": "icons/icon-512x512.png",
    "revision": "f2ecff2b4043e2fec97805b7bcf00d70"
  }, {
    "url": "icons/icon-512.png",
    "revision": "f2ecff2b4043e2fec97805b7bcf00d70"
  }, {
    "url": "icons/icon-192x192.png",
    "revision": "3026956ed7c9047df6c4c659744007dd"
  }, {
    "url": "icons/icon-192.png",
    "revision": "3026956ed7c9047df6c4c659744007dd"
  }, {
    "url": "assets/zap-x_mWMzry.js",
    "revision": null
  }, {
    "url": "assets/wind-DaB6iyWr.js",
    "revision": null
  }, {
    "url": "assets/utensils-C4Avj87S.js",
    "revision": null
  }, {
    "url": "assets/users-Dgkxo28J.js",
    "revision": null
  }, {
    "url": "assets/user-check-BF1GhYR_.js",
    "revision": null
  }, {
    "url": "assets/upload-lXGQrS1s.js",
    "revision": null
  }, {
    "url": "assets/triangle-alert-DsGg9CyT.js",
    "revision": null
  }, {
    "url": "assets/trash-2-DPVMG9ch.js",
    "revision": null
  }, {
    "url": "assets/tenOriginAndChartsData-6UGoCCnN.js",
    "revision": null
  }, {
    "url": "assets/stethoscope-CMt2OQ6U.js",
    "revision": null
  }, {
    "url": "assets/speechTts-JDKDO7nv.js",
    "revision": null
  }, {
    "url": "assets/share-2-BJFYS6ox.js",
    "revision": null
  }, {
    "url": "assets/search-BVLeyDlJ.js",
    "revision": null
  }, {
    "url": "assets/scan-face-yN2S9gPl.js",
    "revision": null
  }, {
    "url": "assets/scale-BavMB_qc.js",
    "revision": null
  }, {
    "url": "assets/save-BZd00fqA.js",
    "revision": null
  }, {
    "url": "assets/saltsData-DPHw0Lgw.js",
    "revision": null
  }, {
    "url": "assets/rotate-ccw-CNl_ZOwo.js",
    "revision": null
  }, {
    "url": "assets/repertoryData-D4c3ua43.js",
    "revision": null
  }, {
    "url": "assets/purify.es-BaMlDKdU.js",
    "revision": null
  }, {
    "url": "assets/printer-CDuyVoUE.js",
    "revision": null
  }, {
    "url": "assets/plus-CQeUM9FT.js",
    "revision": null
  }, {
    "url": "assets/play-VLoTrSM2.js",
    "revision": null
  }, {
    "url": "assets/mic-BvYBZWnl.js",
    "revision": null
  }, {
    "url": "assets/message-square-heart-VKWdhcXY.js",
    "revision": null
  }, {
    "url": "assets/leaf-DVZhleqA.js",
    "revision": null
  }, {
    "url": "assets/index.es-inEkLNLL.js",
    "revision": null
  }, {
    "url": "assets/index-DMr_T0ef.js",
    "revision": null
  }, {
    "url": "assets/index-BVCfpuBf.css",
    "revision": null
  }, {
    "url": "assets/html2canvas-BLoFsd1q.js",
    "revision": null
  }, {
    "url": "assets/holisticSaltsData-CILrvCAx.js",
    "revision": null
  }, {
    "url": "assets/holisticAtlasBatch3Data-BZptUIck.js",
    "revision": null
  }, {
    "url": "assets/history-BRPDWJDi.js",
    "revision": null
  }, {
    "url": "assets/heart-handshake-DCGuvlXf.js",
    "revision": null
  }, {
    "url": "assets/hand-CvOVoqMg.js",
    "revision": null
  }, {
    "url": "assets/funnel-1p3b-23O.js",
    "revision": null
  }, {
    "url": "assets/file-text-CZf8jTT5.js",
    "revision": null
  }, {
    "url": "assets/file-plus-2-DCaGCo6L.js",
    "revision": null
  }, {
    "url": "assets/droplets-Cp4N_b3-.js",
    "revision": null
  }, {
    "url": "assets/crypto-B2Yq7Mfg.js",
    "revision": null
  }, {
    "url": "assets/copy-Cuj_kdzX.js",
    "revision": null
  }, {
    "url": "assets/confetti-DMatPvOH.js",
    "revision": null
  }, {
    "url": "assets/clock-DE2Apvck.js",
    "revision": null
  }, {
    "url": "assets/circle-x-BNJq31lp.js",
    "revision": null
  }, {
    "url": "assets/circle-lGwpWLi9.js",
    "revision": null
  }, {
    "url": "assets/circle-check-Dlfs3WvD.js",
    "revision": null
  }, {
    "url": "assets/chevron-up-Sk7kxgO5.js",
    "revision": null
  }, {
    "url": "assets/chevron-right-BSk37X-4.js",
    "revision": null
  }, {
    "url": "assets/chevron-left-BOouMhKL.js",
    "revision": null
  }, {
    "url": "assets/caseRecordFormatting-CajiHscn.js",
    "revision": null
  }, {
    "url": "assets/camera-BCqBy_ey.js",
    "revision": null
  }, {
    "url": "assets/calendar-D0bxo3DC.js",
    "revision": null
  }, {
    "url": "assets/bookmark-plus-B0AF0jkq.js",
    "revision": null
  }, {
    "url": "assets/bell-C9A3-EDP.js",
    "revision": null
  }, {
    "url": "assets/award-b6nZAyAD.js",
    "revision": null
  }, {
    "url": "assets/arrow-right-CBP74ha2.js",
    "revision": null
  }, {
    "url": "assets/amritvaniData-D8n2wZN3.js",
    "revision": null
  }, {
    "url": "assets/adminOverrides-CD-92T4P.js",
    "revision": null
  }, {
    "url": "assets/VaultStudyHub-DjCKwRKG.js",
    "revision": null
  }, {
    "url": "assets/VaultRepertory-ByENZ7a8.js",
    "revision": null
  }, {
    "url": "assets/VaultQuiz-CcjSgYdE.js",
    "revision": null
  }, {
    "url": "assets/VaultProfile-C7rYDm9W.js",
    "revision": null
  }, {
    "url": "assets/VaultPothi-rXomC6n0.js",
    "revision": null
  }, {
    "url": "assets/VaultNotebook-D9TtT6Y1.js",
    "revision": null
  }, {
    "url": "assets/VaultGlossary-Doh5WXHH.js",
    "revision": null
  }, {
    "url": "assets/VaultFacialDiagnosis-C_7Mm6_B.js",
    "revision": null
  }, {
    "url": "assets/VaultFAQ-CCaty1aP.js",
    "revision": null
  }, {
    "url": "assets/VaultCaseForm-ClV1J3F5.js",
    "revision": null
  }, {
    "url": "assets/VaultBioCombinations-BMmsnylA.js",
    "revision": null
  }, {
    "url": "assets/VaultAppInfo-yBIuXl8_.js",
    "revision": null
  }, {
    "url": "assets/VaultAmritvani-EURD_k1z.js",
    "revision": null
  }, {
    "url": "assets/VaultAdmin-BT5Zl3Pv.js",
    "revision": null
  }, {
    "url": "assets/SmartDosageTimer-DOqlEg-x.js",
    "revision": null
  }, {
    "url": "assets/SaltImage-CyufPakQ.js",
    "revision": null
  }, {
    "url": "assets/FamilyProfileManager-BIi7E7Lh.js",
    "revision": null
  }, {
    "url": "assets/EmergencySafetyBanner-DSoKWAY6.js",
    "revision": null
  }, {
    "url": "assets/BiochemicAssistant-QhBJVFF9.js",
    "revision": null
  }, {
    "url": "assets/images/silicea.svg",
    "revision": null
  }, {
    "url": "assets/images/nat-sulph.svg",
    "revision": null
  }, {
    "url": "assets/images/nat-phos.svg",
    "revision": null
  }, {
    "url": "assets/images/nat-mur.svg",
    "revision": null
  }, {
    "url": "assets/images/mag-phos.svg",
    "revision": null
  }, {
    "url": "assets/images/kali-sulph.svg",
    "revision": null
  }, {
    "url": "assets/images/kali-phos.svg",
    "revision": null
  }, {
    "url": "assets/images/kali-mur.svg",
    "revision": null
  }, {
    "url": "assets/images/ferr-phos.svg",
    "revision": null
  }, {
    "url": "assets/images/calc-sulph.svg",
    "revision": null
  }, {
    "url": "assets/images/calc-phos.svg",
    "revision": null
  }, {
    "url": "assets/images/calc-fluor.svg",
    "revision": null
  }, {
    "url": "assets/aistudio/biochemic-lotus-mortar-3d.png_165faa9c.jpg",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "2965bafb164c7ba1b1c9458813cc17ec"
  }, {
    "url": "favicon.ico",
    "revision": "6c4ff644f62a1bcc76603f4a32886ad4"
  }, {
    "url": "manifest.json",
    "revision": "54921cabc04b16ca5eb3671a1b1b1ee5"
  }, {
    "url": "manifest.webmanifest",
    "revision": "54921cabc04b16ca5eb3671a1b1b1ee5"
  }, {
    "url": "pwa-192x192.png",
    "revision": "3026956ed7c9047df6c4c659744007dd"
  }, {
    "url": "pwa-512x512.png",
    "revision": "f2ecff2b4043e2fec97805b7bcf00d70"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "93c26be9403b723fcf1d5c512219f20a"
  }, {
    "url": "images/biochemic-lotus-mortar-3d.png",
    "revision": "7536ee1944c35c8af51a4c52910f0b6a"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/^\/api\//]
  }));
  workbox.registerRoute(/^\/api\/.*/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
