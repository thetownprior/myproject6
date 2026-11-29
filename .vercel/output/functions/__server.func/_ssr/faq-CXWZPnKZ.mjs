import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Shell, u as KEEL_FAQ, x as SHOP_FAQ } from "./shell-DWBLB2_o.mjs";
import { n as Faq } from "./bits-CiIvTrrO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faq-CXWZPnKZ.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.16em] text-signal uppercase",
				children: "FAQ"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display mt-3 text-4xl",
				children: "Before you write."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-mist",
				children: "Short answers. Where the law is involved, treat them as a description of the product boundary, not as advice for your business."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 font-medium",
				children: "Keel"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Faq, { items: KEEL_FAQ })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 font-medium",
				children: "Seraphtek commercial"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Faq, { items: SHOP_FAQ })
			})
		]
	}) });
}
//#endregion
export { Page as component };
