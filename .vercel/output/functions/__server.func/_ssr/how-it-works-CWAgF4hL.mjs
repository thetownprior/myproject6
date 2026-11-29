import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Shell } from "./shell-DWBLB2_o.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/how-it-works-CWAgF4hL.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "bg-paper text-paper-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-4 py-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.16em] text-keel uppercase",
					children: "Keel · How it works"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display mt-3 text-4xl",
					children: "One workflow, then proof it runs."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-paper-mute",
					children: "The engine is n8n. Clients receive the messages, the calendar updates, and the log. They do not get a login to rebuild the workflow. That is both a delivery choice and a license boundary: consulting is allowed; handing people the builder is a different product."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 space-y-5",
					children: [
						[
							"1",
							"A short call",
							"What gets missed, which tools you already pay for, and whether texting is even allowed in your setup."
						],
						[
							"2",
							"A written scope",
							"Trigger, messages, who confirms a booking, what stops a sequence, the fee, and the usage cap."
						],
						[
							"3",
							"Build and test",
							"Sample data first. Then one real day with you watching. Alerts if a run fails."
						],
						[
							"4",
							"Handover",
							"A one-page runbook. You keep the ability to leave. The monthly is optional after the two-week tuning window."
						]
					].map(([n, t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "grid grid-cols-[2rem_1fr] gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "display text-2xl text-keel",
							children: n
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-medium",
							children: t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-paper-mute",
							children: d
						})] })]
					}, n))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display mt-10 text-2xl",
					children: "What the missed-call example is doing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 list-disc space-y-2 pl-5 text-sm text-paper-mute",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Your phone system, or a forwarding rule, marks a call as missed." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "n8n checks that this number was not texted in the last few hours." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "One approved text goes out, with STOP." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A reply can collect a preferred time. A person confirms it." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Failures notify you. They do not fail silently." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm",
					children: "This is the shape of the product. It is not a recording of a client. Field IT — the router, the POS VLAN, the closet — is still Seraphtek, with a written range before anyone rolls."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					className: "mt-6 inline-flex underline",
					children: "Book the short call"
				})
			]
		})
	}) });
}
//#endregion
export { Page as component };
