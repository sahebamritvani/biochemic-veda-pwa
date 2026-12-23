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
    "revision": "f54ce6be44798363a4c7ae1c1986585d"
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
    "url": "assets/zap-CRM9VFVO.js",
    "revision": null
  }, {
    "url": "assets/wind-BBka_bWS.js",
    "revision": null
  }, {
    "url": "assets/utensils-DgB4tFPu.js",
    "revision": null
  }, {
    "url": "assets/users-rrAdT6W-.js",
    "revision": null
  }, {
    "url": "assets/user-check-B6A7iC4Z.js",
    "revision": null
  }, {
    "url": "assets/upload-DCM4ApuZ.js",
    "revision": null
  }, {
    "url": "assets/triangle-alert-uHffG14l.js",
    "revision": null
  }, {
    "url": "assets/trash-2-BIFYykcf.js",
    "revision": null
  }, {
    "url": "assets/tenOriginAndChartsData-6UGoCCnN.js",
    "revision": null
  }, {
    "url": "assets/stethoscope-wsNj5HtF.js",
    "revision": null
  }, {
    "url": "assets/speechTts-JDKDO7nv.js",
    "revision": null
  }, {
    "url": "assets/share-2-CSXkvYDO.js",
    "revision": null
  }, {
    "url": "assets/search-4WGXj8G0.js",
    "revision": null
  }, {
    "url": "assets/scan-face-DMNTPc7G.js",
    "revision": null
  }, {
    "url": "assets/scale-dR24mnwg.js",
    "revision": null
  }, {
    "url": "assets/save-CmEBWGFW.js",
    "revision": null
  }, {
    "url": "assets/saltsData-DPHw0Lgw.js",
    "revision": null
  }, {
    "url": "assets/rotate-ccw-DTRqA21z.js",
    "revision": null
  }, {
    "url": "assets/repertoryData-D4c3ua43.js",
    "revision": null
  }, {
    "url": "assets/refresh-cw-MMkKnE6E.js",
    "revision": null
  }, {
    "url": "assets/purify.es-BaMlDKdU.js",
    "revision": null
  }, {
    "url": "assets/printer-X1xYCDLU.js",
    "revision": null
  }, {
    "url": "assets/plus-B-l_kNZU.js",
    "revision": null
  }, {
    "url": "assets/play-DTkZhD5f.js",
    "revision": null
  }, {
    "url": "assets/mic-BJib1Z4M.js",
    "revision": null
  }, {
    "url": "assets/message-square-heart-CfPiQhXZ.js",
    "revision": null
  }, {
    "url": "assets/lock-BN6uDyJy.js",
    "revision": null
  }, {
    "url": "assets/leaf-DQLXUajB.js",
    "revision": null
  }, {
    "url": "assets/info-CAdfEOOI.js",
    "revision": null
  }, {
    "url": "assets/index.es-G4Nl2vMh.js",
    "revision": null
  }, {
    "url": "assets/index-gmtxrsY1.js",
    "revision": null
  }, {
    "url": "assets/index-B1ctlg07.css",
    "revision": null
  }, {
    "url": "assets/html2canvas-CoJezA47.js",
    "revision": null
  }, {
    "url": "assets/holisticSaltsData-CILrvCAx.js",
    "revision": null
  }, {
    "url": "assets/holisticAtlasBatch3Data-BZptUIck.js",
    "revision": null
  }, {
    "url": "assets/heart-handshake-CFjMKpFn.js",
    "revision": null
  }, {
    "url": "assets/hand-HZTlR_Yo.js",
    "revision": null
  }, {
    "url": "assets/funnel-DSWZKWEw.js",
    "revision": null
  }, {
    "url": "assets/file-text-DtWCu0_j.js",
    "revision": null
  }, {
    "url": "assets/file-plus-2-BCtEcMPV.js",
    "revision": null
  }, {
    "url": "assets/droplets-BLDkzsgC.js",
    "revision": null
  }, {
    "url": "assets/crypto-B2Yq7Mfg.js",
    "revision": null
  }, {
    "url": "assets/confetti-DMatPvOH.js",
    "revision": null
  }, {
    "url": "assets/clock-KyNXjqDY.js",
    "revision": null
  }, {
    "url": "assets/circle-x-CZdKKqL3.js",
    "revision": null
  }, {
    "url": "assets/circle-check-MYt0IZVU.js",
    "revision": null
  }, {
    "url": "assets/circle-DrIidz7N.js",
    "revision": null
  }, {
    "url": "assets/chevron-up-CzA7c09B.js",
    "revision": null
  }, {
    "url": "assets/chevron-right-77qftRxr.js",
    "revision": null
  }, {
    "url": "assets/chevron-left-BRd3noZr.js",
    "revision": null
  }, {
    "url": "assets/caseRecordFormatting-CajiHscn.js",
    "revision": null
  }, {
    "url": "assets/camera-Ci4Lv6R4.js",
    "revision": null
  }, {
    "url": "assets/calendar-Db27tKOf.js",
    "revision": null
  }, {
    "url": "assets/bookmark-plus-BL3YtguB.js",
    "revision": null
  }, {
    "url": "assets/bell-CYCXkvaz.js",
    "revision": null
  }, {
    "url": "assets/award-BXlgGwoQ.js",
    "revision": null
  }, {
    "url": "assets/arrow-right-C0VeXvEH.js",
    "revision": null
  }, {
    "url": "assets/adminOverrides-CD-92T4P.js",
    "revision": null
  }, {
    "url": "assets/VaultStudyHub-CTXOzfbp.js",
    "revision": null
  }, {
    "url": "assets/VaultRepertory-_YBPvMDj.js",
    "revision": null
  }, {
    "url": "assets/VaultQuiz-WT4LBwDW.js",
    "revision": null
  }, {
    "url": "assets/VaultProfile-tQeHKfIV.js",
    "revision": null
  }, {
    "url": "assets/VaultPothi-Ch_EODaS.js",
    "revision": null
  }, {
    "url": "assets/VaultNotebook-DxVjbujH.js",
    "revision": null
  }, {
    "url": "assets/VaultGlossary-DyYLgafV.js",
    "revision": null
  }, {
    "url": "assets/VaultFacialDiagnosis-B_V_93fH.js",
    "revision": null
  }, {
    "url": "assets/VaultFAQ-GDhl5eLr.js",
    "revision": null
  }, {
    "url": "assets/VaultCaseForm-BygkiN2T.js",
    "revision": null
  }, {
    "url": "assets/VaultBioCombinations-BnWLO2Dk.js",
    "revision": null
  }, {
    "url": "assets/VaultAmritvani-CpGetL7g.js",
    "revision": null
  }, {
    "url": "assets/VaultAdmin-DD8tGHYd.js",
    "revision": null
  }, {
    "url": "assets/SmartDosageTimer-BqH3arR3.js",
    "revision": null
  }, {
    "url": "assets/SaltImage-DCa6TLjt.js",
    "revision": null
  }, {
    "url": "assets/FamilyProfileManager-B3POx0kq.js",
    "revision": null
  }, {
    "url": "assets/EmergencySafetyBanner-lmLK_hCG.js",
    "revision": null
  }, {
    "url": "assets/BiochemicAssistant-Cz5D9iEP.js",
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
