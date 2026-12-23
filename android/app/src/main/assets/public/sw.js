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
    "revision": "c72121b0bc57c973019debb9cff75509"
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
    "url": "assets/zap-CDqWbnTy.js",
    "revision": null
  }, {
    "url": "assets/wind-C84vWp8-.js",
    "revision": null
  }, {
    "url": "assets/utensils-CddQNKNQ.js",
    "revision": null
  }, {
    "url": "assets/users-D7vBK8lW.js",
    "revision": null
  }, {
    "url": "assets/user-check-p6-fMx3C.js",
    "revision": null
  }, {
    "url": "assets/upload-CZxkvtNw.js",
    "revision": null
  }, {
    "url": "assets/triangle-alert-Eu7OdDYC.js",
    "revision": null
  }, {
    "url": "assets/trash-2-2CI5Csvu.js",
    "revision": null
  }, {
    "url": "assets/tenOriginAndChartsData-6UGoCCnN.js",
    "revision": null
  }, {
    "url": "assets/stethoscope-C8W_DcWP.js",
    "revision": null
  }, {
    "url": "assets/speechTts-JDKDO7nv.js",
    "revision": null
  }, {
    "url": "assets/search-CJTa0M7L.js",
    "revision": null
  }, {
    "url": "assets/scan-face-moOQ1ilY.js",
    "revision": null
  }, {
    "url": "assets/scale-B70ZcnL1.js",
    "revision": null
  }, {
    "url": "assets/save-DioUdheq.js",
    "revision": null
  }, {
    "url": "assets/saltsData-DPHw0Lgw.js",
    "revision": null
  }, {
    "url": "assets/rotate-ccw-CYtxDrEk.js",
    "revision": null
  }, {
    "url": "assets/repertoryData-D4c3ua43.js",
    "revision": null
  }, {
    "url": "assets/refresh-cw-baLs59Da.js",
    "revision": null
  }, {
    "url": "assets/purify.es-BaMlDKdU.js",
    "revision": null
  }, {
    "url": "assets/printer-BGxgM5Xn.js",
    "revision": null
  }, {
    "url": "assets/plus-D5RliyZE.js",
    "revision": null
  }, {
    "url": "assets/play-DqOjAtXr.js",
    "revision": null
  }, {
    "url": "assets/mic-BjLXWhOI.js",
    "revision": null
  }, {
    "url": "assets/message-square-heart-CN_VseFP.js",
    "revision": null
  }, {
    "url": "assets/lock-D7GfVYUe.js",
    "revision": null
  }, {
    "url": "assets/leaf-NAXues_T.js",
    "revision": null
  }, {
    "url": "assets/info-BD1tI2MW.js",
    "revision": null
  }, {
    "url": "assets/index.es-CTuHz_wm.js",
    "revision": null
  }, {
    "url": "assets/index-QFfFuzro.js",
    "revision": null
  }, {
    "url": "assets/index-CKR9otbE.css",
    "revision": null
  }, {
    "url": "assets/html2canvas-ByRMKi0m.js",
    "revision": null
  }, {
    "url": "assets/holisticSaltsData-CILrvCAx.js",
    "revision": null
  }, {
    "url": "assets/holisticAtlasBatch3Data-BZptUIck.js",
    "revision": null
  }, {
    "url": "assets/heart-handshake-BezxzADa.js",
    "revision": null
  }, {
    "url": "assets/hand-DtPmTxT1.js",
    "revision": null
  }, {
    "url": "assets/funnel-92LsqAlc.js",
    "revision": null
  }, {
    "url": "assets/file-text-DkFONGuA.js",
    "revision": null
  }, {
    "url": "assets/file-plus-2-CZkh5PPS.js",
    "revision": null
  }, {
    "url": "assets/droplets-DmSdFe56.js",
    "revision": null
  }, {
    "url": "assets/crypto-B2Yq7Mfg.js",
    "revision": null
  }, {
    "url": "assets/clock-CChxsh_E.js",
    "revision": null
  }, {
    "url": "assets/circle-x-DcAMIAri.js",
    "revision": null
  }, {
    "url": "assets/circle-check-CfjRMXnC.js",
    "revision": null
  }, {
    "url": "assets/chevron-up-CF15qXOp.js",
    "revision": null
  }, {
    "url": "assets/chevron-right-CMO6Ja42.js",
    "revision": null
  }, {
    "url": "assets/chevron-left-DnE4toIQ.js",
    "revision": null
  }, {
    "url": "assets/caseRecordFormatting-CajiHscn.js",
    "revision": null
  }, {
    "url": "assets/camera-DacVREEG.js",
    "revision": null
  }, {
    "url": "assets/calendar-Bh9Yt_PS.js",
    "revision": null
  }, {
    "url": "assets/bookmark-plus-DafPOBiL.js",
    "revision": null
  }, {
    "url": "assets/bell-Ch01vBw1.js",
    "revision": null
  }, {
    "url": "assets/award-BRnZO_Nv.js",
    "revision": null
  }, {
    "url": "assets/arrow-right-BTsPFEEM.js",
    "revision": null
  }, {
    "url": "assets/adminOverrides-CD-92T4P.js",
    "revision": null
  }, {
    "url": "assets/VaultStudyHub-s6R-qcs2.js",
    "revision": null
  }, {
    "url": "assets/VaultRepertory-Cz32ZYno.js",
    "revision": null
  }, {
    "url": "assets/VaultQuiz-CmLUyC5O.js",
    "revision": null
  }, {
    "url": "assets/VaultProfile-CEdsX17S.js",
    "revision": null
  }, {
    "url": "assets/VaultPothi-BYgzfWKu.js",
    "revision": null
  }, {
    "url": "assets/VaultNotebook-1RkqwiKM.js",
    "revision": null
  }, {
    "url": "assets/VaultGlossary-BUeTMz2y.js",
    "revision": null
  }, {
    "url": "assets/VaultFacialDiagnosis-dn5HZ3ZE.js",
    "revision": null
  }, {
    "url": "assets/VaultFAQ-BqxTK8Da.js",
    "revision": null
  }, {
    "url": "assets/VaultCaseForm-CCF4-GGF.js",
    "revision": null
  }, {
    "url": "assets/VaultBioCombinations-COr_tx3G.js",
    "revision": null
  }, {
    "url": "assets/VaultAmritvani-DIODevn9.js",
    "revision": null
  }, {
    "url": "assets/VaultAdmin-Co_ng5b1.js",
    "revision": null
  }, {
    "url": "assets/SmartDosageTimer-Bl1tsz4U.js",
    "revision": null
  }, {
    "url": "assets/SaltImage-0r8SdSCc.js",
    "revision": null
  }, {
    "url": "assets/FamilyProfileManager-GxcjkxSu.js",
    "revision": null
  }, {
    "url": "assets/EmergencySafetyBanner-CKnKTEje.js",
    "revision": null
  }, {
    "url": "assets/BiochemicAssistant-BTXZhZBz.js",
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
