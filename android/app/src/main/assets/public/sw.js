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
    "revision": "b6c1071217a14b80cd9d76200b02d78d"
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
    "url": "assets/zap-BONy_jTV.js",
    "revision": null
  }, {
    "url": "assets/wind-DTfDSoCe.js",
    "revision": null
  }, {
    "url": "assets/utensils-DinUzxiM.js",
    "revision": null
  }, {
    "url": "assets/users-Hw3slLo3.js",
    "revision": null
  }, {
    "url": "assets/user-check-B8QRdzWf.js",
    "revision": null
  }, {
    "url": "assets/upload-CabqkzCO.js",
    "revision": null
  }, {
    "url": "assets/triangle-alert-RpwDNFqR.js",
    "revision": null
  }, {
    "url": "assets/trash-2-B3JMcrIF.js",
    "revision": null
  }, {
    "url": "assets/tenOriginAndChartsData-6UGoCCnN.js",
    "revision": null
  }, {
    "url": "assets/stethoscope-CLUOBZhZ.js",
    "revision": null
  }, {
    "url": "assets/speechTts-JDKDO7nv.js",
    "revision": null
  }, {
    "url": "assets/search-1f_hsdpf.js",
    "revision": null
  }, {
    "url": "assets/scale-DL0JFXeO.js",
    "revision": null
  }, {
    "url": "assets/save-CJgNgA_h.js",
    "revision": null
  }, {
    "url": "assets/saltsData-DPHw0Lgw.js",
    "revision": null
  }, {
    "url": "assets/rotate-ccw-Bsn8ECJF.js",
    "revision": null
  }, {
    "url": "assets/repertoryData-D4c3ua43.js",
    "revision": null
  }, {
    "url": "assets/refresh-cw-CNOyjATn.js",
    "revision": null
  }, {
    "url": "assets/purify.es-BaMlDKdU.js",
    "revision": null
  }, {
    "url": "assets/printer-B-PuEFXI.js",
    "revision": null
  }, {
    "url": "assets/plus-BvF7Ox6e.js",
    "revision": null
  }, {
    "url": "assets/play-yYzjDEh0.js",
    "revision": null
  }, {
    "url": "assets/mic-c1MVd7Tz.js",
    "revision": null
  }, {
    "url": "assets/message-square-heart-Cz-L0291.js",
    "revision": null
  }, {
    "url": "assets/lock-DFKhuyRc.js",
    "revision": null
  }, {
    "url": "assets/leaf-Boz6AE9o.js",
    "revision": null
  }, {
    "url": "assets/info-D4mHW6Oi.js",
    "revision": null
  }, {
    "url": "assets/index.es-BBc4ztos.js",
    "revision": null
  }, {
    "url": "assets/index-CuR8mwep.css",
    "revision": null
  }, {
    "url": "assets/index-Cm8ACAeJ.js",
    "revision": null
  }, {
    "url": "assets/html2canvas-KiqeaoZm.js",
    "revision": null
  }, {
    "url": "assets/holisticSaltsData-CILrvCAx.js",
    "revision": null
  }, {
    "url": "assets/holisticAtlasBatch3Data-BZptUIck.js",
    "revision": null
  }, {
    "url": "assets/heart-handshake-DQMh7MPP.js",
    "revision": null
  }, {
    "url": "assets/hand-BJhIRlSz.js",
    "revision": null
  }, {
    "url": "assets/funnel-BnSlxzDI.js",
    "revision": null
  }, {
    "url": "assets/flame-uyDIyG06.js",
    "revision": null
  }, {
    "url": "assets/file-text-CSLCrVJj.js",
    "revision": null
  }, {
    "url": "assets/file-plus-2-Cof5kB6B.js",
    "revision": null
  }, {
    "url": "assets/droplets-B4sNtj67.js",
    "revision": null
  }, {
    "url": "assets/crypto-B2Yq7Mfg.js",
    "revision": null
  }, {
    "url": "assets/clock-BTj1wCHd.js",
    "revision": null
  }, {
    "url": "assets/circle-x-DhZlqrn2.js",
    "revision": null
  }, {
    "url": "assets/circle-check-BLZE7LO8.js",
    "revision": null
  }, {
    "url": "assets/chevron-up-Dt0EhEiJ.js",
    "revision": null
  }, {
    "url": "assets/chevron-right-Cl-OU6Rx.js",
    "revision": null
  }, {
    "url": "assets/chevron-left-B6UUxA_K.js",
    "revision": null
  }, {
    "url": "assets/caseRecordFormatting-CajiHscn.js",
    "revision": null
  }, {
    "url": "assets/calendar-BnWf8saY.js",
    "revision": null
  }, {
    "url": "assets/bookmark-plus-CoN2tSXn.js",
    "revision": null
  }, {
    "url": "assets/bell-DXu8LIA8.js",
    "revision": null
  }, {
    "url": "assets/award-DaUi-DqX.js",
    "revision": null
  }, {
    "url": "assets/arrow-right-W8IxQFPE.js",
    "revision": null
  }, {
    "url": "assets/adminOverrides-CD-92T4P.js",
    "revision": null
  }, {
    "url": "assets/VaultStudyHub-BS3vuKGR.js",
    "revision": null
  }, {
    "url": "assets/VaultRepertory-CMrhkzHp.js",
    "revision": null
  }, {
    "url": "assets/VaultQuiz-wEgJTytb.js",
    "revision": null
  }, {
    "url": "assets/VaultProfile-CeWi90nq.js",
    "revision": null
  }, {
    "url": "assets/VaultPothi-DfOgN4kp.js",
    "revision": null
  }, {
    "url": "assets/VaultNotebook-Bkr7CznP.js",
    "revision": null
  }, {
    "url": "assets/VaultGlossary-D8lRRzft.js",
    "revision": null
  }, {
    "url": "assets/VaultFacialDiagnosis-DaJK5pzq.js",
    "revision": null
  }, {
    "url": "assets/VaultFAQ-BlK4M9Ey.js",
    "revision": null
  }, {
    "url": "assets/VaultCaseForm-Ds3t3GC1.js",
    "revision": null
  }, {
    "url": "assets/VaultBioCombinations-B681ptcu.js",
    "revision": null
  }, {
    "url": "assets/VaultAmritvani-Cwiom2z8.js",
    "revision": null
  }, {
    "url": "assets/VaultAdmin-twLYXqW6.js",
    "revision": null
  }, {
    "url": "assets/SmartDosageTimer-8_YVKOP4.js",
    "revision": null
  }, {
    "url": "assets/SaltImage-D2jyftmn.js",
    "revision": null
  }, {
    "url": "assets/FamilyProfileManager-JzqHrsm8.js",
    "revision": null
  }, {
    "url": "assets/EmergencySafetyBanner-LOgBa4Gw.js",
    "revision": null
  }, {
    "url": "assets/BiochemicAssistant-CBS3KTtQ.js",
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
