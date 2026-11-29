import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as SHOP_JOBS, E as Shell, S as SHOP_HOURLY, a as H1, b as QUOTED, h as KEEL_TIERS, i as Eyebrow, o as HOME_FLATS, s as HOME_HOURLY, t as AUDIT, y as PREPAID } from "./shell-DWBLB2_o.mjs";
import { a as SkuList, r as Pay } from "./bits-CiIvTrrO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pay-DlgJd6Kb.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Stripe" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H1, { children: "Pay the published price." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 max-w-2xl text-mist",
				children: [
					"Cards run through Stripe. Seraphtek does not store full card numbers. Checkout asks for state and phone. Paying is acceptance of the ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/legal/terms",
						className: "underline",
						children: "Terms"
					}),
					" and ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/legal/service",
						className: "underline",
						children: "Service Agreement"
					}),
					". Scheduling is confirmed after payment at ops@seraphtek.com."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						title: "On-site hour",
						price: "$65",
						href: HOME_HOURLY.onsite.href,
						label: "Pay on-site hour",
						note: "Homes. 1-hour minimum. Up to 8 hours."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						title: "Remote session",
						price: "$69",
						href: HOME_HOURLY.remote.href,
						label: "Pay remote session",
						note: "Up to 45 minutes. Then $25 / 15 min."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						title: "Shop hour",
						price: "$135",
						href: SHOP_HOURLY.href,
						label: "Pay $135/hr",
						note: "After a written range. Not the home rate."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 md:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					title: "Network audit",
					price: "$497",
					href: AUDIT.href,
					label: "Pay the audit",
					note: "Plus $135/hour, quantity 1–8."
				}), PREPAID.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					title: `${b.hours} prepaid`,
					price: b.price,
					href: b.href,
					label: "Pay block",
					note: b.note
				}, b.hours))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mt-4 rounded-2xl border border-signal/40 bg-panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-medium",
						children: "Quoted amount or Keel deposit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-mist",
						children: "After a range is agreed, enter that total or deposit. Minimum $25. Keel setup is half before work and half when live — a working assumption, not a contract until you sign one. Do not use this for unpublished guesswork, and do not pay a Keel tier before the scope is written."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pay, {
							href: QUOTED,
							children: "Open quoted checkout"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 grid gap-2 text-sm text-mist sm:grid-cols-2",
						children: KEEL_TIERS.flatMap((t) => t.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							t.label,
							" · ",
							r.name,
							": ",
							r.setup,
							" setup, then ",
							r.monthly,
							"/mo"
						] }, t.id + r.name)))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-14 text-3xl",
				children: "Home menu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkuList, { rows: HOME_FLATS })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-14 text-3xl",
				children: "Shop menu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkuList, {
					rows: SHOP_JOBS,
					shop: true
				})
			})
		]
	}) });
}
function Tile({ title, price, href, label, note }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-2xl border border-line bg-panel p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-mist",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "display mt-1 text-3xl",
				children: price
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-mist",
				children: note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pay, {
					href,
					children: label
				})
			})
		]
	});
}
//#endregion
export { Page as component };
