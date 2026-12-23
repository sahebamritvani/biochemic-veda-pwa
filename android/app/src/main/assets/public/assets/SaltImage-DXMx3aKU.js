import { E as require_react, O as __toESM, t as require_jsx_runtime } from "./index-BnaN3X8C.js";
//#region src/components/SaltImage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SaltImage = ({ src, alt, formula, saltNumber, themeColor = "#004D40", className = "w-full h-full object-contain", loading = "eager" }) => {
	const [hasError, setHasError] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setHasError(false);
	}, [src]);
	if (hasError || !src) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full rounded-xl flex flex-col items-center justify-center text-center p-2 border border-amber-500/25 select-none",
		style: { background: `radial-gradient(circle at 50% 40%, ${themeColor}22, transparent 70%)` },
		role: "img",
		"aria-label": alt,
		children: [saltNumber !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-[11px] font-mono font-bold opacity-80",
			style: { color: themeColor },
			children: ["#", saltNumber]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm sm:text-base font-serif font-bold leading-tight mt-0.5",
			style: { color: themeColor },
			children: formula || alt.slice(0, 6)
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		loading,
		referrerPolicy: "no-referrer",
		onError: () => setHasError(true),
		className
	});
};
//#endregion
export { SaltImage as t };
