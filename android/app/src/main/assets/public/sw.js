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
    "revision": "b6e93a0ccd224a7740653c872c34fdbe"
  }, {
    "url": "pwa-512x512.png",
    "revision": "14cf1471e95f4190a24644e403847320"
  }, {
    "url": "pwa-192x192.png",
    "revision": "bec3082bbc59b0a93b608e0bbb06182a"
  }, {
    "url": "index.html",
    "revision": "e5f3c11b93a75e1b4a3a2ddce7b7e5cb"
  }, {
    "url": "favicon.ico",
    "revision": "bc519aa751ad620feba512c23445ccb5"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "efbcaac84c35d727a0d92ee831b209e6"
  }, {
    "url": "images/biochemic-lotus-mortar-3d.png",
    "revision": "7536ee1944c35c8af51a4c52910f0b6a"
  }, {
    "url": "icons/icon-512x512.png",
    "revision": "14cf1471e95f4190a24644e403847320"
  }, {
    "url": "icons/icon-512.png",
    "revision": "14cf1471e95f4190a24644e403847320"
  }, {
    "url": "icons/icon-192x192.png",
    "revision": "bec3082bbc59b0a93b608e0bbb06182a"
  }, {
    "url": "icons/icon-192.png",
    "revision": "bec3082bbc59b0a93b608e0bbb06182a"
  }, {
    "url": "assets/zap-BccG1ZPn.js",
    "revision": null
  }, {
    "url": "assets/wind-CGiyy2pR.js",
    "revision": null
  }, {
    "url": "assets/utensils-B20U9rcQ.js",
    "revision": null
  }, {
    "url": "assets/user-check-qFRtF9TU.js",
    "revision": null
  }, {
    "url": "assets/triangle-alert-DtdGFcxo.js",
    "revision": null
  }, {
    "url": "assets/trash-2-BF8cVusq.js",
    "revision": null
  }, {
    "url": "assets/tongueSignsData-D0I1u_Tk.js",
    "revision": null
  }, {
    "url": "assets/tenOriginAndChartsData-6UGoCCnN.js",
    "revision": null
  }, {
    "url": "assets/stethoscope-C_JzYTh7.js",
    "revision": null
  }, {
    "url": "assets/speechTts-JDKDO7nv.js",
    "revision": null
  }, {
    "url": "assets/search-DtRbWjbo.js",
    "revision": null
  }, {
    "url": "assets/save-Cd7UtBzP.js",
    "revision": null
  }, {
    "url": "assets/saltsData-DPHw0Lgw.js",
    "revision": null
  }, {
    "url": "assets/rotate-ccw-BY85aYe6.js",
    "revision": null
  }, {
    "url": "assets/repertoryData-D4c3ua43.js",
    "revision": null
  }, {
    "url": "assets/refresh-cw-BNEjTwXd.js",
    "revision": null
  }, {
    "url": "assets/printer-L6Bu-NA7.js",
    "revision": null
  }, {
    "url": "assets/plus-CKwiLGqo.js",
    "revision": null
  }, {
    "url": "assets/play-CVwqcmSB.js",
    "revision": null
  }, {
    "url": "assets/mic-B67cGCkv.js",
    "revision": null
  }, {
    "url": "assets/lock-CTeJI0vC.js",
    "revision": null
  }, {
    "url": "assets/info-B0pilPJ-.js",
    "revision": null
  }, {
    "url": "assets/index-DwjgVCvp.js",
    "revision": null
  }, {
    "url": "assets/index-BClubbei.css",
    "revision": null
  }, {
    "url": "assets/holisticSaltsData-CILrvCAx.js",
    "revision": null
  }, {
    "url": "assets/holisticAtlasBatch3Data-BZptUIck.js",
    "revision": null
  }, {
    "url": "assets/heart-handshake-Bhw8XpV3.js",
    "revision": null
  }, {
    "url": "assets/funnel-DBsl7XQt.js",
    "revision": null
  }, {
    "url": "assets/file-text-CUaaPNLk.js",
    "revision": null
  }, {
    "url": "assets/crypto-B2Yq7Mfg.js",
    "revision": null
  }, {
    "url": "assets/clock-BzGjFvjG.js",
    "revision": null
  }, {
    "url": "assets/circle-x-CsStL7CZ.js",
    "revision": null
  }, {
    "url": "assets/circle-check-DnFWF7AV.js",
    "revision": null
  }, {
    "url": "assets/chevron-up-DATG86S2.js",
    "revision": null
  }, {
    "url": "assets/chevron-right-CUU2z2Hh.js",
    "revision": null
  }, {
    "url": "assets/chevron-left-CEqF1WLc.js",
    "revision": null
  }, {
    "url": "assets/caseRecordFormatting-CajiHscn.js",
    "revision": null
  }, {
    "url": "assets/calendar-oaccmrWb.js",
    "revision": null
  }, {
    "url": "assets/bookmark-plus-D4aCiEHv.js",
    "revision": null
  }, {
    "url": "assets/bioCombinationsData-BgnIrm2H.js",
    "revision": null
  }, {
    "url": "assets/bell-DPsL7Ff3.js",
    "revision": null
  }, {
    "url": "assets/award-DGFs39WJ.js",
    "revision": null
  }, {
    "url": "assets/arrow-right-bGc7UXuU.js",
    "revision": null
  }, {
    "url": "assets/adminOverrides-C0_j6s_U.js",
    "revision": null
  }, {
    "url": "assets/VaultRepertory-CVhBoJYU.js",
    "revision": null
  }, {
    "url": "assets/VaultQuiz-CUjXAiDs.js",
    "revision": null
  }, {
    "url": "assets/VaultProfile-B-wA8y5Q.js",
    "revision": null
  }, {
    "url": "assets/VaultPothi-B6LKyOIB.js",
    "revision": null
  }, {
    "url": "assets/VaultNotebook-CkMD0t7z.js",
    "revision": null
  }, {
    "url": "assets/VaultGlossary-D0lcY4Aw.js",
    "revision": null
  }, {
    "url": "assets/VaultFacialDiagnosis-BlM18JUG.js",
    "revision": null
  }, {
    "url": "assets/VaultFAQ-C6iUQeGx.js",
    "revision": null
  }, {
    "url": "assets/VaultCaseForm-CrdKIPvE.js",
    "revision": null
  }, {
    "url": "assets/VaultBioCombinations-C-MmplVK.js",
    "revision": null
  }, {
    "url": "assets/VaultAmritvani-CCNn-bU5.js",
    "revision": null
  }, {
    "url": "assets/VaultAdmin-zceWhFnL.js",
    "revision": null
  }, {
    "url": "assets/SmartDosageTimer-DpQkuQo8.js",
    "revision": null
  }, {
    "url": "assets/SaltImage-DWkb2se9.js",
    "revision": null
  }, {
    "url": "assets/FamilyProfileManager-BzfO19xj.js",
    "revision": null
  }, {
    "url": "assets/EmergencySafetyBanner-rNXI7Y8Z.js",
    "revision": null
  }, {
    "url": "assets/BiochemicAssistant-D5qv3-9n.js",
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
    "revision": "efbcaac84c35d727a0d92ee831b209e6"
  }, {
    "url": "favicon.ico",
    "revision": "bc519aa751ad620feba512c23445ccb5"
  }, {
    "url": "manifest.json",
    "revision": "54921cabc04b16ca5eb3671a1b1b1ee5"
  }, {
    "url": "manifest.webmanifest",
    "revision": "54921cabc04b16ca5eb3671a1b1b1ee5"
  }, {
    "url": "pwa-192x192.png",
    "revision": "bec3082bbc59b0a93b608e0bbb06182a"
  }, {
    "url": "pwa-512x512.png",
    "revision": "14cf1471e95f4190a24644e403847320"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "b6e93a0ccd224a7740653c872c34fdbe"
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
