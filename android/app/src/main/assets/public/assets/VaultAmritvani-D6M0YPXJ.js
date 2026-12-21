import { t as Bell } from "./bell-DrIER6ok.js";
import { t as Calendar } from "./calendar-C6iYn0Zk.js";
import { t as Play } from "./play-Ckejz_sQ.js";
import { t as Plus } from "./plus-VrwnfleO.js";
import { C as require_react_dom, S as createLucideIcon, T as __toESM, a as Volume2, b as BookOpen, c as Sparkles, h as Download, i as VolumeX, n as X, t as require_jsx_runtime, w as require_react } from "./index-D1FZvBxr.js";
import { n as speakText, r as stopTts } from "./speechTts-xUKdI7WG.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Palette = createLucideIcon("palette", [
	["path", {
		d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
		key: "e79jfc"
	}],
	["circle", {
		cx: "13.5",
		cy: "6.5",
		r: ".5",
		fill: "currentColor",
		key: "1okk4w"
	}],
	["circle", {
		cx: "17.5",
		cy: "10.5",
		r: ".5",
		fill: "currentColor",
		key: "f64h9f"
	}],
	["circle", {
		cx: "6.5",
		cy: "12.5",
		r: ".5",
		fill: "currentColor",
		key: "qy21gx"
	}],
	["circle", {
		cx: "8.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "fotxhn"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Share2 = createLucideIcon("share-2", [
	["circle", {
		cx: "18",
		cy: "5",
		r: "3",
		key: "gq8acd"
	}],
	["circle", {
		cx: "6",
		cy: "12",
		r: "3",
		key: "w7nqdw"
	}],
	["circle", {
		cx: "18",
		cy: "19",
		r: "3",
		key: "1xt0gg"
	}],
	["line", {
		x1: "8.59",
		x2: "15.42",
		y1: "13.51",
		y2: "17.49",
		key: "47mynk"
	}],
	["line", {
		x1: "15.41",
		x2: "8.59",
		y1: "6.51",
		y2: "10.49",
		key: "1n3mei"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Square = createLucideIcon("square", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}]]);
//#endregion
//#region src/components/SacredEmblems.tsx
var import_react_dom = require_react_dom();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Crisp transparent Rose vector emblem (replaces generic leaf emoji in Satyanaam headers).
*/
var RoseEmblem = ({ className = "w-5 h-5", title }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 64 64",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	className: `inline-block align-middle ${className}`,
	role: title ? "img" : void 0,
	"aria-label": title,
	"aria-hidden": title ? void 0 : true,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M27 38C18 35 11 38 7 45C15 47 22 44 27 38Z",
			fill: "url(#bvRoseLeafL)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M37 38C46 35 53 38 57 45C49 47 42 44 37 38Z",
			fill: "url(#bvRoseLeafR)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M27 38C21 40 15 42 10 44",
			stroke: "#065f46",
			strokeWidth: "1.2",
			strokeLinecap: "round",
			opacity: "0.65"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M37 38C43 40 49 42 54 44",
			stroke: "#065f46",
			strokeWidth: "1.2",
			strokeLinecap: "round",
			opacity: "0.65"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 41V57",
			stroke: "#047857",
			strokeWidth: "2.8",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M24 38C28 43 32 45 32 45C32 45 36 43 40 38C36 39 28 39 24 38Z",
			fill: "#059669"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 10C22 10 15 17 16 26C17 35 24 41 32 41C40 41 47 35 48 26C49 17 42 10 32 10Z",
			fill: "url(#bvRoseOuter)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M17 20C14 25 16 33 22 37C20 31 22 23 28 19C23 17 19 18 17 20Z",
			fill: "#be123c",
			opacity: "0.72"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M47 20C50 25 48 33 42 37C44 31 42 23 36 19C41 17 45 18 47 20Z",
			fill: "#9f1239",
			opacity: "0.68"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 13C24 14 20 20 21 28C22 34 27 38 32 38C37 38 42 34 43 28C44 20 40 14 32 13Z",
			fill: "url(#bvRoseMid)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M25 22C25 17.5 29 14.5 34 15.5C38.5 16.5 40.5 21 38.5 25.5C36.8 29.5 32.5 31.5 28.5 30C25 28.8 23.5 25.2 25 22Z",
			fill: "#fb7185",
			opacity: "0.88"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M28.5 22.5C29 19.5 32 18 34.5 19C36.8 20 37.2 23 35.5 25.2C33.8 27.2 30.8 27.4 29 25.8",
			stroke: "#ffe4e6",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M26 28.5C29.5 32 35.5 32 38.5 28",
			stroke: "#881337",
			strokeWidth: "1.4",
			strokeLinecap: "round",
			opacity: "0.55"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "32.2",
			cy: "22.8",
			r: "1.8",
			fill: "#fef3c7",
			opacity: "0.9"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "bvRoseLeafL",
				x1: "7",
				y1: "36",
				x2: "27",
				y2: "45",
				gradientUnits: "userSpaceOnUse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#10b981" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "1",
					stopColor: "#047857"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "bvRoseLeafR",
				x1: "57",
				y1: "36",
				x2: "37",
				y2: "45",
				gradientUnits: "userSpaceOnUse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#10b981" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "1",
					stopColor: "#047857"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
				id: "bvRoseOuter",
				cx: "0",
				cy: "0",
				r: "1",
				gradientUnits: "userSpaceOnUse",
				gradientTransform: "translate(32 22) rotate(90) scale(21)",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#f43f5e" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0.65",
						stopColor: "#be123c"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#881337"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
				id: "bvRoseMid",
				cx: "0",
				cy: "0",
				r: "1",
				gradientUnits: "userSpaceOnUse",
				gradientTransform: "translate(32 23) rotate(90) scale(16)",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#fda4af" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0.55",
						stopColor: "#e11d48"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#9f1239"
					})
				]
			})
		] })
	]
});
/**
* Crisp transparent Lotus-Bandagi vector emblem (replaces generic folded-hands emoji in Saheb Bandagi footers).
*/
var LotusBandagiEmblem = ({ className = "w-6 h-6", title }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 64 64",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	className: `inline-block align-middle ${className}`,
	role: title ? "img" : void 0,
	"aria-label": title,
	"aria-hidden": title ? void 0 : true,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 46C20 51 44 51 52 46C45 53 19 53 12 46Z",
			fill: "url(#bvLotusBase)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 45C22 45 12 41 7 32C16 32 25 36 32 45Z",
			fill: "url(#bvLotusOuter)",
			stroke: "#b45309",
			strokeWidth: "0.9"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 45C42 45 52 41 57 32C48 32 39 36 32 45Z",
			fill: "url(#bvLotusOuter)",
			stroke: "#b45309",
			strokeWidth: "0.9"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 44C21 40 16 31 15 21C23 25 29 33 32 44Z",
			fill: "url(#bvLotusMid)",
			stroke: "#b45309",
			strokeWidth: "0.9"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 44C43 40 48 31 49 21C41 25 35 33 32 44Z",
			fill: "url(#bvLotusMid)",
			stroke: "#b45309",
			strokeWidth: "0.9"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 43C23 36 22 22 32 10C42 22 41 36 32 43Z",
			fill: "url(#bvLotusCenter)",
			stroke: "#b45309",
			strokeWidth: "1"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M31.6 19.5C30.4 22.8 28.4 27.6 26.8 31.8C26.1 33.6 26.4 35.6 27.7 36.8L31.4 39.6V19.5H31.6Z",
			fill: "#fef3c7",
			stroke: "#92400e",
			strokeWidth: "1.25",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32.4 19.5C33.6 22.8 35.6 27.6 37.2 31.8C37.9 33.6 37.6 35.6 36.3 36.8L32.6 39.6V19.5H32.4Z",
			fill: "#fde68a",
			stroke: "#92400e",
			strokeWidth: "1.25",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "32",
			cy: "15.2",
			r: "1.8",
			fill: "#fef08a",
			stroke: "#b45309",
			strokeWidth: "0.7"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M27.4 38.8C29.4 40.4 34.6 40.4 36.6 38.8",
			stroke: "#92400e",
			strokeWidth: "1.35",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "bvLotusBase",
				x1: "12",
				y1: "46",
				x2: "52",
				y2: "51",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#047857" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0.5",
						stopColor: "#10b981"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#047857"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "bvLotusOuter",
				x1: "7",
				y1: "32",
				x2: "57",
				y2: "45",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#f59e0b" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0.5",
						stopColor: "#fde68a"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#d97706"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "bvLotusMid",
				x1: "32",
				y1: "21",
				x2: "32",
				y2: "44",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#fffbeb" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0.55",
						stopColor: "#fcd34d"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#d97706"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "bvLotusCenter",
				x1: "32",
				y1: "10",
				x2: "32",
				y2: "43",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#fffbeb" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0.6",
						stopColor: "#fbbf24"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#b45309"
					})
				]
			})
		] })
	]
});
/**
* Draws a crisp vector Rose emblem onto a Canvas 2D context (transparent background, offline-safe).
*/
function drawRoseEmblemOnCanvas(ctx, cx, cy, size) {
	const s = size / 64;
	ctx.save();
	ctx.translate(cx - 32 * s, cy - 32 * s);
	ctx.scale(s, s);
	const leafL = ctx.createLinearGradient(7, 36, 27, 45);
	leafL.addColorStop(0, "#10b981");
	leafL.addColorStop(1, "#047857");
	ctx.fillStyle = leafL;
	ctx.beginPath();
	ctx.moveTo(27, 38);
	ctx.bezierCurveTo(18, 35, 11, 38, 7, 45);
	ctx.bezierCurveTo(15, 47, 22, 44, 27, 38);
	ctx.fill();
	const leafR = ctx.createLinearGradient(57, 36, 37, 45);
	leafR.addColorStop(0, "#10b981");
	leafR.addColorStop(1, "#047857");
	ctx.fillStyle = leafR;
	ctx.beginPath();
	ctx.moveTo(37, 38);
	ctx.bezierCurveTo(46, 35, 53, 38, 57, 45);
	ctx.bezierCurveTo(49, 47, 42, 44, 37, 38);
	ctx.fill();
	ctx.strokeStyle = "rgba(6, 95, 70, 0.65)";
	ctx.lineWidth = 1.2;
	ctx.lineCap = "round";
	ctx.beginPath();
	ctx.moveTo(27, 38);
	ctx.quadraticCurveTo(18, 41, 10, 44);
	ctx.moveTo(37, 38);
	ctx.quadraticCurveTo(46, 41, 54, 44);
	ctx.stroke();
	ctx.strokeStyle = "#047857";
	ctx.lineWidth = 2.8;
	ctx.beginPath();
	ctx.moveTo(32, 41);
	ctx.lineTo(32, 57);
	ctx.stroke();
	ctx.fillStyle = "#059669";
	ctx.beginPath();
	ctx.moveTo(24, 38);
	ctx.quadraticCurveTo(28, 43, 32, 45);
	ctx.quadraticCurveTo(36, 43, 40, 38);
	ctx.quadraticCurveTo(32, 39.5, 24, 38);
	ctx.fill();
	const outer = ctx.createRadialGradient(32, 22, 2, 32, 24, 21);
	outer.addColorStop(0, "#f43f5e");
	outer.addColorStop(.65, "#be123c");
	outer.addColorStop(1, "#881337");
	ctx.fillStyle = outer;
	ctx.beginPath();
	ctx.moveTo(32, 10);
	ctx.bezierCurveTo(22, 10, 15, 17, 16, 26);
	ctx.bezierCurveTo(17, 35, 24, 41, 32, 41);
	ctx.bezierCurveTo(40, 41, 47, 35, 48, 26);
	ctx.bezierCurveTo(49, 17, 42, 10, 32, 10);
	ctx.fill();
	ctx.fillStyle = "rgba(190, 18, 60, 0.72)";
	ctx.beginPath();
	ctx.moveTo(17, 20);
	ctx.bezierCurveTo(14, 25, 16, 33, 22, 37);
	ctx.bezierCurveTo(20, 31, 22, 23, 28, 19);
	ctx.bezierCurveTo(23, 17, 19, 18, 17, 20);
	ctx.fill();
	ctx.fillStyle = "rgba(159, 18, 57, 0.68)";
	ctx.beginPath();
	ctx.moveTo(47, 20);
	ctx.bezierCurveTo(50, 25, 48, 33, 42, 37);
	ctx.bezierCurveTo(44, 31, 42, 23, 36, 19);
	ctx.bezierCurveTo(41, 17, 45, 18, 47, 20);
	ctx.fill();
	const mid = ctx.createRadialGradient(32, 23, 1, 32, 25, 16);
	mid.addColorStop(0, "#fda4af");
	mid.addColorStop(.55, "#e11d48");
	mid.addColorStop(1, "#9f1239");
	ctx.fillStyle = mid;
	ctx.beginPath();
	ctx.moveTo(32, 13);
	ctx.bezierCurveTo(24, 14, 20, 20, 21, 28);
	ctx.bezierCurveTo(22, 34, 27, 38, 32, 38);
	ctx.bezierCurveTo(37, 38, 42, 34, 43, 28);
	ctx.bezierCurveTo(44, 20, 40, 14, 32, 13);
	ctx.fill();
	ctx.fillStyle = "rgba(251, 113, 133, 0.88)";
	ctx.beginPath();
	ctx.moveTo(25, 22);
	ctx.bezierCurveTo(25, 17.5, 29, 14.5, 34, 15.5);
	ctx.bezierCurveTo(38.5, 16.5, 40.5, 21, 38.5, 25.5);
	ctx.bezierCurveTo(36.8, 29.5, 32.5, 31.5, 28.5, 30);
	ctx.bezierCurveTo(25, 28.8, 23.5, 25.2, 25, 22);
	ctx.fill();
	ctx.strokeStyle = "#ffe4e6";
	ctx.lineWidth = 1.6;
	ctx.beginPath();
	ctx.moveTo(28.5, 22.5);
	ctx.bezierCurveTo(29, 19.5, 32, 18, 34.5, 19);
	ctx.bezierCurveTo(36.8, 20, 37.2, 23, 35.5, 25.2);
	ctx.bezierCurveTo(33.8, 27.2, 30.8, 27.4, 29, 25.8);
	ctx.stroke();
	ctx.strokeStyle = "rgba(136, 19, 55, 0.55)";
	ctx.lineWidth = 1.4;
	ctx.beginPath();
	ctx.moveTo(26, 28.5);
	ctx.quadraticCurveTo(32.5, 33, 38.5, 28);
	ctx.stroke();
	ctx.fillStyle = "rgba(254, 243, 199, 0.92)";
	ctx.beginPath();
	ctx.arc(32.2, 22.8, 1.8, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
/**
* Draws a crisp vector Lotus-Bandagi emblem onto a Canvas 2D context (transparent background, offline-safe).
*/
function drawLotusBandagiOnCanvas(ctx, cx, cy, size) {
	const s = size / 64;
	ctx.save();
	ctx.translate(cx - 32 * s, cy - 32 * s);
	ctx.scale(s, s);
	const baseGrad = ctx.createLinearGradient(12, 46, 52, 51);
	baseGrad.addColorStop(0, "#047857");
	baseGrad.addColorStop(.5, "#10b981");
	baseGrad.addColorStop(1, "#047857");
	ctx.fillStyle = baseGrad;
	ctx.beginPath();
	ctx.moveTo(12, 46);
	ctx.bezierCurveTo(20, 51, 44, 51, 52, 46);
	ctx.bezierCurveTo(45, 53, 19, 53, 12, 46);
	ctx.fill();
	const outerGrad = ctx.createLinearGradient(7, 32, 57, 45);
	outerGrad.addColorStop(0, "#f59e0b");
	outerGrad.addColorStop(.5, "#fde68a");
	outerGrad.addColorStop(1, "#d97706");
	ctx.fillStyle = outerGrad;
	ctx.strokeStyle = "#b45309";
	ctx.lineWidth = .95;
	ctx.beginPath();
	ctx.moveTo(32, 45);
	ctx.bezierCurveTo(22, 45, 12, 41, 7, 32);
	ctx.bezierCurveTo(16, 32, 25, 36, 32, 45);
	ctx.fill();
	ctx.stroke();
	ctx.beginPath();
	ctx.moveTo(32, 45);
	ctx.bezierCurveTo(42, 45, 52, 41, 57, 32);
	ctx.bezierCurveTo(48, 32, 39, 36, 32, 45);
	ctx.fill();
	ctx.stroke();
	const midGrad = ctx.createLinearGradient(32, 21, 32, 44);
	midGrad.addColorStop(0, "#fffbeb");
	midGrad.addColorStop(.55, "#fcd34d");
	midGrad.addColorStop(1, "#d97706");
	ctx.fillStyle = midGrad;
	ctx.beginPath();
	ctx.moveTo(32, 44);
	ctx.bezierCurveTo(21, 40, 16, 31, 15, 21);
	ctx.bezierCurveTo(23, 25, 29, 33, 32, 44);
	ctx.fill();
	ctx.stroke();
	ctx.beginPath();
	ctx.moveTo(32, 44);
	ctx.bezierCurveTo(43, 40, 48, 31, 49, 21);
	ctx.bezierCurveTo(41, 25, 35, 33, 32, 44);
	ctx.fill();
	ctx.stroke();
	const centerGrad = ctx.createLinearGradient(32, 10, 32, 43);
	centerGrad.addColorStop(0, "#fffbeb");
	centerGrad.addColorStop(.6, "#fbbf24");
	centerGrad.addColorStop(1, "#b45309");
	ctx.fillStyle = centerGrad;
	ctx.lineWidth = 1;
	ctx.beginPath();
	ctx.moveTo(32, 43);
	ctx.bezierCurveTo(23, 36, 22, 22, 32, 10);
	ctx.bezierCurveTo(42, 22, 41, 36, 32, 43);
	ctx.fill();
	ctx.stroke();
	ctx.lineJoin = "round";
	ctx.strokeStyle = "#92400e";
	ctx.lineWidth = 1.25;
	ctx.fillStyle = "#fef3c7";
	ctx.beginPath();
	ctx.moveTo(31.6, 19.5);
	ctx.bezierCurveTo(30.4, 22.8, 28.4, 27.6, 26.8, 31.8);
	ctx.bezierCurveTo(26.1, 33.6, 26.4, 35.6, 27.7, 36.8);
	ctx.lineTo(31.4, 39.6);
	ctx.lineTo(31.4, 19.5);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#fde68a";
	ctx.beginPath();
	ctx.moveTo(32.4, 19.5);
	ctx.bezierCurveTo(33.6, 22.8, 35.6, 27.6, 37.2, 31.8);
	ctx.bezierCurveTo(37.9, 33.6, 37.6, 35.6, 36.3, 36.8);
	ctx.lineTo(32.6, 39.6);
	ctx.lineTo(32.6, 19.5);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#fef08a";
	ctx.strokeStyle = "#b45309";
	ctx.lineWidth = .7;
	ctx.beginPath();
	ctx.arc(32, 15.2, 1.8, 0, Math.PI * 2);
	ctx.fill();
	ctx.stroke();
	ctx.strokeStyle = "#92400e";
	ctx.lineWidth = 1.35;
	ctx.lineCap = "round";
	ctx.beginPath();
	ctx.moveTo(27.4, 38.8);
	ctx.quadraticCurveTo(32, 40.8, 36.6, 38.8);
	ctx.stroke();
	ctx.restore();
}
/**
* Removes decorative plain emojis (lightbulb, leaf, folded hands, etc.) from share-card prose.
*/
function stripPlainShareEmojis(text) {
	return text.replace(/[\u{1F33F}\u{1F64F}\u{1F4A1}\u{1FAB7}\u{1F9EC}\u{1F4D6}\u{2728}\u{1F514}\u{1F338}\u{1F339}]/gu, "").replace(/\uFE0F/g, "").replace(/[ \t]{2,}/g, " ").trim();
}
//#endregion
//#region src/components/VaultAmritvani.tsx
function drawRoundedRectPath(ctx, x, y, w, h, r) {
	const radius = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
function wrapCanvasText(ctx, text, maxWidth) {
	const cleaned = text.replace(/\s+/g, " ").trim();
	if (!cleaned) return [];
	const words = cleaned.split(" ");
	const lines = [];
	let current = "";
	for (const word of words) {
		const candidate = current ? `${current} ${word}` : word;
		if (ctx.measureText(candidate).width <= maxWidth) current = candidate;
		else {
			if (current) lines.push(current);
			if (ctx.measureText(word).width <= maxWidth) current = word;
			else {
				let chunk = "";
				for (const ch of Array.from(word)) if (ctx.measureText(chunk + ch).width <= maxWidth) chunk += ch;
				else {
					if (chunk) lines.push(chunk);
					chunk = ch;
				}
				current = chunk;
			}
		}
	}
	if (current) lines.push(current);
	return lines;
}
var DAILY_AMRITVANI_30 = [
	{
		id: "vani_1",
		title: {
			en: "1. Ultimate Remedy (Sarab Rog Ka Aukhad Naam)",
			hi: "१. सरब रोग का औखद नाम (परम औषधि)",
			pa: "੧. ਸਰਬ ਰੋਗ ਕਾ ਅਉਖਦੁ ਨਾਮੁ (ਪਰਮ ਔਸ਼ਧੀ)"
		},
		vaniText: {
			en: "Sarab rog ka aukhad naam, Satyanaam. Satyanaam ke sumiran se, mite sakal santaap.",
			hi: "सरब रोग का औखद नाम, सत्यनाम। सत्यनाम के सुमिरन से, मिटे सकल संताप॥",
			pa: "ਸਰਬ ਰੋਗ ਕਾ ਅਉਖਦੁ ਨਾਮੁ, ਸਤਯਨਾਮ। ਸਤਯਨਾਮ ਕੇ ਸੁਮਿਰਨ ਸੇ, ਮਿਟੇ ਸਕਲ ਸੰਤਾਪ॥"
		},
		bhavarth: {
			en: "Satyanaam is the ultimate remedy (Aukhad) for all physical, mental, and spiritual ailments; mindful remembrance of Satyanaam brings deep inner peace and holistic well-being.",
			hi: "सत्यनाम ही समस्त शारीरिक, मानसिक और आत्मिक रोगों की परम औषधि (औखद) है; सतगुरु के सत्यनाम के सुमिरन से मन को असीम शांति और आरोग्य मिलता है।",
			pa: "ਸਤਯਨਾਮ ਹੀ ਸਾਰੇ ਸਰੀਰਕ, ਮਾਨਸਿਕ ਅਤੇ ਆਤਮਿਕ ਰੋਗਾਂ ਦੀ ਪਰਮ ਔਸ਼ਧੀ ਹੈ; ਸਤਿਗੁਰੂ ਦੇ ਸਤਯਨਾਮ ਦੇ ਸਿਮਰਨ ਨਾਲ ਮਨ ਨੂੰ ਅਸੀਮ ਸ਼ਾਂਤੀ ਅਤੇ ਅਰੋਗਤਾ ਮਿਲਦੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Mindful remembrance and inner tranquility lower cortisol, calm the nervous system, and restore cellular harmony.",
			hi: "सत्यनाम के सुमिरन और मानसिक शांति से तनाव हॉर्मोन नियंत्रित होते हैं, स्नायु तंत्र शांत होता है और कोशिकीय ऊर्जा बढ़ती है।",
			pa: "ਸਿਮਰਨ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਨਾਲ ਤਣਾਅ ਘਟਦਾ ਹੈ ਅਤੇ ਸਰੀਰ ਵਿੱਚ ਸੈੱਲਾਂ ਦੀ ਉਰਜਾ ਵਧਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_2",
		title: {
			en: "2. Moderation & Balance in Life",
			hi: "२. संतुलित आहार एवं संयम",
			pa: "੨. ਸੰਤੁਲਿਤ ਆਹਾਰ ਅਤੇ ਸੰਜਮ"
		},
		vaniText: {
			en: "Ati ka bhala na bolna, ati ki bhali na choop. Ati ka bhala na barasna, ati ki bhali na dhoop.",
			hi: "अति का भला न बोलना, अति की भली न चूप। अति का भला न बरसना, अति की भली न धूप॥",
			pa: "ਅਤਿ ਕਾ ਭਲਾ ਨ ਬੋਲਣਾ, ਅਤਿ ਕੀ ਭਲੀ ਨ ਚੂਪ। ਅਤਿ ਕਾ ਭਲਾ ਨ ਬਰਸਨਾ, ਅਤਿ ਕੀ ਭਲੀ ਨ ਧੂਪ॥"
		},
		bhavarth: {
			en: "Excess in speech, silence, rain, or sun is never beneficial; balance in diet, sleep, and lifestyle is the true key to constitutional harmony and good health.",
			hi: "जीवन, आहार, निद्रा और विचार—हर क्षेत्र में संतुलन (Moderation) ही उत्तम स्वास्थ्य और वात-पित्त-कफ संतुलन की कुंजी है।",
			pa: "ਜੀਵਨ, ਆਹਾਰ, ਨੀਂਦ ਅਤੇ ਵਿਚਾਰ—ਹਰ ਖੇਤਰ ਵਿੱਚ ਸੰਤੁਲਨ ਹੀ ਉੱਤਮ ਸਿਹਤ ਅਤੇ ਤ੍ਰਿਦੋਸ਼ ਸੰਤੁਲਨ ਦੀ ਕੁੰਜੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Moderation in food and lifestyle prevents metabolic imbalance and supports tridoshic (Vata-Pitta-Kapha) equilibrium.",
			hi: "आहार और दिनचर्या में संयम रखने से पाचन तंत्र स्वस्थ रहता है और त्रिदोष संतुलित रहते हैं।",
			pa: "ਆਹਾਰ ਅਤੇ ਜੀਵਨ ਸ਼ੈਲੀ ਵਿੱਚ ਸੰਜਮ ਰੱਖਣ ਨਾਲ ਪਾਚਨ ਪ੍ਰਣਾਲੀ ਤੰਦਰੁਸਤ ਰਹਿੰਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_3",
		title: {
			en: "3. Peaceful Speech & Heart Health",
			hi: "३. मधुर वाणी और मानसिक शांति",
			pa: "੩. ਮਿੱਠੀ ਬਾਣੀ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ"
		},
		vaniText: {
			en: "Aisi vani boliye, man ka aapa khoy. Auran ko sheetal kare, aapahun sheetal hoy.",
			hi: "ऐसी वाणी बोलिये, मन का आपा खोय। औरन को शीतल करे, आपहुं शीतल होय॥",
			pa: "ਐਸੀ ਬਾਣੀ ਬੋਲੀਏ, ਮਨ ਕਾ ਆਪਾ ਖੋਇ। ਅਉਰਨ ਕੋ ਸ਼ੀਤਲ ਕਰੇ, ਆਪਹੁਂ ਸ਼ੀਤਲ ਹੋਇ॥"
		},
		bhavarth: {
			en: "Speak words free of ego that soothe others and cool your own mind; calm, compassionate speech nurtures emotional balance and heart health.",
			hi: "क्रोध और तनाव को त्यागकर शांत व मधुर व्यवहार अपनाने से स्नायु तंत्र (Nervous System) और हृदय स्वस्थ रहते हैं।",
			pa: "ਹੰਕਾਰ ਅਤੇ ਕ੍ਰੋਧ ਤਿਆਗ ਕੇ ਸ਼ਾਂਤ ਤੇ ਮਿੱਠਾ ਵਿਵਹਾਰ ਅਪਣਾਉਣ ਨਾਲ ਦਿਮਾਗੀ ਪ੍ਰਣਾਲੀ ਅਤੇ ਦਿਲ ਸਿਹਤਮੰਦ ਰਹਿੰਦੇ ਹਨ।"
		},
		healthWisdom: {
			en: "Calm and affectionate speech reduces blood pressure, lowers heart rate, and promotes emotional immunity.",
			hi: "मधुर और शांत वाणी बोलने से रक्तचाप नियंत्रित रहता है और मानसिक रोग दूर होते हैं।",
			pa: "ਮਧੁਰ ਅਤੇ ਸ਼ਾਂਤ ਬੋਲਣ ਨਾਲ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਕਾਬੂ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਮਾਨਸਿਕ ਸਕੂਨ ਮਿਲਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_4",
		title: {
			en: "4. Inner Mental Purity",
			hi: "४. मन की निर्मलता",
			pa: "੪. ਮਨ ਦੀ ਨਿਰਮਲਤਾ"
		},
		vaniText: {
			en: "Tan ko jogi sab kare, man ko birla koy. Sab siddhi sahai paaiye, je man jogi hoy.",
			hi: "तन को जोगी सब करें, मन को बिरला कोय। सब सिद्धि सहजै पाइए, जे मन जोगी होय॥",
			pa: "ਤਨ ਕੋ ਜੋਗੀ ਸਭ ਕਰੈਂ, ਮਨ ਕੋ ਬਿਰਲਾ ਕੋਇ। ਸਭ ਸਿੱਧੀ ਸਹਿਜੈ ਪਾਈਐ, ਜੇ ਮਨ ਜੋਗੀ ਹੋਇ॥"
		},
		bhavarth: {
			en: "Many discipline the body, but few discipline the mind; true wellness and clarity arise effortlessly when the mind is serene and pure.",
			hi: "केवल बाहरी उपचार ही नहीं, बल्कि मन की निर्मलता, चिंता-मुक्त विचार और सत्यनाम का ध्यान संपूर्ण आरोग्य प्रदान करता है।",
			pa: "ਕੇਵਲ ਬਾਹਰੀ ਇਲਾਜ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਮਨ ਦੀ ਨਿਰਮਲਤਾ, ਚਿੰਤਾ-ਮੁਕਤ ਵਿਚਾਰ ਅਤੇ ਸਤਯਨਾਮ ਦਾ ਧਿਆਨ ਸੰਪੂਰਨ ਅਰੋਗਤਾ ਦਿੰਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Mental peace and positive thinking stimulate immune resilience and harmonize biochemic cell salts.",
			hi: "मन की निर्मलता और तनाव-मुक्त विचार शरीर की रोग प्रतिरोधक क्षमता को सर्वोच्च बनाते हैं।",
			pa: "ਮਨ ਦੀ ਨਿਰਮਲਤਾ ਅਤੇ ਤਣਾਅ-ਮੁਕਤ ਵਿਚਾਰ ਰੋਗ ਪ੍ਰਤੀਰੋਧਕ ਸ਼ਕਤੀ ਨੂੰ ਵਧਾਉਂਦੇ ਹਨ।"
		}
	},
	{
		id: "vani_5",
		title: {
			en: "5. Daily Discipline & Timely Care",
			hi: "५. समय और नियमित दिनचर्या",
			pa: "੫. ਸਮਾਂ ਅਤੇ ਨਿਯਮਿਤ ਦਿਨਚਰਿਆ"
		},
		vaniText: {
			en: "Kaal kare so aaj kar, aaj kare so ab. Pal mein pralay hoegi, bahuri karega kab.",
			hi: "काल करे सो आज कर, आज करे सो अब। पल में प्रलय होएगी, बहुरि करेगा कब॥",
			pa: "ਕਾਲ ਕਰੇ ਸੋ ਆਜ ਕਰ, ਆਜ ਕਰੇ ਸੋ ਅਬ। ਪਲ ਮੇਂ ਪਰਲੈ ਹੋਏਗੀ, ਬਹੁਰੀ ਕਰੇਗਾ ਕਬ॥"
		},
		bhavarth: {
			en: "Complete necessary wellness tasks and remedies promptly without procrastination; timely self-care, pure water, and disciplined habits are the foundation of a healthy body.",
			hi: "समय पर औषधि, शुद्ध जल, सात्विक भोजन और नियमित दिनचर्या अपनाना ही स्वस्थ शरीर का आधार है।",
			pa: "ਸਮੇਂ ਸਿਰ ਦਵਾਈ, ਸ਼ੁੱਧ ਪਾਣੀ, ਸਾਤਵਿਕ ਭੋਜਨ ਅਤੇ ਨਿਯਮਿਤ ਦਿਨਚਰਿਆ ਅਪਣਾਉਣਾ ਹੀ ਸਿਹਤਮੰਦ ਸਰੀਰ ਦਾ ਆਧਾਰ ਹੈ।"
		},
		healthWisdom: {
			en: "Timely intake of food, water, and tissue salt remedies ensures optimal circadian biological rhythm.",
			hi: "समय पर भोजन, शुद्ध जल और बायोकेमिक लवणों का सेवन शरीर की प्राकृतिक जैविक घड़ी को सुचारू रखता है।",
			pa: "ਸਮੇਂ ਸਿਰ ਭੋਜਨ, ਸ਼ੁੱਧ ਪਾਣੀ ਅਤੇ ਲੂਣਾਂ ਦਾ ਸੇਵਨ ਸਰੀਰ ਦੀ ਜੈਵਿਕ ਘੜੀ ਨੂੰ ਦਰੁਸਤ ਰੱਖਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_6",
		title: {
			en: "6. Lamp of Inner Awakening",
			hi: "६. अंतर ज्ञान का दीपक",
			pa: "੬. ਅੰਦਰੂਨੀ ਗਿਆਨ ਦਾ ਦੀਵਾ"
		},
		vaniText: {
			en: "Antar deepak baliye, bahar lakh jalay. Jaha jage jyot Satyanaam ki, taha bharam mit jay.",
			hi: "अंतर दीपक बालिये, बाहर लाख जलाय। जहाँ जगे ज्योत सत्यनाम की, तहाँ भरम मिट जाय॥",
			pa: "ਅੰਤਰ ਦੀਪਕ ਬਾਲੀਏ, ਬਾਹਰ ਲਾਖ ਜਲਾਇ। ਜਹਾਂ ਜਗੇ ਜੋਤ ਸਤਯਨਾਮ ਕੀ, ਤਹਾਂ ਭਰਮ ਮਿਟ ਜਾਇ॥"
		},
		bhavarth: {
			en: "Ignite the lamp of wisdom within rather than only outward lamps; wherever the light of Satyanaam shines, fear and illusion vanish.",
			hi: "भय और भ्रम को दूर कर अपने भीतर आत्मविश्वास और सत्यनाम की ज्योति जगाने से मानसिक शक्ति बढ़ती है।",
			pa: "ਡਰ ਅਤੇ ਭਰਮ ਨੂੰ ਦੂਰ ਕਰਕੇ ਆਪਣੇ ਅੰਦਰ ਆਤਮ-ਵਿਸ਼ਵਾਸ ਅਤੇ ਸਤਯਨਾਮ ਦੀ ਜੋਤ ਜਗਾਉਣ ਨਾਲ ਮਾਨਸਿਕ ਸ਼ਕਤੀ ਵਧਦੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Eliminating mental fear and anxiety resolves psychosomatic fatigue and revitalizes nervous vitality.",
			hi: "मानसिक भय और चिंता के मिटने से मनोदैहिक बीमारियां स्वतः समाप्त होने लगती हैं।",
			pa: "ਮਾਨਸਿਕ ਡਰ ਅਤੇ ਚਿੰਤਾ ਦੇ ਖ਼ਤਮ ਹੋਣ ਨਾਲ ਸਰੀਰਕ ਸਕੂਨ ਮਿਲਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_7",
		title: {
			en: "7. True Guidance & Mentorship",
			hi: "७. सतगुरु मार्गदर्शन",
			pa: "੭. ਸਤਿਗੁਰੂ ਮਾਰਗਦਰਸ਼ਨ"
		},
		vaniText: {
			en: "Guru Govind dou khade, kake laguu paay. Balihari guru aapne, jin Govind diyo batay.",
			hi: "गुरु गोविन्द दोऊ खड़े, काके लागूं पाँय। बलिहारी गुरु आपने, जिन गोविन्द दियो बताय॥",
			pa: "ਗੁਰੂ ਗੋਵਿੰਦ ਦੋਊ ਖੜੇ, ਕਾਕੇ ਲਾਗੂੰ ਪਾਂਇ। ਬਲਿਹਾਰੀ ਗੁਰੂ ਆਪਨੇ, ਜਿਨ ਗੋਵਿੰਦ ਦਿਓ ਬਤਾਇ॥"
		},
		bhavarth: {
			en: "True knowledge and wise guidance from Satguru illuminate the path out of ignorance, confusion, and suffering.",
			hi: "जीवन और स्वास्थ्य के मार्ग में सही ज्ञान और योग्य मार्गदर्शन ही मनुष्य को अज्ञान और रोग के अंधकार से बाहर निकालता है।",
			pa: "ਜੀਵਨ ਅਤੇ ਸਿਹਤ ਦੇ ਮਾਰਗ ਵਿੱਚ ਸਹੀ ਗਿਆਨ ਅਤੇ ਯੋਗ ਮਾਰਗਦਰਸ਼ਨ ਹੀ ਮਨੁੱਖ ਨੂੰ ਅਗਿਆਨ ਅਤੇ ਰੋਗ ਦੇ ਹਨੇਰੇ ਵਿੱਚੋਂ ਬਾਹਰ ਕੱਢਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Proper mentorship and holistic education empower individuals to adopt sustainable wellness habits.",
			hi: "सच्चा मार्गदर्शन और स्वास्थ्य शिक्षा व्यक्ति को दीर्घायु और निरोगी जीवन अपनाने की प्रेरणा देती है।",
			pa: "ਸੱਚਾ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਸਿਹਤ ਸਿੱਖਿਆ ਵਿਅਕਤੀ ਨੂੰ ਨਿਰੋਗ ਜੀਵਨ ਵੱਲ ਲੈ ਜਾਂਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_8",
		title: {
			en: "8. Pure Diet, Pure Mind",
			hi: "८. सात्विक भोजन और मन",
			pa: "੮. ਸਾਤਵਿਕ ਭੋਜਨ ਅਤੇ ਮਨ"
		},
		vaniText: {
			en: "Jesa khave ann, vesa hove man. Jesa pive pani, vesi hove vani.",
			hi: "जैसा खावे अन्न, वैसा होवे मन। जैसा पीवे पानी, वैसी होवे वाणी॥",
			pa: "ਜੈਸਾ ਖਾਵੇ ਅੰਨ, ਵੈਸਾ ਹੋਵੇ ਮਨ। ਜੈਸਾ ਪੀਵੇ ਪਾਣੀ, ਵੈਸੀ ਹੋਵੇ ਬਾਣੀ॥"
		},
		bhavarth: {
			en: "As is the food we eat, so becomes the mind; pure, wholesome nutrition and clean water directly nourish mental clarity and digestion.",
			hi: "शुद्ध, सात्विक और सुपाच्य आहार तथा स्वच्छ जल सीधे हमारे मानसिक स्वास्थ्य, विचारों और पाचन तंत्र को प्रभावित करते हैं।",
			pa: "ਸ਼ੁੱਧ, ਸਾਤਵਿਕ ਅਤੇ ਹਲਕਾ ਭੋਜਨ ਤੇ ਸਾਫ਼ ਪਾਣੀ ਸਿੱਧਾ ਸਾਡੀ ਮਾਨਸਿਕ ਸਿਹਤ, ਵਿਚਾਰਾਂ ਅਤੇ ਪਾਚਨ ਪ੍ਰਣਾਲੀ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਦੇ ਹਨ।"
		},
		healthWisdom: {
			en: "Wholesome nutrition maintains gut health and stabilizes neurotransmitters for calm mood.",
			hi: "पौष्टिक आहार जठराग्नि को प्रदीप्त रखता है और मस्तिष्क को स्थिर ऊर्जा प्रदान करता है।",
			pa: "ਪੌਸ਼ਟਿਕ ਆਹਾਰ ਪਾਚਨ ਸ਼ਕਤੀ ਨੂੰ ਮਜ਼ਬੂਤ ਰੱਖਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_9",
		title: {
			en: "9. Preventive Mindfulness in Good Health",
			hi: "९. स्वस्थ रहते हुए स्मरण व संयम",
			pa: "੯. ਤੰਦਰੁਸਤੀ ਵਿੱਚ ਸਿਮਰਨ ਅਤੇ ਸੰਜਮ"
		},
		vaniText: {
			en: "Dukh me sumiran sab kare, sukh me kare na koy. Jo sukh me sumiran kare, to dukh kahe ko hoy.",
			hi: "दुःख में सुमिरन सब करे, सुख में करे न कोय। जो सुख में सुमिरन करे, तो दुःख काहे को होय॥",
			pa: "ਦੁੱਖ ਮੇਂ ਸੁਮਿਰਨ ਸਭ ਕਰੇ, ਸੁਖ ਮੇਂ ਕਰੇ ਨ ਕੋਇ। ਜੋ ਸੁਖ ਮੇਂ ਸੁਮਿਰਨ ਕਰੇ, ਤੋ ਦੁੱਖ ਕਾਹੇ ਕੋ ਹੋਇ॥"
		},
		bhavarth: {
			en: "Practicing healthy habits and remembrance in good health prevents future suffering and constitutional imbalance.",
			hi: "स्वस्थ और सुखी रहते हुए ही नियमित ध्यान, संयम और अच्छी आदतें अपनाने से रोगों से बचाव संभव है।",
			pa: "ਸਿਹਤਮੰਦ ਅਤੇ ਸੁਖੀ ਰਹਿੰਦੇ ਹੋਏ ਹੀ ਨਿਯਮਿਤ ਧਿਆನ್, ਸੰਜਮ ਅਤੇ ਚੰਗੀਆਂ ਆਦਤਾਂ ਅਪਣਾਉਣ ਨਾਲ ਰੋਗਾਂ ਤੋਂ ਬਚਾਅ ਸੰਭਵ ਹੈ।"
		},
		healthWisdom: {
			en: "Proactive wellness maintenance avoids chronic disease progression.",
			hi: "नियमित योग, संयम और स्वास्थ्य दिनचर्या से पुरानी बीमारियों को रोका जा सकता है।",
			pa: "ਰੋਜ਼ਾਨਾ ਸੰਜਮ ਅਤੇ ਕਸਰਤ ਨਾਲ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਅ ਰਹਿੰਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_10",
		title: {
			en: "10. Healing Power Within",
			hi: "१०. भीतर की जीवनी शक्ति",
			pa: "੧੦. ਅੰਦਰੂਨੀ ਜੀਵਨ ਸ਼ਕਤੀ"
		},
		vaniText: {
			en: "Kasturi kundal basai, mrig dhundhe ban mahi. Aise ghat-ghat ram hai, duniya dekhe nahi.",
			hi: "कस्तूरी कुण्डल बसै, मृग ढूँढै बन माहि। ऐसे घट-घट राम हैं, दुनिया देखै नाहि॥",
			pa: "ਕਸਤੂਰੀ ਕੁੰਡਲ ਬਸੈ, ਮ੍ਰਿਗ ਢੂੰਢੈ ਬਨ ਮਾਹਿ। ਐਸੇ ਘਟ-ਘਟ ਰਾਮ ਹੈਂ, ਦੁਨੀਆ ਦੇਖੈ ਨਾਹਿ॥"
		},
		bhavarth: {
			en: "Like the musk deer searching outside for the fragrance within itself, the vital healing force resides naturally inside our own body.",
			hi: "जिस प्रकार कस्तूरी मृग के भीतर ही होती है, उसी प्रकार रोगों से लड़ने की जीवनी शक्ति हमारे शरीर के भीतर ही विद्यमान है।",
			pa: "ਜਿਸ ਤਰ੍ਹਾਂ ਕਸਤੂਰੀ ਹਿਰਨ ਦੇ ਅੰਦਰ ਹੀ ਹੁੰਦੀ ਹੈ, ਉਸੇ ਤਰ੍ਹਾਂ ਰੋਗਾਂ ਨਾਲ ਲੜਨ ਦੀ ਜੀਵਨ ਸ਼ਕਤੀ ਸਾਡੇ ਸਰੀਰ ਦੇ ਅੰਦਰ ਹੀ ਮੌਜੂਦ ਹੈ।"
		},
		healthWisdom: {
			en: "Biochemic tissue salts stimulate the living organism to heal itself from within.",
			hi: "बायोकेमिक लवण शरीर की आंतरिक कोशिकाओं को स्वतः उपचार करने हेतु प्रेरित करते हैं।",
			pa: "ਬਾਇਓਕੈਮਿਕ ਲੂਣ ਸਰੀਰ ਨੂੰ ਅੰਦਰੋਂ ਤੰਦਰੁਸਤ ਹੋਣ ਲਈ ਪ੍ਰੇਰਿਤ ਕਰਦੇ ਹਨ।"
		}
	},
	{
		id: "vani_11",
		title: {
			en: "11. Patience in Healing",
			hi: "११. आरोग्य प्राप्ति में धैर्य",
			pa: "੧੧. ਅਰੋਗਤਾ ਪ੍ਰਾਪਤੀ ਵਿੱਚ ਧੀਰਜ"
		},
		vaniText: {
			en: "Dhire-dhire re mana, dhire sab kuch hoy. Mali sinche sau ghada, rut aaye fal hoy.",
			hi: "धीरे-धीरे रे मना, धीरे सब कुछ होय। माली सींचे सौ घड़ा, ऋतु आए फल होय॥",
			pa: "ਧੀਰੇ-ਧੀਰੇ ਰੇ ਮਨਾ, ਧੀਰੇ ਸਭ ਕੁਛ ਹੋਇ। ਮਾਲੀ ਸੀਂਚੇ ਸੌ ਘੜਾ, ਰੁੱਤ ਆਏ ਫਲ ਹੋਇ॥"
		},
		bhavarth: {
			en: "Patience, O mind, everything unfolds in its own season; gentle, consistent care allows the body to heal naturally over time.",
			hi: "शारीरिक और मानसिक स्वास्थ्य लाभ में धैर्य आवश्यक है; नियमित देखभाल और समय के साथ शरीर स्वाभाविक रूप से स्वस्थ होता है।",
			pa: "ਸਰੀਰਕ ਅਤੇ ਮਾਨਸਿਕ ਸਿਹਤ ਲਾਭ ਵਿੱਚ ਧੀਰਜ ਜ਼ਰੂਰੀ ਹੈ; ਨਿਯਮਿਤ ਦੇਖਭਾਲ ਅਤੇ ਸਮੇਂ ਨਾਲ ਸਰੀਰ ਕੁਦਰਤੀ ਤੌਰ 'ਤੇ ਸਿਹਤਮੰਦ ਹੁੰਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Cellular regeneration requires weeks of consistent mineral replenishment.",
			hi: "कोशिकीय पुनरुत्थान और खनिज संतुलन के लिए निरंतरता आवश्यक है।",
			pa: "ਸੈੱਲਾਂ ਦੀ ਮੁਰੰਮਤ ਅਤੇ ਪੋਸ਼ਣ ਲਈ ਨਿਰੰਤਰਤਾ ਜ਼ਰੂਰੀ ਹੈ।"
		}
	},
	{
		id: "vani_12",
		title: {
			en: "12. Constructive Self-Correction",
			hi: "१२. आत्मकथा व आत्म-सुधार",
			pa: "੧੨. ਆਤਮ-ਸੁਧਾਰ ਅਤੇ ਨਿਰਮਲਤਾ"
		},
		vaniText: {
			en: "Nindak niyare rakhiye, aangan kuti chhavay. Bin sabun pani bina, nirmal kare subhay.",
			hi: "निंदक नियरे राखिये, आँगन कुटी छवाय। बिन पानी साबुन बिना, निर्मल करे सुभाय॥",
			pa: "ਨਿੰਦਕ ਨਿਅਰੇ ਰਾਖੀਏ, ਆਂਗਨ ਕੁਟੀ ਛਵਾਇ। ਬਿਨ ਪਾਣੀ ਸਾਬਣ ਬਿਨਾ, ਨਿਰਮਲ ਕਰੇ ਸੁਭਾਇ॥"
		},
		bhavarth: {
			en: "Welcoming honest reflection helps cleanse unhealthy habits and purifies one’s nature without soap or water.",
			hi: "अपनी कमियों और अस्वस्थ आदतों को पहचानकर उन्हें सुधारना ही जीवन और स्वभाव को निर्मल बनाने का सबसे सरल उपाय है।",
			pa: "ਆਪਣੀਆਂ ਕਮੀਆਂ ਅਤੇ ਗਲਤ ਆਦਤਾਂ ਨੂੰ ਪਛਾਣ ਕੇ ਸੁਧਾਰਨਾ ਹੀ ਜੀਵਨ ਅਤੇ ਸੁਭਾਅ ਨੂੰ ਨਿਰਮਲ ਬਣਾਉਣ ਦਾ ਸਭ ਤੋਂ ਸਰਲ ਉਪਾਅ ਹੈ।"
		},
		healthWisdom: {
			en: "Correcting lifestyle errors prevents chronic illness recurrence.",
			hi: "जीवनशैली की त्रुटियों को सुधारने से पुरानी बीमारियां दूर होती हैं।",
			pa: "ਜੀਵਨ ਸ਼ੈਲੀ ਦੀਆਂ ਗਲਤੀਆਂ ਸੁਧਾਰਨ ਨਾਲ ਬਿਮਾਰੀਆਂ ਦੂਰ ਹੁੰਦੀਆਂ ਹਨ।"
		}
	},
	{
		id: "vani_13",
		title: {
			en: "13. Contentment & Stress Relief",
			hi: "१३. संतोष और तनाव मुक्ति",
			pa: "੧੩. ਸੰਤੋਖ ਅਤੇ ਤਣਾਅ ਮੁਕਤੀ"
		},
		vaniText: {
			en: "Godhan gazdhan bajidhan, aur ratandhan khan. Jab ave santosh dhan, sab dhan dhuri saman.",
			hi: "गोधन गजधन बाजिधन, और रतनधन खान। जब आवे संतोष धन, सब धन धूरि समान॥",
			pa: "ਗੋਧਨ ਗਜਧਨ ਬਾਜਿਧਨ, ਅਉਰ ਰਤਨਧਨ ਖਾਨ। ਜਬ ਆਵੇ ਸੰਤੋਖ ਧਨ, ਸਭ ਧਨ ਧੂਰਿ ਸਮਾਨ॥"
		},
		bhavarth: {
			en: "When the wealth of contentment arrives, all worldly anxieties fade; gratitude and inner satisfaction calm stress and protect the heart.",
			hi: "मानसिक संतोष और कृतज्ञता तनाव व रक्तचाप को शांत कर हृदय को स्वस्थ रखते हैं।",
			pa: "ਮਾਨਸਿਕ ਸੰਤੋਖ ਅਤੇ ਸ਼ੁਕਰਾਨਾ ਤਣਾਅ ਅਤੇ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਨੂੰ ਸ਼ਾਂਤ ਕਰਕੇ ਦਿਲ ਨੂੰ ਸਿਹਤਮੰਦ ਰੱਖਦੇ ਹਨ।"
		},
		healthWisdom: {
			en: "Gratitude promotes parasympathetic nervous system dominance for deep healing.",
			hi: "कृतज्ञता और संतोष से parasympathetic nervous system सक्रिय होता है जो शरीर को हील करता है।",
			pa: "ਸ਼ੁਕਰਾਨੇ ਨਾਲ ਮਾਨਸਿਕ ਸਕੂਨ ਮਿਲਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_14",
		title: {
			en: "14. Compassion & Emotional Well-Being",
			hi: "१४. प्रेम और भावनात्मक स्वास्थ्य",
			pa: "੧੪. ਪ੍ਰੇਮ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸਿਹਤ"
		},
		vaniText: {
			en: "Pothi padi-padi jag mua, pandit bhaya na koy. Dhai akhar prem ka, padhe so pandit hoy.",
			hi: "पोथी पढ़ि-पढ़ि जग मुआ, पंडित भया न कोय। ढाई आखर प्रेम का, पढ़े सो पंडित होय॥",
			pa: "ਪੋਥੀ ਪੜ੍ਹਿ-ਪੜ੍ਹਿ ਜਗ ਮੁਆ, ਪੰਡਿਤ ਭਇਆ ਨ ਕੋਇ। ਢਾਈ ਆਖਰ ਪ੍ਰੇਮ ਕਾ, ਪੜ੍ਹੇ ਸੋ ਪੰਡਿਤ ਹੋਇ॥"
		},
		bhavarth: {
			en: "True wisdom lies in love and compassion; empathy and kindness uplift emotional well-being and dispel mental gloom.",
			hi: "प्रेम, सहानुभूति और सेवा भाव से मन में सकारात्मक ऊर्जा का संचार होता है, जो मानसिक अवसाद को दूर करता है।",
			pa: "ਪ੍ਰੇਮ, ਹਮਦਰਦੀ ਅਤੇ ਸੇਵਾ ਭਾਵ ਨਾਲ ਮਨ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਊਰਜਾ ਦਾ ਸੰਚਾਰ ਹੁੰਦਾ ਹੈ, ਜੋ ਮਾਨਸਿਕ ਉਦਾਸੀ ਨੂੰ ਦੂਰ ਕਰਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Kindness releases endorphins and oxytocin, buffering cardiovascular stress.",
			hi: "सहानुभूति और प्रेम से शरीर में सकारात्मक हॉर्मोन (Endorphins) स्रावित होते हैं।",
			pa: "ਦਇਆ ਅਤੇ ਪ੍ਰੇਮ ਭਾਵਨਾ ਨਾਲ ਮਾਨਸਿਕ ਖੁਸ਼ੀ ਮਿਲਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_15",
		title: {
			en: "15. Self-Awareness Over Judgment",
			hi: "१५. आत्म-निरीक्षण और मन की शांति",
			pa: "੧੫. ਆਤਮ-ਨਿਰੀਖਣ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ"
		},
		vaniText: {
			en: "Bura jo dekhan main chala, bura na miliya koy. Jo dil khoja apna, mujhse bura na koy.",
			hi: "बुरा जो देखन मैं चला, बुरा न मिलिया कोय। जो दिल खोजा आपना, मुझसे बुरा न कोय॥",
			pa: "ਬੁਰਾ ਜੋ ਦੇਖਣ ਮੈਂ ਚਲਾ, ਬੁਰਾ ਨ ਮਿਲਿਆ ਕੋਇ। ਜੋ ਦਿਲ ਖੋਜਾ ਆਪਨਾ, ਮੁਝਸੇ ਬੁਰਾ ਨ ਕੋਇ॥"
		},
		bhavarth: {
			en: "Looking inward rather than judging others brings emotional clarity, self-improvement, and a peaceful mind.",
			hi: "दूसरों में दोष देखने की बजाय अपने भीतर झाँकने और अपनी जीवनशैली सुधारने से मन शांत और तनावमुक्त रहता है।",
			pa: "ਦੂਜਿਆਂ ਵਿੱਚ ਦੋਸ਼ ਦੇਖਣ ਦੀ ਬਜਾਏ ਆਪਣੇ ਅੰਦਰ ਝਾਤੀ ਮਾਰਨ ਅਤੇ ਆਪਣੀ ਜੀਵਨਸ਼ੈਲੀ ਸੁਧਾਰਨ ਨਾਲ ਮਨ ਸ਼ਾਂਤ ਰਹਿੰਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Avoiding critical judgment prevents chronic mental agitation and high blood pressure.",
			hi: "दूसरों की आलोचना से बचने से मानसिक अशांति और उच्च रक्तचाप से बचाव होता है।",
			pa: "ਦੂਜਿਆਂ ਵਿੱਚ ਨੁਕਸ ਕੱਢਣ ਦੀ ਬਜਾਏ ਆਪਣੇ ਆਪ ਨੂੰ ਸੁਧਾਰਨਾ ਮਾਨਸਿਕ ਸਕੂਨ ਦਿੰਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_16",
		title: {
			en: "16. Simple Living & Anxiety Freedom",
			hi: "१६. सादा जीवन और चिंता मुक्ति",
			pa: "੧੬. ਸਾਦਾ ਜੀਵਨ ਅਤੇ ਚਿੰਤਾ ਮੁਕਤੀ"
		},
		vaniText: {
			en: "Sain itna diye, ja me kutum samay. Main bhi bhukha na rahu, sadhu na bhukha jay.",
			hi: "साईं इतना दीजिये, जा में कुटुम समाय। मैं भी भूखा ना रहूँ, साधु न भूखा जाय॥",
			pa: "ਸਾਈਂ ਇਤਨਾ ਦੀਜੀਏ, ਜਾ ਮੇਂ ਕੁਟੁੰਬ ਸਮਾਇ। ਮੈਂ ਭੀ ਭੂਖਾ ਨਾ ਰਹੂੰ, ਸਾਧੂ ਨ ਭੂਖਾ ਜਾਇ॥"
		},
		bhavarth: {
			en: "Living simply with enough to nourish family and share with others frees the mind from greed and chronic anxiety.",
			hi: "आवश्यकता के अनुसार सादगीपूर्ण और संतुलित जीवन जीना ही मानसिक चिंता से मुक्ति और सुखी स्वास्थ्य का मूल मंत्र है।",
			pa: "ਲੋੜ ਅਨੁਸਾਰ ਸਾਦਗੀ ਭਰਿਆ ਅਤੇ ਸੰਤੁਲਿਤ ਜੀਵਨ ਜਿਊਣਾ ਹੀ ਮਾਨਸਿਕ ਚਿੰਤਾ ਤੋਂ ਮੁਕਤੀ ਅਤੇ ਸੁਖੀ ਸਿਹਤ ਦਾ ਮੂਲ ਮੰਤਰ ਹੈ।"
		},
		healthWisdom: {
			en: "Simplicity reduces competitive stress and promotes restful sleep.",
			hi: "आवश्यकताओं को सीमित रखने से मानसिक दौड़-भाग और अनिद्रा की समस्या समाप्त होती है।",
			pa: "ਲੋੜਾਂ ਸੀਮਤ ਰੱਖਣ ਨਾਲ ਮਾਨਸਿਕ ਤਣਾਅ ਘਟਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_17",
		title: {
			en: "17. Humility & Service",
			hi: "१७. परोपकार और विनम्रता",
			pa: "੧੭. ਪਰਉਪਕਾਰ ਅਤੇ ਨਿਮਰਤਾ"
		},
		vaniText: {
			en: "Bada hua to kya hua, jese ped khajur. Panthi ko chhaya nahi, fal lage ati dur.",
			hi: "बड़ा हुआ तो क्या हुआ, जैसे पेड़ खजूर। पंथी को छाया नहीं, फल लागे अति दूर॥",
			pa: "ਬੜਾ ਹੂਆ ਤੋ ਕਿਆ ਹੂਆ, ਜੈਸੇ ਪੇੜ ਖਜੂਰ। ਪੰਥੀ ਕੋ ਛਾਇਆ ਨਹੀਂ, ਫਲ ਲਾਗੇ ਅਤਿ ਦੂਰ॥"
		},
		bhavarth: {
			en: "True greatness lies in gentle service and usefulness to others, which brings deep fulfillment and emotional peace.",
			hi: "सच्चा स्वास्थ्य और जीवन की सार्थकता दूसरों की सेवा और परोपकार में निहित है।",
			pa: "ਸੱਚੀ ਸਿਹਤ ਅਤੇ ਜੀਵਨ ਦੀ ਸਾਰਥਕਤਾ ਦੂਜਿਆਂ ਦੀ ਸੇਵਾ ਅਤੇ ਪਰਉਪਕਾਰ ਵਿੱਚ ਹੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Altruistic acts stimulate the brain’s reward circuits and boost longevity.",
			hi: "परहित और सेवा के कार्यों से मस्तिष्क में आनंददायक हॉर्मोन सक्रिय होते हैं।",
			pa: "ਭਲਾਈ ਦੇ ਕੰਮਾਂ ਨਾਲ ਮਨ ਨੂੰ ਖੁਸ਼ੀ ਅਤੇ ਸੰਤੋਖ ਮਿਲਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_18",
		title: {
			en: "18. Freedom from Excessive Worry",
			hi: "१८. चिंता से मुक्ति",
			pa: "੧੮. ਚਿੰਤਾ ਤੋਂ ਮੁਕਤੀ"
		},
		vaniText: {
			en: "Chinta aisi dakini, kat kareja khay. Vaid bichara kya kare, kahan tak dava lagay.",
			hi: "चिंता ऐसी डाकिनी, काट करेजा खाय। वैद बिचारा क्या करे, कहाँ तक दवा लगाय॥",
			pa: "ਚਿੰਤਾ ਐਸੀ ਡਾਕਿਨੀ, ਕਾਟ ਕਰੇਜਾ ਖਾਇ। ਵੈਦ ਬਿਚਾਰਾ ਕਿਆ ਕਰੇ, ਕਹਾਂ ਤਕ ਦਵਾ ਲਗਾਇ॥"
		},
		bhavarth: {
			en: "Chronic worry drains vital energy from within; alongside remedies, a cheerful, worry-free mind is essential for recovery.",
			hi: "अत्यधिक चिंता शरीर को भीतर से कमजोर करती है; दवा के साथ-साथ चिंता-मुक्त और प्रसन्न मन रहना अत्यंत आवश्यक है।",
			pa: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਚਿੰਤਾ ਸਰੀਰ ਨੂੰ ਅੰਦਰੋਂ ਕਮਜ਼ੋਰ ਕਰਦੀ ਹੈ; ਦਵਾਈ ਦੇ ਨਾਲ-ਨਾਲ ਚਿੰਤਾ-ਮੁਕਤ ਅਤੇ ਪ੍ਰਸੰਨ ਮਨ ਰਹਿਣਾ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Eliminating chronic anxiety prevents adrenal exhaustion and digestive disorders.",
			hi: "चिंता दूर करने से पाचन शक्ति और एड्रिनल ग्रंथियां स्वस्थ रहती हैं।",
			pa: "ਚਿੰਤਾ ਛੱਡਣ ਨਾਲ ਸਰੀਰਕ ਊਰਜਾ ਬਰਕਰਾਰ ਰਹਿੰਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_19",
		title: {
			en: "19. The Power of Positive Company",
			hi: "१९. सत्संग और सकारात्मक संगति",
			pa: "੧੯. ਸਤਸੰਗ ਅਤੇ ਸਕਾਰਾਤਮਕ ਸੰਗਤ"
		},
		vaniText: {
			en: "Kabira sangat sadhu ki, harai aur ki byadhi. Ochi sangat krur ki, aatho pahar upadhi.",
			hi: "कबीरा संगत साधु की, हरै और की ब्याधि। ओछी संगत क्रूर की, आठों पहर उपाधि॥",
			pa: "ਕਬੀਰਾ ਸੰਗਤ ਸਾਧੂ ਕੀ, ਹਰੈ ਅਉਰ ਕੀ ਬਿਆਧਿ। ਓਛੀ ਸੰਗਤ ਕ੍ਰੂਰ ਕੀ, ਆਠੋਂ ਪਹਿਰ ਉਪਾਧਿ॥"
		},
		bhavarth: {
			en: "Uplifting, peaceful company heals mental distress, while toxic company creates constant restlessness.",
			hi: "सकारात्मक, शांत और ज्ञानी लोगों की संगति मानसिक तनाव को कम करती है और अच्छे स्वास्थ्य को बढ़ावा देती है।",
			pa: "ਸਕਾਰਾਤਮਕ, ਸ਼ਾਂਤ ਅਤੇ ਗਿਆਨੀ ਲੋਕਾਂ ਦੀ ਸੰਗਤ ਮਾਨਸਿਕ ਤਣਾਅ ਨੂੰ ਘਟਾਉਂਦੀ ਹੈ ਅਤੇ ਚੰਗੀ ਸਿਹਤ ਨੂੰ ਵਧਾਉਂਦੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Supportive social circles lower systemic inflammation markers and enhance psychological resilience.",
			hi: "अच्छे लोगों की संगति से मानसिक रोग और तनाव स्वतः दूर होते हैं।",
			pa: "ਚੰਗੇ ਵਿਚਾਰਾਂ ਵਾਲੇ ਲੋਕਾਂ ਦੀ ਸੰਗਤ ਮਾਨਸਿਕ ਤਾਕਤ ਦਿੰਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_20",
		title: {
			en: "20. Truthfulness & Emotional Stability",
			hi: "२०. सत्य आचरण और मानसिक स्थिरता",
			pa: "੨੦. ਸੱਚ ਦਾ ਆਚਰਣ ਅਤੇ ਮਾਨਸਿਕ ਸਥਿਰਤਾ"
		},
		vaniText: {
			en: "Sanch barabar tap nahi, jhut barabar pap. Jake hirdai sach hai, take hirdai aap.",
			hi: "साँच बराबर तप नहीं, झूठ बराबर पाप। जाके हिरदै साँच है, ताके हिरदै आप॥",
			pa: "ਸਾਂਚ ਬਰਾਬਰ ਤਪ ਨਹੀਂ, ਝੂਠ ਬਰਾਬਰ ਪਾਪ। ਜਾਕੇ ਹਿਰਦੈ ਸਾਂਚ ਹੈ, ਤਾਕੇ ਹਿਰਦੈ ਆਪ॥"
		},
		bhavarth: {
			en: "Living with honesty and truth keeps the heart fearless and calm, promoting restful sleep and emotional stability.",
			hi: "सत्य और ईमानदारी से जीने वाले व्यक्ति का मन निर्भय और शांत रहता है, जिससे अच्छी नींद और मानसिक स्थिरता मिलती है।",
			pa: "ਸੱਚ ਅਤੇ ਇਮਾਨਦਾਰੀ ਨਾਲ ਜਿਊਣ ਵਾਲੇ ਵਿਅਕਤੀ ਦਾ ਮਨ ਨਿਡਰ ਅਤੇ ਸ਼ਾਂਤ ਰਹਿੰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਚੰਗੀ ਨੀਂਦ ਅਤੇ ਮਾਨਸਿਕ ਸਥਿਰਤਾ ਮਿਲਦੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Honesty prevents the physiological wear-and-tear of deception and guilt.",
			hi: "ईमानदारी से जीने वाले व्यक्ति को हीन भावना या अपराधबोध का सामना नहीं करना पड़ता।",
			pa: "ਸੱਚਾਈ ਨਾਲ ਜਿਊਣ ਵਾਲੇ ਨੂੰ ਮਾਨਸਿਕ ਤਣਾਅ ਨਹੀਂ ਹੁੰਦਾ।"
		}
	},
	{
		id: "vani_21",
		title: {
			en: "21. Humility & Emotional Harmony",
			hi: "२१. अहंकार त्याग और विनम्रता",
			pa: "੨੧. ਨਿਮਰਤਾ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸੰਤੁਲਨ"
		},
		vaniText: {
			en: "Maya taji to kya bhaya, maan taja nahi jay. Man bade munivar gale, maan saban ko khay.",
			hi: "माया तजी तो क्या भया, मान तजा नहिं जाय। मान बड़े मुनिवर गले, मान सबन को खाय॥",
			pa: "ਮਾਇਆ ਤਜੀ ਤੋ ਕਿਆ ਭਇਆ, ਮਾਣ ਤਜਾ ਨਹਿਂ ਜਾਇ। ਮਾਣ ਬੜੇ ਮੁਨੀਵਰ ਗਲੇ, ਮਾਣ ਸਭਨ ਕੋ ਖਾਇ॥"
		},
		bhavarth: {
			en: "Letting go of pride and anger in favor of humility preserves inner tranquility and emotional harmony.",
			hi: "अहंकार और क्रोध को त्यागकर विनम्रता अपनाने से मानसिक शांति और भावनात्मक संतुलन बना रहता है।",
			pa: "ਹੰਕਾਰ ਅਤੇ ਕ੍ਰੋਧ ਤਿਆਗ ਕੇ ਨਿਮਰਤਾ ਅਪਣਾਉਣ ਨਾਲ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸੰਤੁਲਨ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Humility prevents chronic nervous tension caused by social ego defense.",
			hi: "विनम्र स्वभाव रखने से मस्तिष्क में अनावश्यक क्रोध और ईर्ष्या के आवेग नहीं उठते।",
			pa: "ਨਿਮਰਤਾ ਮਨ ਨੂੰ ਸ਼ਾਂਤ ਅਤੇ ਤਣਾਅ ਮੁਕਤ ਰੱਖਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_22",
		title: {
			en: "22. Preciousness of Human Life",
			hi: "२२. मानव शरीर की अमूल्यता",
			pa: "੨੨. ਮਨੁੱਖੀ ਜੀਵਨ ਦੀ ਅਨਮੋਲਤਾ"
		},
		vaniText: {
			en: "Pani kera budbuda, as manus ki jaat. Dekhat hi chhip jayega, jyo tara parbhat.",
			hi: "पानी केरा बुदबुदा, अस मानुस की जात। देखत ही छिप जाएगा, ज्यों तारा परभात॥",
			pa: "ਪਾਣੀ ਕੇਰਾ ਬੁਦਬੁਦਾ, ਅਸ ਮਾਨੁਸ ਕੀ ਜਾਤ। ਦੇਖਤ ਹੀ ਛਿਪ ਜਾਏਗਾ, ਜਿਉਂ ਤਾਰਾ ਪਰਭਾਤ॥"
		},
		bhavarth: {
			en: "Human life is precious and fleeting like a water bubble; honor your body with mindful care and Satyanaam remembrance.",
			hi: "यह मानव शरीर अत्यंत अमूल्य है; इसे व्यर्थ की बुरी आदतों में नष्ट न कर इसकी उचित देखभाल और सत्यनाम सुमिरन में लगाना चाहिए।",
			pa: "ਇਹ ਮਨੁੱਖੀ ਸਰੀਰ ਬਹੁਤ ਅਨਮੋਲ ਹੈ; ਇਸ ਨੂੰ ਵਿਅਰਥ ਦੀਆਂ ਬੁਰੀਆਂ ਆਦਤਾਂ ਵਿੱਚ ਨਸ਼ਟ ਨਾ ਕਰਕੇ ਇਸ ਦੀ ਉਚਿਤ ਦੇਖਭਾਲ ਅਤੇ ਸਤਯਨਾਮ ਸਿਮਰਨ ਵਿੱਚ ਲਗਾਉਣਾ ਚਾਹੀਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Treating the body as a sacred temple encourages clean, disease-preventive habits.",
			hi: "शरीर को मंदिर मानकर इसकी देखभाल करने से दीर्घायु प्राप्त होती है।",
			pa: "ਸਰੀਰ ਦੀ ਸੱਚੀ ਸੇਵਾ ਅਤੇ ਦੇਖਭਾਲ ਹੀ ਸਭ ਤੋਂ ਵੱਡਾ ਧਰਮ ਹੈ।"
		}
	},
	{
		id: "vani_23",
		title: {
			en: "23. Selfless Care & Devotion",
			hi: "२३. निस्वार्थ सेवा और समर्पण",
			pa: "੨੩. ਨਿਸਵਾਰਥ ਸੇਵਾ ਅਤੇ ਸਮਰਪਣ"
		},
		vaniText: {
			en: "Jab lag bhagati sakam hai, tab lag nishfal sev. Kahen Kabir vah kyu milai, nihkami nij dev.",
			hi: "जब लग भगति सकाम है, तब लग निष्फल सेव। कहैं कबीर वह क्यों मिलै, निःकामी निज देव॥",
			pa: "ਜਬ ਲਗ ਭਗਤੀ ਸਕਾਮ ਹੈ, ਤਬ ਲਗ ਨਿਸ਼ਫਲ ਸੇਵ। ਕਹੈਂ ਕਬੀਰ ਵਹ ਕਿਉਂ ਮਿਲੈ, ਨਿਹਕਾਮੀ ਨਿਜ ਦੇਵ॥"
		},
		bhavarth: {
			en: "Selfless care and service without expectation bring deep spiritual fulfillment and peace of mind.",
			hi: "निस्वार्थ भाव से की गई सेवा और देखभाल मन को गहरा आत्मिक संतोष प्रदान करती है।",
			pa: "ਨਿਸਵਾਰਥ ਭਾਵ ਨਾਲ ਕੀਤੀ ਗਈ ਸੇਵਾ ਅਤੇ ਦੇਖਭਾਲ ਮਨ ਨੂੰ ਡੂੰਘਾ ਆਤਮਿਕ ਸੰਤੋਖ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Selfless giving activates neural pathways linked to joy and immune robustness.",
			hi: "निस्वार्थ सेवा से मन में परोपकार की संतुष्टि और मानसिक प्रसन्नता बढ़ती है।",
			pa: "ਨਿਸਵਾਰਥ ਭਾਵਨਾ ਨਾਲ ਕੀਤੀ ਸੇਵਾ ਮਨ ਨੂੰ ਖੁਸ਼ੀ ਦਿੰਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_24",
		title: {
			en: "24. Inner Mirror & Clarity",
			hi: "२४. हृदय भीतर आरसी (आत्म-दर्शन)",
			pa: "੨੪. ਹਿਰਦੇ ਦੀ ਸਾਫ਼ ਆਰਸੀ"
		},
		vaniText: {
			en: "Hriday bhitar arasi, mukh dekha nahi jay. Mukh to tab hi dekhiye, jab man ki duvidha jay.",
			hi: "हृदय भीतर आरसी, मुख देखा नहिं जाय। मुख तो तब ही देखिये, जब मन की दुविधा जाय॥",
			pa: "ਹਿਰਦੇ ਭੀਤਰ ਆਰਸੀ, ਮੁਖ ਦੇਖਾ ਨਹਿਂ ਜਾਇ। ਮੁਖ ਤੋ ਤਬ ਹੀ ਦੇਖੀਏ, ਜਬ ਮਨ ਕੀ ਦੁਵਿਧਾ ਜਾਇ॥"
		},
		bhavarth: {
			en: "The heart is like a mirror; when inner doubt clears, true self-awareness and wise health choices become clear.",
			hi: "मन की दुविधा और भ्रम मिटने पर ही व्यक्ति को अपने स्वास्थ्य और जीवन के सही निर्णय स्पष्ट दिखाई देते हैं।",
			pa: "ਮਨ ਦੀ ਦੁਵਿਧਾ ਅਤੇ ਭਰਮ ਮਿਟਣ 'ਤੇ ਹੀ ਵਿਅਕਤੀ ਨੂੰ ਆਪਣੀ ਸਿਹਤ ਅਤੇ ਜੀਵਨ ਦੇ ਸਹੀ ਫੈਸਲੇ ਸਪੱਸ਼ਟ ਦਿਖਾਈ ਦਿੰਦੇ ਹਨ।"
		},
		healthWisdom: {
			en: "Resolving mental confusion empowers clear adherence to therapeutic wellness routines.",
			hi: "मानसिक दुविधा के हटने से स्वास्थ्य नियमों का सही पालन सुनिश्चित होता है।",
			pa: "ਮਾਨਸਿਕ ਉਲਝਣਾਂ ਦੂਰ ਹੋਣ ਨਾਲ ਜੀਵਨ ਸੌਖਾ ਹੁੰਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_25",
		title: {
			en: "25. Harmony with Natural Elements",
			hi: "२५. प्राकृतिक तत्वों के साथ सामंजस्य",
			pa: "੨੫. ਕੁਦਰਤੀ ਤੱਤਾਂ ਨਾਲ ਤਾਲਮੇਲ"
		},
		vaniText: {
			en: "Mati kahe kumhar se, tu kya raunde moy. Ek din aisa ayega, main raundungi toy.",
			hi: "माटी कहे कुम्हार से, तू क्या रौंदे मोय। एक दिन ऐसा आएगा, मैं रौंदूंगी तोय॥",
			pa: "ਮਾਟੀ ਕਹੇ ਕੁਮ੍ਹਾਰ ਸੇ, ਤੂ ਕਿਆ ਰੌਂਦੇ ਮੋਇ। ਏਕ ਦਿਨ ਐਸਾ ਆਏਗਾ, ਮੈਂ ਰੌਂਦੂੰਗੀ ਤੋਇ॥"
		},
		bhavarth: {
			en: "Our body is composed of the five natural elements; living in harmony with nature is the foundation of vitality.",
			hi: "हमारा शरीर पंचतत्वों से बना है; प्रकृति के नियमों के अनुकूल चलना ही स्वस्थ रहने का सर्वोत्तम मार्ग है।",
			pa: "ਸਾਡਾ ਸਰੀਰ ਪੰਜ ਤੱਤਾਂ ਦਾ ਬਣਿਆ ਹੈ; ਕੁਦਰਤ ਦੇ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਚੱਲਣਾ ਹੀ ਸਿਹਤਮੰਦ ਰਹਿਣ ਦਾ ਸਭ ਤੋਂ ਉੱਤਮ ਮਾਰਗ ਹੈ।"
		},
		healthWisdom: {
			en: "Natural remedies (like biochemic salts and pure water) work in synergy with the body’s elemental composition.",
			hi: "प्राकृतिक लवण और शुद्ध जल शरीर के पांचों तत्वों के साथ सामंजस्य बिठाकर कार्य करते हैं।",
			pa: "ਕੁਦਰਤੀ ਤੱਤਾਂ ਅਤੇ ਲੂਣਾਂ ਦਾ ਸੇਵਨ ਸਰੀਰ ਨੂੰ ਤੰਦਰੁਸਤ ਰੱਖਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_26",
		title: {
			en: "26. Universal Well-Being & Goodwill",
			hi: "२६. सबकी खैर और सद्भावना",
			pa: "੨੬. ਸਭ ਦੀ ਖ਼ੈਰ ਅਤੇ ਭਲਾਈ"
		},
		vaniText: {
			en: "Kabira khada bazar me, mange sabki khair. Na kahu se dosti, na kahu se bair.",
			hi: "कबीरा खड़ा बाजार में, मांगे सबकी खैर। ना काहू से दोस्ती, ना काहू से बैर॥",
			pa: "ਕਬੀਰਾ ਖੜਾ ਬਾਜ਼ਾਰ ਮੇਂ, ਮਾਂਗੇ ਸਭ ਕੀ ਖੈਰ। ਨਾ ਕਾਹੂ ਸੇ ਦੋਸਤੀ, ਨਾ ਕਾਹੂ ਸੇ ਬੈਰ॥"
		},
		bhavarth: {
			en: "Wishing well-being for all and holding enmity toward none keeps the heart open, calm, and free of stress.",
			hi: "सबके कल्याण की कामना करना और किसी से बैर न रखना हृदय को विशाल और तनावमुक्त रखता है।",
			pa: "ਸਭ ਦੇ ਭਲੇ ਦੀ ਕਾਮਨਾ ਕਰਨਾ ਅਤੇ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਾ ਰੱਖਣਾ ਦਿਲ ਨੂੰ ਵਿਸ਼ਾਲ ਅਤੇ ਤਣਾਅ-ਮੁਕਤ ਰੱਖਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "A grudge-free heart maintains healthy cardiovascular function and low blood pressure.",
			hi: "द्वेष-मुक्त मन रक्त संचार को सुचारू रखता है और हृदय रोग की संभावना घटाता है।",
			pa: "ਦੁਸ਼ਮਣੀ ਅਤੇ ਰੰਜਿਸ਼ ਤੋਂ ਮੁਕਤ ਮਨ ਸਿਹਤ ਲਈ ਵਰਦਾਨ ਹੈ।"
		}
	},
	{
		id: "vani_27",
		title: {
			en: "27. Kindness & Forgiveness",
			hi: "२७. दया, क्षमा और शांति",
			pa: "੨੭. ਦਇਆ, ਖਿਮਾ ਅਤੇ ਸ਼ਾਂਤੀ"
		},
		vaniText: {
			en: "Jaha daya tahan dharm hai, jaha lobh tahan pap. Jaha krodh tahan kal hai, jaha ksama tahan aap.",
			hi: "जहां दया तहां धर्म है, जहां लोभ तहां पाप। जहां क्रोध तहां काल है, जहां क्षमा तहां आप॥",
			pa: "ਜਹਾਂ ਦਇਆ ਤਹਾਂ ਧਰਮ ਹੈ, ਜਹਾਂ ਲੋਭ ਤਹਾਂ ਪਾਪ। ਜਹਾਂ ਕ੍ਰੋਧ ਤਹਾਂ ਕਾਲ ਹੈ, ਜਹਾਂ ਖਿਮਾ ਤਹਾਂ ਆਪ॥"
		},
		bhavarth: {
			en: "Anger depletes vital energy, whereas forgiveness and compassion bring coolness, healing, and inner peace.",
			hi: "क्रोध से शरीर की ऊर्जा नष्ट होती है, जबकि क्षमा और दया से मन में शीतलता और शांति का वास होता है।",
			pa: "ਕ੍ਰੋਧ ਨਾਲ ਸਰੀਰ ਦੀ ਊਰਜਾ ਨਸ਼ਟ ਹੁੰਦੀ ਹੈ, ਜਦਕਿ ਖਿਮਾ ਅਤੇ ਦਇਆ ਨਾਲ ਮਨ ਵਿੱਚ ਸ਼ੀਤਲਤਾ ਅਤੇ ਸ਼ਾਂਤੀ ਦਾ ਵਾਸ ਹੁੰਦਾ ਹੈ।"
		},
		healthWisdom: {
			en: "Releasing anger reduces adrenaline surges and protects the nervous system.",
			hi: "क्रोध पर नियंत्रण रखने से मानसिक संतुलन और स्नायु तंत्र की ऊर्जा सुरक्षित रहती है।",
			pa: "ਕ੍ਰੋਧ ਉੱਤੇ ਕਾਬੂ ਰੱਖਣ ਨਾਲ ਸਰੀਰਕ ਊਰਜਾ ਬਚਦੀ ਹੈ।"
		}
	},
	{
		id: "vani_28",
		title: {
			en: "28. Essence of Holistic Wisdom",
			hi: "२८. सार-ग्रहण और विवेक",
			pa: "੨੮. ਸਾਰ-ਗ੍ਰਹਿਣ ਅਤੇ ਵਿਵੇਕ"
		},
		vaniText: {
			en: "Sadhu aisa chaiye, jesa sup subhay. Sar-sar ko gahi rahai, thotha dei uday.",
			hi: "साधु ऐसा चाहिए, जैसा सूप सुभाय। सार-सार को गहि रहै, थोथा देई उड़ाय॥",
			pa: "ਸਾਧੂ ਐਸਾ ਚਾਹੀਏ, ਜੈਸਾ ਸੂਪ ਸੁਭਾਇ। ਸਾਰ-ਸਾਰ ਕੋ ਗਹਿ ਰਹੈ, ਥੋਥਾ ਦੇਈ ਉਡਾਇ॥"
		},
		bhavarth: {
			en: "Absorb what is nourishing and wholesome for body and mind, and let go of unnecessary worries.",
			hi: "जीवन में केवल उपयोगी और स्वास्थ्यवर्धक बातों को ग्रहण करें और व्यर्थ की चिंताओं को त्याग दें।",
			pa: "ਜੀਵਨ ਵਿੱਚ ਕੇਵਲ ਉਪਯੋਗੀ ਅਤੇ ਸਿਹਤਵਰਧਕ ਗੱਲਾਂ ਨੂੰ ਗ੍ਰਹਿਣ ਕਰੋ ਅਤੇ ਵਿਅਰਥ ਦੀਆਂ ਚਿੰਤਾਵਾਂ ਨੂੰ ਤਿਆਗ ਦਿਓ।"
		},
		healthWisdom: {
			en: "Focusing on constructive health habits drives long-term vitality.",
			hi: "सकारात्मक स्वास्थ्य आदतों पर ध्यान केंद्रित करने से दीर्घकालिक आरोग्य मिलता है।",
			pa: "ਚੰਗੀਆਂ ਸਿਹਤ ਆਦਤਾਂ ਹੀ ਲੰਬੀ ਉਮਰ ਦੀ ਕੁੰਜੀ ਹਨ।"
		}
	},
	{
		id: "vani_29",
		title: {
			en: "29. Gentle Discipline & Refinement",
			hi: "२९. अनुशासन और व्यक्तित्व परिमार्जन",
			pa: "੨੯. ਅਨੁਸ਼ਾਸਨ ਅਤੇ ਸਖ਼ਸ਼ੀਅਤ ਨਿਖਾਰ"
		},
		vaniText: {
			en: "Guru kumhar sish kumbh hai, gadhi-gadhi kadhai khot. Antar hath sahar dai, bahar bahai chot.",
			hi: "गुरु कुम्हार सिष कुंभ है, गढ़ि-गढ़ि काढ़ै खोट। अन्तर हाथ सहार दै, बाहर बाहै चोट॥",
			pa: "ਗੁਰੂ ਕੁਮ੍ਹਾਰ ਸਿਖ ਕੁੰਭ ਹੈ, ਘੜਿ-ਘੜਿ ਕਾਢੈ ਖੋਟ। ਅੰਤਰ ਹਾਥ ਸਹਾਰ ਦੈ, ਬਾਹਰ ਬਾਹੈ ਚੋਟ॥"
		},
		bhavarth: {
			en: "Discipline paired with compassionate inner support gently shapes strong habits and resilient well-being.",
			hi: "अनुशासन और सही देखभाल से जीवन की कमियाँ दूर होती हैं और व्यक्तित्व निखरता है।",
			pa: "ਅਨੁਸ਼ਾਸਨ ਅਤੇ ਸਹੀ ਦੇਖਭਾਲ ਨਾਲ ਜੀਵਨ ਦੀਆਂ ਕਮੀਆਂ ਦੂਰ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਸ਼ਖ਼ਸੀਅਤ ਨਿਖਰਦੀ ਹੈ।"
		},
		healthWisdom: {
			en: "Consistent health routines build biological resilience against seasonal ailments.",
			hi: "नियमित दिनचर्या का पालन करने से मौसम जनित बीमारियों से सुरक्षा मिलती है।",
			pa: "ਰੋਜ਼ਾਨਾ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਸਰੀਰਕ ਰੋਗਾਂ ਤੋਂ ਬਚਾਅ ਹੁੰਦਾ ਹੈ।"
		}
	},
	{
		id: "vani_30",
		title: {
			en: "30. Steadfast Faith & Lasting Peace",
			hi: "३०. सत्यनाम का आधार और परम शांति",
			pa: "੩੦. ਸਤਯਨਾਮ ਦਾ ਆਸਰਾ ਅਤੇ ਪਰਮ ਸ਼ਾਂਤੀ"
		},
		vaniText: {
			en: "Satyanaam hirdai dharai, mitai bharam sandeh. Saheb bandagi karat hi, nirmal hovai deh.",
			hi: "सत्यनाम हिरदै धरै, मिटै भरम संदेह। साहेब बंदगी करत ही, निर्मल होवै देह॥",
			pa: "ਸਤਯਨਾਮ ਹਿਰਦੈ ਧਰੈ, ਮਿਟੈ ਭਰਮ ਸੰਦੇਹ। ਸਾਹੇਬ ਬੰਦਗੀ ਕਰਤ ਹੀ, ਨਿਰਮਲ ਹੋਵੈ ਦੇਹ॥"
		},
		bhavarth: {
			en: "Holding Satyanaam in the heart dispels doubt and fear, purifying both mind and body with lasting peace.",
			hi: "हृदय में सत्यनाम का सुमिरन और सात्विक जीवनशैली रखने से संदेह मिटता है तथा तन-मन निर्मल और स्वस्थ रहते हैं।",
			pa: "ਹਿਰਦੇ ਵਿੱਚ ਸਤਯਨਾਮ ਦਾ ਸਿਮਰਨ ਅਤੇ ਸਾਤਵਿਕ ਜੀਵਨਸ਼ੈਲੀ ਰੱਖਣ ਨਾਲ ਸੰਦੇਹ ਮਿਟਦਾ ਹੈ ਅਤੇ ਤਨ-ਮਨ ਨਿਰਮਲ ਤੇ ਸਿਹਤਮੰਦ ਰਹਿੰਦੇ ਹਨ।"
		},
		healthWisdom: {
			en: "Deep faith and meditative tranquility harmonize all biochemic processes within the human system.",
			hi: "गहरे विश्वास और आंतरिक ध्यान से शरीर की समस्त जैविक प्रक्रियाएं संतुलित होती हैं।",
			pa: "ਅਟੁੱਟ ਵਿਸ਼ਵਾਸ ਅਤੇ ਸਿਮਰਨ ਨਾਲ ਸਰੀਰਕ ਅਤੇ ਮਾਨਸਿਕ ਅਰੋਗਤਾ ਪ੍ਰਾਪਤ ਹੁੰਦੀ ਹੈ।"
		}
	}
];
var VaultAmritvani = ({ lang, playChime }) => {
	const [vanis, setVanis] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("biochem_custom_vanis_v2");
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed) && parsed.length > 0) return [...DAILY_AMRITVANI_30, ...parsed];
			}
		} catch {}
		return DAILY_AMRITVANI_30;
	});
	const [activeVaniIndex, setActiveVaniIndex] = (0, import_react.useState)(0);
	const [showAllLibrary, setShowAllLibrary] = (0, import_react.useState)(false);
	const [speakingVaniId, setSpeakingVaniId] = (0, import_react.useState)(null);
	const handleToggleSpeakVani = (item) => {
		if (speakingVaniId === item.id) {
			stopTts();
			setSpeakingVaniId(null);
			return;
		}
		const text = `${item.vaniText[lang]} ${item.bhavarth[lang]} ${item.healthWisdom[lang]}`;
		setSpeakingVaniId(item.id);
		if (!speakText(text, lang, {
			rate: lang === "en" ? .88 : .82,
			onEnd: () => setSpeakingVaniId(null),
			onError: () => setSpeakingVaniId(null)
		})) setSpeakingVaniId(null);
	};
	const [reminderEnabled, setReminderEnabled] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("biochem_amritvani_reminder") === "true";
		} catch {
			return false;
		}
	});
	const [reminderTime, setReminderTime] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("biochem_amritvani_reminder_time") || "06:00";
		} catch {
			return "06:00";
		}
	});
	const [isAudioPlaying, setIsAudioPlaying] = (0, import_react.useState)(false);
	const [audioVolume, setAudioVolume] = (0, import_react.useState)(.25);
	const isAudioPlayingRef = (0, import_react.useRef)(false);
	const audioCtxRef = (0, import_react.useRef)(null);
	const oscillatorNodeRef = (0, import_react.useRef)(null);
	const harmonicOscRef = (0, import_react.useRef)(null);
	const gainNodeRef = (0, import_react.useRef)(null);
	const chimeIntervalRef = (0, import_react.useRef)(null);
	const speechIntervalRef = (0, import_react.useRef)(null);
	const [showAddModal, setShowAddModal] = (0, import_react.useState)(false);
	const [customTitle, setCustomTitle] = (0, import_react.useState)("");
	const [customText, setCustomText] = (0, import_react.useState)("");
	const [customBhavarth, setCustomBhavarth] = (0, import_react.useState)("");
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const [previewNotification, setPreviewNotification] = (0, import_react.useState)(null);
	const [shareCardVani, setShareCardVani] = (0, import_react.useState)(null);
	const [cardTheme, setCardTheme] = (0, import_react.useState)("cream");
	const [cardDataUrl, setCardDataUrl] = (0, import_react.useState)(null);
	const [isGeneratingCard, setIsGeneratingCard] = (0, import_react.useState)(false);
	const shareCanvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const computeDailyIndex = () => {
			const now = /* @__PURE__ */ new Date();
			const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
			const dayCount = Math.floor(startOfDay / 864e5);
			return Math.abs(dayCount) % vanis.length;
		};
		setActiveVaniIndex(computeDailyIndex());
		const now = /* @__PURE__ */ new Date();
		const msUntilMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime() + 100;
		const timer = setTimeout(() => {
			setActiveVaniIndex(computeDailyIndex());
		}, msUntilMidnight);
		return () => clearTimeout(timer);
	}, [vanis.length]);
	(0, import_react.useEffect)(() => {
		return () => {
			isAudioPlayingRef.current = false;
			if (chimeIntervalRef.current) {
				clearInterval(chimeIntervalRef.current);
				chimeIntervalRef.current = null;
			}
			if (speechIntervalRef.current) {
				clearInterval(speechIntervalRef.current);
				speechIntervalRef.current = null;
			}
			try {
				oscillatorNodeRef.current?.stop();
				harmonicOscRef.current?.stop();
				audioCtxRef.current?.close();
				audioCtxRef.current = null;
			} catch {}
			if (typeof window !== "undefined" && "speechSynthesis" in window) try {
				window.speechSynthesis.cancel();
			} catch {}
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!reminderEnabled) return;
		const checkReminderTime = () => {
			const now = /* @__PURE__ */ new Date();
			const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
			const currentHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
			const firedKey = `${dateKey} ${currentHHMM}`;
			if (currentHHMM === reminderTime) {
				try {
					if (localStorage.getItem("biochemic_amritvani_last_fired") === firedKey) return;
					localStorage.setItem("biochemic_amritvani_last_fired", firedKey);
				} catch {}
				triggerNotificationPreview(true);
			}
		};
		const interval = setInterval(checkReminderTime, 25e3);
		return () => clearInterval(interval);
	}, [
		reminderEnabled,
		reminderTime,
		activeVaniIndex,
		lang
	]);
	const handleReminderTimeChange = (newTime) => {
		if (!newTime) return;
		setReminderTime(newTime);
		try {
			localStorage.setItem("biochemic_amritvani_reminder_time", newTime);
		} catch {}
	};
	const toggleReminder = async () => {
		const next = !reminderEnabled;
		setReminderEnabled(next);
		try {
			localStorage.setItem("biochem_amritvani_reminder", String(next));
		} catch {}
		if (next && typeof window !== "undefined" && "Notification" in window) try {
			if (await Notification.requestPermission() === "granted") showToast(lang === "hi" ? `🔔 दैनिक ${reminderTime} अमृतवाणी रिमाइंडर सक्रिय हो गया है!` : lang === "pa" ? `🔔 ਰੋਜ਼ਾਨਾ ${reminderTime} ਰੀਮਾਈਂਡਰ ਚਾਲੂ ਹੋ ਗਿਆ ਹੈ!` : `🔔 Daily ${reminderTime} Amritvani reminder enabled!`);
			else showToast(lang === "hi" ? "ऐप के भीतर दैनिक स्मरण सक्रिय है (ब्राउज़र सूचना अनुमति बंद है)।" : lang === "pa" ? "ਐਪ ਅੰਦਰ ਰੀਮਾਈਂਡਰ ਚਾਲੂ ਹੈ।" : "In-app reminder active (browser notifications blocked).");
		} catch {}
		playChime?.();
	};
	const triggerNotificationPreview = async (isScheduled = false) => {
		const activeItem = vanis[activeVaniIndex] || vanis[0];
		const title = lang === "pa" ? "॥ ਸਤਯਨਾਮ ॥ ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ — Biochemic Veda" : "॥ सत्यनाम ॥ आज की अमृतवाणी — Biochemic Veda";
		const closing = lang === "pa" ? "।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।" : lang === "en" ? "|| Saheb Bandagi Saheb ||" : "।। साहेब बंदगी साहेब ।।";
		const body = `${activeItem.vaniText[lang]}\n\n${closing}`;
		if (!isScheduled) playSoft528Chime();
		if (typeof window !== "undefined" && "serviceWorker" in navigator) try {
			const reg = await navigator.serviceWorker.ready;
			if (reg && reg.showNotification && typeof Notification !== "undefined" && Notification.permission === "granted") {
				await reg.showNotification(title, {
					body,
					icon: "/pwa-192x192.png",
					badge: "/pwa-192x192.png"
				});
				setPreviewNotification({
					title,
					body
				});
				if (!isScheduled) showToast(lang === "hi" ? "🔔 टेस्ट नोटिफिकेशन भेज दिया गया है!" : lang === "pa" ? "🔔 ਟੈਸਟ ਨੋਟੀਫਿਕੇਸ਼ਨ ਭੇਜ ਦਿੱਤਾ ਗਿਆ ਹੈ!" : "🔔 Test notification sent!");
				return;
			}
		} catch {}
		if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") try {
			new Notification(title, {
				body,
				icon: "/pwa-192x192.png"
			});
		} catch {}
		setPreviewNotification({
			title,
			body
		});
	};
	const playSoft528Chime = (targetCtx) => {
		try {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtx) return;
			const ctx = targetCtx || new AudioCtx();
			const now = ctx.currentTime;
			const bell = ctx.createOscillator();
			const bellGain = ctx.createGain();
			bell.type = "sine";
			bell.frequency.setValueAtTime(528, now);
			bellGain.gain.setValueAtTime(1e-4, now);
			bellGain.gain.exponentialRampToValueAtTime(Math.min(.18, audioVolume * .65), now + .04);
			bellGain.gain.exponentialRampToValueAtTime(1e-4, now + 3.2);
			bell.connect(bellGain);
			bellGain.connect(ctx.destination);
			bell.start(now);
			bell.stop(now + 3.3);
			if (!targetCtx) setTimeout(() => {
				ctx.close().catch(() => {});
			}, 3500);
		} catch {}
	};
	const toggleSatyanaamAudio = () => {
		if (isAudioPlayingRef.current) stopSatyanaamAudio();
		else startSatyanaamAudio();
	};
	const startSatyanaamAudio = () => {
		try {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtx) return;
			const ctx = new AudioCtx();
			audioCtxRef.current = ctx;
			const masterGain = ctx.createGain();
			masterGain.gain.setValueAtTime(1e-4, ctx.currentTime);
			masterGain.gain.exponentialRampToValueAtTime(Math.max(.04, audioVolume * .45), ctx.currentTime + 1.6);
			const filter = ctx.createBiquadFilter();
			filter.type = "lowpass";
			filter.frequency.setValueAtTime(920, ctx.currentTime);
			filter.connect(masterGain);
			masterGain.connect(ctx.destination);
			const osc528 = ctx.createOscillator();
			osc528.type = "sine";
			osc528.frequency.setValueAtTime(528, ctx.currentTime);
			const g528 = ctx.createGain();
			g528.gain.setValueAtTime(.32, ctx.currentTime);
			osc528.connect(g528);
			g528.connect(filter);
			const drone = ctx.createOscillator();
			drone.type = "triangle";
			drone.frequency.setValueAtTime(277.18, ctx.currentTime);
			const gDrone = ctx.createGain();
			gDrone.gain.setValueAtTime(.28, ctx.currentTime);
			drone.connect(gDrone);
			gDrone.connect(filter);
			osc528.start();
			drone.start();
			oscillatorNodeRef.current = osc528;
			harmonicOscRef.current = drone;
			gainNodeRef.current = masterGain;
			isAudioPlayingRef.current = true;
			setIsAudioPlaying(true);
			playSoft528Chime(ctx);
			chimeIntervalRef.current = setInterval(() => {
				if (isAudioPlayingRef.current && audioCtxRef.current) playSoft528Chime(audioCtxRef.current);
			}, 18e3);
			if (typeof window !== "undefined" && "speechSynthesis" in window) {
				const speakSatyanaam = () => {
					if (!isAudioPlayingRef.current) return;
					try {
						window.speechSynthesis.cancel();
						const utterance = new SpeechSynthesisUtterance(lang === "pa" ? "ਸਤਯਨਾਮ... ਸਤਯਨਾਮ..." : "सत्यनाम... सत्यनाम...");
						utterance.lang = lang === "pa" ? "pa-IN" : "hi-IN";
						utterance.rate = .72;
						utterance.pitch = .9;
						utterance.volume = Math.min(.35, Math.max(.15, audioVolume));
						window.speechSynthesis.speak(utterance);
					} catch {}
				};
				speakSatyanaam();
				speechIntervalRef.current = setInterval(speakSatyanaam, 12e3);
			}
		} catch {}
	};
	const stopSatyanaamAudio = () => {
		isAudioPlayingRef.current = false;
		try {
			if (chimeIntervalRef.current) {
				clearInterval(chimeIntervalRef.current);
				chimeIntervalRef.current = null;
			}
			if (speechIntervalRef.current) {
				clearInterval(speechIntervalRef.current);
				speechIntervalRef.current = null;
			}
			if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
			const ctx = audioCtxRef.current;
			const master = gainNodeRef.current;
			const o1 = oscillatorNodeRef.current;
			const o2 = harmonicOscRef.current;
			if (master && ctx) {
				master.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + .6);
				setTimeout(() => {
					try {
						o1?.stop();
						o2?.stop();
						ctx.close();
					} catch {}
					if (audioCtxRef.current === ctx) audioCtxRef.current = null;
				}, 650);
			} else {
				o1?.stop();
				o2?.stop();
				ctx?.close();
				audioCtxRef.current = null;
			}
		} catch {}
		setIsAudioPlaying(false);
	};
	const handleVolumeChange = (newVol) => {
		setAudioVolume(newVol);
		if (gainNodeRef.current && audioCtxRef.current) gainNodeRef.current.gain.setValueAtTime(Math.max(.03, newVol * .45), audioCtxRef.current.currentTime);
	};
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => {
			setToastMessage(null);
		}, 2800);
	};
	const todayDateString = (/* @__PURE__ */ new Date()).toLocaleDateString(lang === "hi" ? "hi-IN" : lang === "pa" ? "pa-IN" : "en-US", {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric"
	});
	const handleAddCustomVani = (e) => {
		e.preventDefault();
		if (!customTitle.trim() || !customText.trim()) return;
		const newItem = {
			id: `custom_${Date.now()}`,
			title: {
				en: customTitle,
				hi: customTitle,
				pa: customTitle
			},
			vaniText: {
				en: customText,
				hi: customText,
				pa: customText
			},
			bhavarth: {
				en: customBhavarth || "Sacred wisdom for inner health and wellness.",
				hi: customBhavarth || "आंतरिक स्वास्थ्य और आरोग्य के लिए पावन संदेश।",
				pa: customBhavarth || "ਅੰਦਰੂਨੀ ਸਿਹਤ ਅਤੇ ਤੰਦਰੁਸਤੀ ਲਈ ਪਵਿੱਤਰ ਬਚਨ।"
			},
			healthWisdom: {
				en: "Mindful spiritual reflection fosters physical vitality and calmness.",
				hi: "आध्यात्मिक चिंतन से मानसिक शांति और शारीरिक ऊर्जा बढ़ती है।",
				pa: "ਆਤਮਿਕ ਚਿੰਤਨ ਨਾਲ ਮਾਨਸਿਕ ਸਕੂਨ ਅਤੇ ਸਰੀਰਕ ਤੰਦਰੁਸਤੀ ਵਧਦੀ ਹੈ।"
			},
			isCustom: true
		};
		const updated = [...vanis, newItem];
		setVanis(updated);
		try {
			const customOnly = updated.filter((v) => v.isCustom);
			localStorage.setItem("biochem_custom_vanis_v2", JSON.stringify(customOnly));
		} catch {}
		setCustomTitle("");
		setCustomText("");
		setCustomBhavarth("");
		setShowAddModal(false);
		showToast(lang === "hi" ? "✅ नई वाणी सफलतापूर्वक जोड़ दी गई!" : lang === "pa" ? "✅ ਨਵੀਂ ਬਾਣੀ ਜੋੜ ਦਿੱਤੀ ਗਈ!" : "✅ Custom Vani added successfully!");
		playChime?.();
	};
	const activeVani = vanis[activeVaniIndex] || vanis[0];
	(0, import_react.useEffect)(() => {
		if (!shareCardVani) {
			setCardDataUrl(null);
			return;
		}
		let cancelled = false;
		const generateCard = async () => {
			setIsGeneratingCard(true);
			try {
				if (typeof document !== "undefined" && "fonts" in document) await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 650))]);
			} catch {}
			if (cancelled) return;
			const canvas = shareCanvasRef.current || document.createElement("canvas");
			shareCanvasRef.current = canvas;
			const W = 1080;
			const H = 1350;
			canvas.width = W;
			canvas.height = H;
			const ctx = canvas.getContext("2d");
			if (!ctx) {
				setIsGeneratingCard(false);
				return;
			}
			const palette = cardTheme === "cosmic" ? {
				bgInner: "#12334a",
				bgMid: "#0b2038",
				bgOuter: "#061120",
				outerBorder: "#d9a441",
				innerBorder: "rgba(252, 211, 77, 0.45)",
				ornament: "#fbbf24",
				headerText: "#fcd34d",
				subText: "rgba(226, 232, 240, 0.78)",
				titlePillBg: "rgba(251, 191, 36, 0.14)",
				titlePillBorder: "rgba(251, 191, 36, 0.4)",
				titleText: "#fde68a",
				coupletText: "#f8fafc",
				cardBg: "rgba(13, 33, 56, 0.86)",
				cardBorder: "rgba(251, 191, 36, 0.36)",
				cardAccent: "#f59e0b",
				bhavarthLabel: "#fcd34d",
				healthLabel: "#5eead4",
				bodyText: "#e2e8f0",
				cardDivider: "rgba(251, 191, 36, 0.22)",
				footerText: "#fcd34d",
				brandText: "rgba(203, 213, 225, 0.72)",
				shadowColor: "rgba(0, 0, 0, 0.35)"
			} : cardTheme === "pearl" ? {
				bgInner: "#ffffff",
				bgMid: "#f6faf8",
				bgOuter: "#ebf3ef",
				outerBorder: "#0f766e",
				innerBorder: "rgba(180, 132, 46, 0.55)",
				ornament: "#b4842e",
				headerText: "#0f5f58",
				subText: "#475569",
				titlePillBg: "rgba(15, 118, 110, 0.08)",
				titlePillBorder: "rgba(15, 118, 110, 0.28)",
				titleText: "#0f5f58",
				coupletText: "#0f172a",
				cardBg: "rgba(255, 255, 255, 0.94)",
				cardBorder: "rgba(15, 118, 110, 0.25)",
				cardAccent: "#0f766e",
				bhavarthLabel: "#92400e",
				healthLabel: "#0f766e",
				bodyText: "#1e293b",
				cardDivider: "rgba(15, 118, 110, 0.16)",
				footerText: "#0f5f58",
				brandText: "#64748b",
				shadowColor: "rgba(15, 76, 69, 0.08)"
			} : {
				bgInner: "#fffdf7",
				bgMid: "#fbf2df",
				bgOuter: "#f2e0ba",
				outerBorder: "#b47b24",
				innerBorder: "rgba(180, 123, 36, 0.48)",
				ornament: "#b45309",
				headerText: "#8c5508",
				subText: "#5c4b32",
				titlePillBg: "rgba(180, 123, 36, 0.11)",
				titlePillBorder: "rgba(180, 123, 36, 0.36)",
				titleText: "#7c4a07",
				coupletText: "#1c242b",
				cardBg: "rgba(255, 252, 245, 0.94)",
				cardBorder: "rgba(180, 123, 36, 0.38)",
				cardAccent: "#b47b24",
				bhavarthLabel: "#8c5508",
				healthLabel: "#0f6a5e",
				bodyText: "#2c3338",
				cardDivider: "rgba(180, 123, 36, 0.22)",
				footerText: "#8c5508",
				brandText: "#6b5b43",
				shadowColor: "rgba(120, 74, 12, 0.09)"
			};
			const fontStack = lang === "pa" ? "'Noto Serif Gurmukhi', 'Noto Serif Devanagari', Georgia, serif" : lang === "hi" ? "'Noto Serif Devanagari', 'Noto Serif Gurmukhi', Georgia, serif" : "'Cinzel', Georgia, serif";
			const bodyFontStack = lang === "pa" ? "'Noto Serif Gurmukhi', 'Noto Serif Devanagari', Georgia, sans-serif" : lang === "hi" ? "'Noto Serif Devanagari', Georgia, sans-serif" : "Georgia, 'Times New Roman', serif";
			const bgGrad = ctx.createRadialGradient(W / 2, H * .42, 80, W / 2, H / 2, H * .72);
			bgGrad.addColorStop(0, palette.bgInner);
			bgGrad.addColorStop(.58, palette.bgMid);
			bgGrad.addColorStop(1, palette.bgOuter);
			ctx.fillStyle = bgGrad;
			ctx.fillRect(0, 0, W, H);
			ctx.save();
			ctx.translate(W / 2, H * .49);
			ctx.strokeStyle = palette.innerBorder;
			ctx.globalAlpha = cardTheme === "cosmic" ? .1 : .12;
			ctx.lineWidth = 1.5;
			for (const radius of [
				220,
				290,
				360
			]) {
				ctx.beginPath();
				ctx.arc(0, 0, radius, 0, Math.PI * 2);
				ctx.stroke();
			}
			ctx.restore();
			ctx.strokeStyle = palette.outerBorder;
			ctx.lineWidth = 4;
			drawRoundedRectPath(ctx, 44, 44, 992, 1262, 34);
			ctx.stroke();
			ctx.strokeStyle = palette.innerBorder;
			ctx.lineWidth = 2;
			drawRoundedRectPath(ctx, 60, 60, 960, 1230, 24);
			ctx.stroke();
			const corners = [
				[60, 60],
				[1020, 60],
				[60, 1290],
				[1020, 1290]
			];
			ctx.fillStyle = palette.ornament;
			for (const [cx, cy] of corners) {
				ctx.beginPath();
				ctx.moveTo(cx, cy - 8);
				ctx.lineTo(cx + 8, cy);
				ctx.lineTo(cx, cy + 8);
				ctx.lineTo(cx - 8, cy);
				ctx.closePath();
				ctx.fill();
			}
			const headerCenterY = 136;
			const headerText = lang === "pa" ? "।। ਸਤਯਨਾਮ ।।" : lang === "en" ? "|| Satyanaam ||" : "।। सत्यनाम ।।";
			const headerSub = lang === "pa" ? "ਸਤਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਵਾਣੀ · ਸਿਹਤ ਬੋਧ" : lang === "en" ? "Satguru Kabir Amritvani · Health Wisdom" : "सतगुरु कबीर अमृतवाणी · स्वास्थ्य बोध";
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.font = `700 44px ${fontStack}`;
			ctx.fillStyle = palette.headerText;
			ctx.fillText(headerText, W / 2, headerCenterY);
			const headerWidth = ctx.measureText(headerText).width;
			const roseSize = 52;
			const roseOffset = headerWidth / 2 + 46;
			drawRoseEmblemOnCanvas(ctx, W / 2 - roseOffset, 134, roseSize);
			drawRoseEmblemOnCanvas(ctx, W / 2 + roseOffset, 134, roseSize);
			ctx.font = `600 22px ${bodyFontStack}`;
			ctx.fillStyle = palette.subText;
			ctx.fillText(headerSub, W / 2, 188);
			const headerBottomY = 224;
			ctx.strokeStyle = palette.innerBorder;
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.moveTo(150, headerBottomY);
			ctx.lineTo(930, headerBottomY);
			ctx.stroke();
			const footerTopY = 1136;
			ctx.strokeStyle = palette.innerBorder;
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.moveTo(150, footerTopY);
			ctx.lineTo(930, footerTopY);
			ctx.stroke();
			const footerCenterY = 1202;
			const footerText = lang === "pa" ? "।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।" : lang === "en" ? "|| Saheb Bandagi Saheb ||" : "।। साहेब बंदगी साहेब ।।";
			const brandCaption = lang === "pa" ? "Biochemic Veda · ਜੈਵਿਕ ਚਿਕਿਤਸਾ ਵੇਦ" : lang === "en" ? "Biochemic Veda · Holistic Tissue Salt Wisdom" : "Biochemic Veda · जैव-चिकित्सा वेद";
			ctx.font = `700 38px ${fontStack}`;
			ctx.fillStyle = palette.footerText;
			ctx.fillText(footerText, W / 2, footerCenterY);
			const footerWidth = ctx.measureText(footerText).width;
			const lotusSize = 54;
			const lotusOffset = footerWidth / 2 + 48;
			drawLotusBandagiOnCanvas(ctx, W / 2 - lotusOffset, 1200, lotusSize);
			drawLotusBandagiOnCanvas(ctx, W / 2 + lotusOffset, 1200, lotusSize);
			ctx.font = `500 19px ${bodyFontStack}`;
			ctx.fillStyle = palette.brandText;
			ctx.fillText(brandCaption, W / 2, 1252);
			const availableTop = 250;
			const availableHeight = 860;
			const { item, dayNum } = shareCardVani;
			const cleanCouplet = `“${stripPlainShareEmojis(item.vaniText[lang])}”`;
			const cleanBhavarth = stripPlainShareEmojis(item.bhavarth[lang]);
			const cleanHealth = item.healthWisdom ? stripPlainShareEmojis(item.healthWisdom[lang]) : "";
			const pillLabel = lang === "pa" ? `ਅੰਮ੍ਰਿਤਵਾਣੀ · ਦਿਨ ${dayNum}` : lang === "en" ? `AMRITVANI · DAY ${dayNum}` : `अमृतवाणी · दिन ${dayNum}`;
			const bhavarthHeading = lang === "pa" ? "ਭਾਵ-ਅਰਥ" : lang === "en" ? "INNER MEANING (BHAVARTH)" : "भावार्थ";
			const healthHeading = lang === "pa" ? "ਸਿਹਤ ਬੋਧ" : lang === "en" ? "HEALTH INSIGHT" : "स्वास्थ्य बोध";
			const cardX = 108;
			const cardW = 864;
			const cardTextMaxW = 768;
			const coupletMaxW = 900;
			const computeMetrics = (scale) => {
				const coupletFontSize = Math.round((lang === "en" ? 42 : 46) * scale);
				const coupletLineH = Math.round(coupletFontSize * 1.5);
				ctx.font = `700 ${coupletFontSize}px ${bodyFontStack}`;
				const coupletLines = wrapCanvasText(ctx, cleanCouplet, coupletMaxW);
				const bodyFontSize = Math.round(27 * scale);
				const bodyLineH = Math.round(bodyFontSize * 1.52);
				const headingFontSize = Math.round(22 * scale);
				ctx.font = `500 ${bodyFontSize}px ${bodyFontStack}`;
				const bhavarthLines = wrapCanvasText(ctx, cleanBhavarth, cardTextMaxW);
				const healthLines = cleanHealth ? wrapCanvasText(ctx, cleanHealth, cardTextMaxW) : [];
				const pillH = Math.round(44 * scale);
				const gapPillToCouplet = Math.round(40 * scale);
				const coupletBlockH = coupletLines.length * coupletLineH;
				const gapCoupletToDivider = Math.round(40 * scale);
				const dividerH = 18;
				const gapDividerToCard = Math.round(40 * scale);
				const cardPadY = Math.round(40 * scale);
				const headingLineH = Math.round(headingFontSize * 1.45);
				const sectionGap = Math.round(28 * scale);
				let cardInnerH = headingLineH + Math.round(12 * scale) + bhavarthLines.length * bodyLineH;
				if (healthLines.length > 0) cardInnerH += sectionGap * 2 + headingLineH + Math.round(12 * scale) + healthLines.length * bodyLineH;
				const cardH = cardPadY * 2 + cardInnerH;
				return {
					coupletFontSize,
					coupletLineH,
					coupletLines,
					bodyFontSize,
					bodyLineH,
					headingFontSize,
					headingLineH,
					bhavarthLines,
					healthLines,
					pillH,
					gapPillToCouplet,
					coupletBlockH,
					gapCoupletToDivider,
					dividerH,
					gapDividerToCard,
					cardPadY,
					sectionGap,
					cardH,
					totalH: pillH + gapPillToCouplet + coupletBlockH + gapCoupletToDivider + dividerH + gapDividerToCard + cardH
				};
			};
			let m = computeMetrics(1);
			if (m.totalH > availableHeight) m = computeMetrics(Math.max(.76, 844 / m.totalH));
			let cursorY = availableTop + Math.max(0, (availableHeight - m.totalH) / 2);
			ctx.font = `700 20px ${bodyFontStack}`;
			const pillW = Math.min(784, ctx.measureText(pillLabel).width + 58);
			ctx.fillStyle = palette.titlePillBg;
			ctx.strokeStyle = palette.titlePillBorder;
			ctx.lineWidth = 1.5;
			drawRoundedRectPath(ctx, W / 2 - pillW / 2, cursorY, pillW, m.pillH, m.pillH / 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = palette.titleText;
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillText(pillLabel, W / 2, cursorY + m.pillH / 2 + 1);
			cursorY += m.pillH + m.gapPillToCouplet;
			ctx.font = `700 ${m.coupletFontSize}px ${bodyFontStack}`;
			ctx.fillStyle = palette.coupletText;
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			for (let i = 0; i < m.coupletLines.length; i++) ctx.fillText(m.coupletLines[i], W / 2, cursorY + i * m.coupletLineH + m.coupletLineH / 2);
			cursorY += m.coupletBlockH + m.gapCoupletToDivider;
			const divCenterY = cursorY + m.dividerH / 2;
			ctx.strokeStyle = palette.ornament;
			ctx.globalAlpha = .65;
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.moveTo(W / 2 - 140, divCenterY);
			ctx.lineTo(W / 2 - 22, divCenterY);
			ctx.moveTo(562, divCenterY);
			ctx.lineTo(680, divCenterY);
			ctx.stroke();
			ctx.fillStyle = palette.ornament;
			ctx.beginPath();
			ctx.moveTo(W / 2, divCenterY - 7);
			ctx.lineTo(547, divCenterY);
			ctx.lineTo(W / 2, divCenterY + 7);
			ctx.lineTo(W / 2 - 7, divCenterY);
			ctx.closePath();
			ctx.fill();
			ctx.globalAlpha = 1;
			cursorY += m.dividerH + m.gapDividerToCard;
			ctx.save();
			ctx.shadowColor = palette.shadowColor;
			ctx.shadowBlur = 24;
			ctx.shadowOffsetY = 8;
			ctx.fillStyle = palette.cardBg;
			drawRoundedRectPath(ctx, cardX, cursorY, cardW, m.cardH, 26);
			ctx.fill();
			ctx.restore();
			ctx.strokeStyle = palette.cardBorder;
			ctx.lineWidth = 2;
			drawRoundedRectPath(ctx, cardX, cursorY, cardW, m.cardH, 26);
			ctx.stroke();
			ctx.fillStyle = palette.cardAccent;
			drawRoundedRectPath(ctx, 128, cursorY + m.cardPadY, 5, m.cardH - m.cardPadY * 2, 3);
			ctx.fill();
			const innerTextX = 162;
			const innerTextMaxW = 762;
			let innerY = cursorY + m.cardPadY;
			ctx.textAlign = "left";
			ctx.textBaseline = "middle";
			ctx.font = `700 ${m.headingFontSize}px ${bodyFontStack}`;
			ctx.fillStyle = palette.bhavarthLabel;
			ctx.fillText(bhavarthHeading, innerTextX, innerY + m.headingLineH / 2);
			innerY += m.headingLineH + Math.round(m.cardPadY * .3);
			ctx.font = `500 ${m.bodyFontSize}px ${bodyFontStack}`;
			ctx.fillStyle = palette.bodyText;
			for (const line of m.bhavarthLines) {
				ctx.fillText(line, innerTextX, innerY + m.bodyLineH / 2, innerTextMaxW);
				innerY += m.bodyLineH;
			}
			if (m.healthLines.length > 0) {
				innerY += m.sectionGap;
				ctx.strokeStyle = palette.cardDivider;
				ctx.lineWidth = 1.5;
				ctx.beginPath();
				ctx.moveTo(innerTextX, innerY);
				ctx.lineTo(924, innerY);
				ctx.stroke();
				innerY += m.sectionGap;
				ctx.font = `700 ${m.headingFontSize}px ${bodyFontStack}`;
				ctx.fillStyle = palette.healthLabel;
				ctx.fillText(healthHeading, innerTextX, innerY + m.headingLineH / 2);
				innerY += m.headingLineH + Math.round(m.cardPadY * .3);
				ctx.font = `500 ${m.bodyFontSize}px ${bodyFontStack}`;
				ctx.fillStyle = palette.bodyText;
				for (const line of m.healthLines) {
					ctx.fillText(line, innerTextX, innerY + m.bodyLineH / 2, innerTextMaxW);
					innerY += m.bodyLineH;
				}
			}
			if (!cancelled) {
				try {
					setCardDataUrl(canvas.toDataURL("image/png"));
				} catch {
					setCardDataUrl(null);
				}
				setIsGeneratingCard(false);
			}
		};
		generateCard();
		return () => {
			cancelled = true;
		};
	}, [
		shareCardVani,
		cardTheme,
		lang
	]);
	const handleDownloadShareCard = () => {
		if (!cardDataUrl || !shareCardVani) return;
		const link = document.createElement("a");
		link.href = cardDataUrl;
		link.download = `Satguru-Kabir-Amritvani-Day-${shareCardVani.dayNum}-${lang}.png`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		showToast(lang === "hi" ? "अमृतवाणी शेयर कार्ड डाउनलोड हो गया!" : lang === "pa" ? "ਅੰਮ੍ਰਿਤਵਾਣੀ ਸ਼ੇਅਰ ਕਾਰਡ ਡਾਊਨਲੋਡ ਹੋ ਗਿਆ!" : "Amritvani share card downloaded!");
		playChime?.();
	};
	const handleShareGeneratedCard = async () => {
		if (!cardDataUrl || !shareCardVani) return;
		const { item, dayNum } = shareCardVani;
		const header = lang === "pa" ? "।। ਸਤਯਨਾਮ ।।" : lang === "en" ? "|| Satyanaam ||" : "।। सत्यनाम ।।";
		const footer = lang === "pa" ? "।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।" : lang === "en" ? "|| Saheb Bandagi Saheb ||" : "।। साहेब बंदगी साहेब ।।";
		const shareText = `${header}\n\n“${stripPlainShareEmojis(item.vaniText[lang])}”\n\n${stripPlainShareEmojis(item.bhavarth[lang])}\n\n${footer}`;
		try {
			const blob = await (await fetch(cardDataUrl)).blob();
			const file = new File([blob], `Amritvani-Day-${dayNum}-${lang}.png`, { type: "image/png" });
			const nav = navigator;
			if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
				await nav.share({
					files: [file],
					title: item.title[lang],
					text: shareText
				});
				return;
			}
		} catch {}
		handleDownloadShareCard();
		try {
			await navigator.clipboard?.writeText(shareText);
		} catch {}
	};
	const labels = {
		en: {
			todayHeader: "Today's Sacred Vani (30-Day Auto-Rotated)",
			browseAll: "Browse All 30 Vanis",
			backToToday: "Back to Today's Vani",
			addCustom: "Add My Vani",
			healthWisdomTitle: "Holistic Health Wisdom & Science",
			modalTitle: "Add Custom Amritvani or Sakhi",
			modalSub: "Automatically framed with Satyanaam and Saheb Bandagi",
			titleLabel: "Title / Index",
			vaniLabel: "Vani / Dohra Text",
			bhavarthLabel: "Bhavarth / Meaning",
			saveBtn: "Save & Include in Rotation",
			cancel: "Cancel",
			reminderLabel: "🔔 Daily 6:00 AM Amritvani Reminder",
			reminderDesc: "Get a daily sacred reminder with Today’s Amritvani verse at 6:00 AM",
			testReminder: "Test 6:00 AM Alert",
			audioToggle: "🪷 528 Hz Satyanaam Resonance",
			playAudio: "Play 528 Hz Dhwani",
			stopAudio: "Pause Dhwani",
			shareCardBtn: "Share Card",
			shareModalTitle: "Amritvani Share Card",
			downloadBtn: "Download PNG",
			shareNowBtn: "Share Card",
			themeCream: "Cream & Gold",
			themeCosmic: "Cosmic Blue",
			themePearl: "Pearl White"
		},
		hi: {
			todayHeader: "आज की अमृतवाणी (30-दिवसीय चक्र)",
			browseAll: "सभी ३० वाणियाँ देखें",
			backToToday: "आज की मुख्य वाणी पर लौटें",
			addCustom: "+ अपनी वाणी जोड़ें",
			healthWisdomTitle: "स्वास्थ्य बोध एवं वैज्ञानिक दृष्टिकोण",
			modalTitle: "अपनी पावन वाणी या साखी जोड़ें",
			modalSub: "सत्यनाम और साहेब बंदगी फ्रेमिंग के साथ",
			titleLabel: "वाणी शीर्षक / नाम",
			vaniLabel: "वाणी / दोहा पाठ",
			bhavarthLabel: "भावार्थ / स्वास्थ्य बोध",
			saveBtn: "सहेजें व रोटेशन में शामिल करें",
			cancel: "रद्द करें",
			reminderLabel: "🔔 सुबह 6:00 AM अमृतवाणी रिमाइंडर",
			reminderDesc: "प्रत्येक सुबह ठीक 6:00 बजे आज की अमृतवाणी का पावन स्मरण प्राप्त करें",
			testReminder: "🔔 टेस्ट रिमाइंडर",
			audioToggle: "🪷 528 Hz सत्यनाम ध्वनि",
			playAudio: "ध्वनि शुरू करें",
			stopAudio: "ध्वनि रोकें",
			shareCardBtn: "शेयर कार्ड",
			shareModalTitle: "अमृतवाणी शेयर कार्ड",
			downloadBtn: "PNG डाउनलोड करें",
			shareNowBtn: "कार्ड शेयर करें",
			themeCream: "क्रीम व स्वर्ण",
			themeCosmic: "कॉस्मिक नीला",
			themePearl: "मोती श्वेत"
		},
		pa: {
			todayHeader: "ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ (30-ਦਿਨਾਂ ਦਾ ਚੱਕਰ)",
			browseAll: "ਸਾਰੀਆਂ 30 ਵਾਣੀਆਂ ਦੇਖੋ",
			backToToday: "ਅੱਜ ਦੀ ਮੁੱਖ ਬਾਣੀ ਤੇ ਜਾਓ",
			addCustom: "+ ਆਪਣੀ ਬਾਣੀ ਜੋੜੋ",
			healthWisdomTitle: "ਸਿਹਤ ਬੋਧ ਅਤੇ ਵਿਗਿਆਨਕ ਦ੍ਰਿਸ਼ਟੀਕੋਣ",
			modalTitle: "ਆਪਣੀ ਅੰਮ੍ਰਿਤਵਾਣੀ ਜਾਂ ਸਾਖੀ ਜੋੜੋ",
			modalSub: "ਸਤਯਨਾਮ ਅਤੇ ਸਾਹੇਬ ਬੰਦਗੀ ਫ੍ਰੇਮਿੰਗ ਨਾਲ",
			titleLabel: "ਬਾਣੀ ਦਾ ਸਿਰਲੇਖ",
			vaniLabel: "ਬਾਣੀ / ਦੋਹਾ",
			bhavarthLabel: "ਭਾਵ ਅਤੇ ਸਿਹਤ ਬੋਧ",
			saveBtn: "ਸੁਰੱਖਿਅਤ ਕਰੋ",
			cancel: "ਰੱਦ ਕਰੋ",
			reminderLabel: "🔔 ਸਵੇਰੇ 6:00 AM ਅੰਮ੍ਰਿਤਵਾਣੀ ਰੀਮਾਈਂਡਰ",
			reminderDesc: "ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 6:00 ਵਜੇ ਅੰਮ੍ਰਿਤਵਾਣੀ ਦੀ ਸੂਚਨਾ ਪ੍ਰਾਪਤ ਕਰੋ",
			testReminder: "🔔 ਟੈਸਟ ਰੀਮਾਈਂਡਰ",
			audioToggle: "🪷 528 Hz ਸਤਯਨਾਮ ਧੁਨੀ",
			playAudio: "ਧੁਨੀ ਚਲਾਓ",
			stopAudio: "ਰੋਕੋ",
			shareCardBtn: "ਸ਼ੇਅਰ ਕਾਰਡ",
			shareModalTitle: "ਅੰਮ੍ਰਿਤਵਾਣੀ ਸ਼ੇਅਰ ਕਾਰਡ",
			downloadBtn: "PNG ਡਾਊਨਲੋਡ ਕਰੋ",
			shareNowBtn: "ਕਾਰਡ ਸ਼ੇਅਰ ਕਰੋ",
			themeCream: "ਕ੍ਰੀਮ ਤੇ ਸੁਨਹਿਰੀ",
			themeCosmic: "ਕੌਸਮਿਕ ਨੀਲਾ",
			themePearl: "ਮੋਤੀ ਚਿੱਟਾ"
		}
	}[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 pb-12 animate-fade-in",
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed top-20 left-1/2 -translate-x-1/2 z-[110] px-4 py-2 rounded-2xl bg-teal-900 text-white text-xs font-bold shadow-2xl border border-amber-300 animate-bounce",
				children: toastMessage
			}),
			previewNotification && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-card)] border border-amber-500/40 shadow-md flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs sm:text-sm font-bold font-serif text-amber-800 dark:text-amber-300",
						children: previewNotification.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-main)] whitespace-pre-line leading-relaxed",
						children: previewNotification.body
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPreviewNotification(null),
					className: "min-w-[36px] min-h-[36px] p-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0 flex items-center justify-center",
					"aria-label": "Dismiss preview",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-md space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2.5 rounded-2xl bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs sm:text-sm font-bold font-serif truncate",
									children: labels.reminderLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-muted)] truncate",
									children: labels.reminderDesc
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: reminderEnabled,
							onChange: toggleReminder,
							"aria-label": labels.reminderLabel,
							className: "w-5 h-5 accent-amber-600 rounded cursor-pointer shrink-0"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-color)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "time",
							value: reminderTime,
							onChange: (e) => handleReminderTimeChange(e.target.value),
							"aria-label": "Reminder time",
							className: "min-h-[38px] px-2.5 py-1 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-mono text-[var(--text-main)] cursor-pointer"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => triggerNotificationPreview(false),
							className: "min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-[11px] font-bold cursor-pointer whitespace-nowrap",
							title: "Test Notification",
							children: labels.testReminder
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-md space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2.5 rounded-2xl bg-teal-800/20 text-teal-700 dark:text-teal-300 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs sm:text-sm font-bold font-serif truncate",
									children: labels.audioToggle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-muted)] truncate",
									children: isAudioPlaying ? "528 Hz Chime · Satyanaam Dhwani" : "Pure 528 Hz · C# Drone"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: toggleSatyanaamAudio,
							className: `min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 ${isAudioPlaying ? "bg-teal-800 text-white shadow-md" : "bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-[var(--text-main)] hover:border-teal-500"}`,
							children: isAudioPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.stopAudio })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.playAudio })] })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 pt-2 border-t border-[var(--border-color)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] text-[var(--text-muted)] shrink-0",
							children: [Math.round(audioVolume * 100), "%"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: "0.05",
							max: "0.6",
							step: "0.02",
							value: audioVolume,
							onChange: (e) => handleVolumeChange(Number(e.target.value)),
							className: "flex-1 accent-teal-700 cursor-pointer",
							"aria-label": "Satyanaam Audio Volume"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/30 shadow-xl space-y-3 relative overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-0 right-0 p-4 opacity-10 text-amber-600 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-28 h-28" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold border border-amber-500/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: todayDateString })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowAllLibrary(!showAllLibrary),
								className: "px-3.5 py-1.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showAllLibrary ? labels.backToToday : labels.browseAll })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowAddModal(true),
								className: "px-3 py-1.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.addCustom })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center py-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-sm sm:text-lg font-serif font-black tracking-wide metallic-gold-text inline-flex items-center justify-center gap-2 flex-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoseEmblem, { className: "w-5 h-5 sm:w-6 sm:h-6 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "pa" ? "।। ਸਤਯਨਾਮ · ਸਤਗੁਰੂ ਕਬੀਰ ਅੰਮ੍ਰਿਤਵਾਣੀ (30-ਦਿਨਾਂ ਦਾ ਚੱਕਰ) ।।" : lang === "en" ? "|| Satyanaam · Satguru Kabir Amritvani (30-Day Cycle) ||" : "।। सत्यनाम · सतगुरु कबीर अमृतवाणी (30-Day Cycle) ।।" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoseEmblem, { className: "w-5 h-5 sm:w-6 sm:h-6 shrink-0" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-muted)] mt-0.5",
							children: showAllLibrary ? lang === "hi" ? "सम्पूर्ण ३०-दिवसीय अमृतवाणी ग्रंथालय" : lang === "pa" ? "ਸਮੁੱਚੀ ੩੦-ਦਿਨਾਂ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ ਲਾਇਬ੍ਰੇਰੀ" : "Complete 30-Day Sacred Amritvani Treasury" : labels.todayHeader
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: (showAllLibrary ? vanis : [activeVani]).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 sm:p-7 rounded-3xl bg-[var(--bg-card)] border-2 border-amber-500/35 shadow-xl space-y-4 relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-[var(--border-color)] pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold font-serif text-amber-800 dark:text-amber-300",
								children: item.title[lang]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400",
								children: showAllLibrary ? lang === "hi" ? `वाणी #${idx + 1}` : lang === "pa" ? `ਬਾਣੀ #${idx + 1}` : `Vani Day #${idx + 1}` : lang === "hi" ? `✨ आज की अमृतवाणी (दिन ${activeVaniIndex + 1} / 30)` : lang === "pa" ? `✨ ਅੱਜ ਦੀ ਅੰਮ੍ਰਿਤਵਾਣੀ (ਦਿਨ ${activeVaniIndex + 1} / 30)` : `✨ Today's Vani (Day #${activeVaniIndex + 1} of 30)`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-4 px-3 rounded-2xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-serif text-amber-700 dark:text-amber-400 font-bold tracking-wider inline-flex items-center justify-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoseEmblem, { className: "w-4 h-4 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "pa" ? "।। ਸਤਯਨਾਮ ।।" : lang === "en" ? "|| Satyanaam ||" : "।। सत्यनाम ।।" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoseEmblem, { className: "w-4 h-4 shrink-0" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-base sm:text-xl font-serif font-bold text-[var(--text-main)] leading-relaxed px-2",
									children: [
										"“",
										item.vaniText[lang],
										"”"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-serif text-amber-700 dark:text-amber-400 font-bold tracking-wider pt-1 inline-flex items-center justify-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LotusBandagiEmblem, { className: "w-5 h-5 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "pa" ? "।। ਸਾਹੇਬ ਬੰਦਗੀ ਸਾਹੇਬ ।।" : lang === "en" ? "|| Saheb Bandagi Saheb ||" : "।। साहेब बंदगी साहेब ।।" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LotusBandagiEmblem, { className: "w-5 h-5 shrink-0" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 text-xs sm:text-sm leading-relaxed text-[var(--text-main)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-bold font-serif text-amber-800 dark:text-amber-300 text-xs uppercase tracking-wider mb-1",
								children: lang === "hi" ? "📖 भावार्थ (Meaning):" : lang === "pa" ? "📖 ਭਾਵ-ਅਰਥ:" : "📖 Inner Meaning:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[var(--text-main)] pl-2 border-l-2 border-amber-500/40",
								children: item.bhavarth[lang]
							})] }), item.healthWisdom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-2xl bg-teal-900/10 dark:bg-teal-950/30 border border-teal-600/30 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "font-bold text-teal-800 dark:text-teal-300 text-xs flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🧬" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [labels.healthWisdomTitle, ":"] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-main)] leading-relaxed",
									children: item.healthWisdom[lang]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShareCardVani({
									item,
									dayNum: showAllLibrary ? idx + 1 : activeVaniIndex + 1
								}),
								className: "min-h-[44px] px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.shareCardBtn })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleToggleSpeakVani(item),
								className: `min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${speakingVaniId === item.id ? "bg-rose-500/15 border-rose-500/35 text-rose-700 dark:text-rose-300" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] hover:border-amber-500 text-[var(--text-main)]"}`,
								children: [speakingVaniId === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: speakingVaniId === item.id ? lang === "hi" ? "रोकें" : lang === "pa" ? "ਰੋਕੋ" : "Stop" : lang === "hi" ? "सुनें" : lang === "pa" ? "ਸੁਣੋ" : "Listen" })]
							})]
						})
					]
				}, item.id))
			}),
			showAddModal && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4",
				onClick: (e) => {
					if (e.target === e.currentTarget) setShowAddModal(false);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[var(--bg-card)] border-2 border-amber-500/40 max-w-lg w-full rounded-3xl p-6 shadow-2xl space-y-4 animate-fade-in text-[var(--text-main)] max-h-[90vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-[var(--border-color)] pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-serif font-black text-base sm:text-lg flex items-center gap-2 text-amber-700 dark:text-amber-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoseEmblem, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.modalTitle })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowAddModal(false),
								className: "p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-muted)]",
							children: labels.modalSub
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleAddCustomVani,
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-[var(--text-main)]",
										children: labels.titleLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: customTitle,
										onChange: (e) => setCustomTitle(e.target.value),
										placeholder: lang === "hi" ? "जैसे: अनमोल वचन या कबीर साखी" : lang === "pa" ? "ਜਿਵੇਂ: ਅਨਮੋਲ ਬਚਨ ਜਾਂ ਕਬੀਰ ਸਾਖੀ" : "e.g. Anmol Vachan or Kabir Sakhi",
										className: "w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-[var(--text-main)]",
										children: labels.vaniLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										required: true,
										rows: 3,
										value: customText,
										onChange: (e) => setCustomText(e.target.value),
										placeholder: lang === "hi" ? "यहाँ दोहा या वाणी लिखें..." : lang === "pa" ? "ਇੱਥੇ ਦੋਹਾ ਜਾਂ ਬਾਣੀ ਲਿਖੋ..." : "Enter doha or sacred verse here...",
										className: "w-full p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-[var(--text-main)]",
										children: labels.bhavarthLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 3,
										value: customBhavarth,
										onChange: (e) => setCustomBhavarth(e.target.value),
										placeholder: lang === "hi" ? "भावार्थ एवं स्वास्थ्य बोध..." : lang === "pa" ? "ਭਾਵ-ਅਰਥ ਅਤੇ ਸਿਹਤ ਬੋਧ..." : "Inner meaning & holistic wisdom...",
										className: "w-full p-3 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs sm:text-sm focus:outline-none focus:border-amber-500"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 flex items-center justify-end gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowAddModal(false),
										className: "px-4 py-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] text-xs font-bold cursor-pointer",
										children: labels.cancel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs font-bold shadow-md cursor-pointer",
										children: labels.saveBtn
									})]
								})
							]
						})
					]
				})
			}), document.body),
			shareCardVani && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[125] bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5",
				onClick: (e) => {
					if (e.target === e.currentTarget) setShareCardVani(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[var(--bg-card)] border-2 border-amber-500/40 max-w-md w-full rounded-3xl p-4 sm:p-5 shadow-2xl space-y-3.5 text-[var(--text-main)] max-h-[94vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-[var(--border-color)] pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-serif font-black text-sm sm:text-base flex items-center gap-2 text-amber-700 dark:text-amber-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoseEmblem, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.shareModalTitle })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShareCardVani(null),
								className: "p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer",
								"aria-label": "Close share card preview",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-4 h-4 text-amber-600 shrink-0 mr-0.5" }), [
								{
									id: "cream",
									label: labels.themeCream
								},
								{
									id: "cosmic",
									label: labels.themeCosmic
								},
								{
									id: "pearl",
									label: labels.themePearl
								}
							].map((theme) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCardTheme(theme.id),
								className: `px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${cardTheme === theme.id ? "bg-teal-800 border-teal-700 text-white shadow-xs" : "bg-[var(--bg-card-sub)] border-[var(--border-color)] text-[var(--text-main)] hover:border-amber-500"}`,
								children: theme.label
							}, theme.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full rounded-2xl overflow-hidden border border-amber-500/30 bg-[var(--bg-card-sub)] shadow-lg aspect-[4/5] flex items-center justify-center",
							children: cardDataUrl && !isGeneratingCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: cardDataUrl,
								alt: labels.shareModalTitle,
								className: "w-full h-full object-contain"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-[var(--text-muted)] font-serif",
								children: lang === "hi" ? "कार्ड तैयार हो रहा है..." : lang === "pa" ? "ਕਾਰਡ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ..." : "Preparing share card..."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleDownloadShareCard,
								disabled: !cardDataUrl,
								className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-[var(--bg-card-sub)] border border-[var(--border-color)] hover:border-amber-500 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.downloadBtn })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleShareGeneratedCard,
								disabled: !cardDataUrl,
								className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: labels.shareNowBtn })]
							})]
						})
					]
				})
			}), document.body)
		]
	});
};
//#endregion
export { VaultAmritvani };
