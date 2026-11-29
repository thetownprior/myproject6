import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Shell, _ as PHONE, d as KEEL_HURTS, g as OPS, l as HOME_NEEDS_WIDE, p as KEEL_MAIL, v as PHONE_TEL } from "./shell-DWBLB2_o.mjs";
import { i as RequestForm } from "./bits-CiIvTrrO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CXxdI6Vr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.16em] text-signal uppercase",
				children: "Seraphtek"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display mt-3 text-4xl",
				children: "Request service."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-mist",
				children: "Residential, commercial, municipal, or a site that needs to be found. Same range-before-work rule."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: PHONE_TEL,
						children: PHONE
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${OPS}`,
						children: OPS
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestForm, {
					needs: HOME_NEEDS_WIDE,
					subject: "Service request — Seraphtek",
					storageKey: "seraphtek-requests"
				})
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl bg-paper p-5 text-paper-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.16em] text-keel uppercase",
					children: "Keel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display mt-3 text-3xl",
					children: "Tell us the missed call or the quiet estimate."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-paper-mute",
					children: "This form does not deliver itself to an inbox. Saving stores a copy in this browser. Open in mail uses your own email app. Until a mailbox is connected, that is the whole path."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeelForm, {})
			]
		})]
	}) });
}
function KeelForm() {
	const [status, setStatus] = (0, import_react.useState)("");
	function save(openMail, form) {
		const data = new FormData(form);
		const payload = {
			name: String(data.get("name") ?? ""),
			business: String(data.get("business") ?? ""),
			town: String(data.get("town") ?? ""),
			reach: String(data.get("reach") ?? ""),
			hurt: String(data.get("hurt") ?? ""),
			week: String(data.get("week") ?? "")
		};
		const prior = JSON.parse(localStorage.getItem("keel-consult") || "[]");
		prior.push(payload);
		localStorage.setItem("keel-consult", JSON.stringify(prior));
		setStatus("Saved in this browser under keel-consult.");
		if (openMail) {
			const body = encodeURIComponent(`Name: ${payload.name}\nBusiness: ${payload.business}\nTown: ${payload.town}\nPhone or email: ${payload.reach}\nWhat hurts: ${payload.hurt}\n\n${payload.week}`);
			window.location.href = `mailto:${KEEL_MAIL}?subject=${encodeURIComponent("Keel consultation")}&body=${body}`;
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-5 grid gap-3",
		onSubmit: (e) => {
			e.preventDefault();
			save(false, e.currentTarget);
		},
		children: [
			[
				["name", "Name"],
				["business", "Business"],
				["town", "Town"],
				["reach", "Phone or email"]
			].map(([name, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name,
					required: true,
					className: "min-h-11 rounded-lg border border-paper-line bg-white px-3 text-paper-ink"
				})]
			}, name)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: ["What hurts", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					name: "hurt",
					className: "min-h-11 rounded-lg border border-paper-line bg-white px-3",
					children: KEEL_HURTS.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: h }, h))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: ["What a normal week looks like", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "week",
					rows: 4,
					className: "rounded-lg border border-paper-line bg-white px-3 py-2"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 rounded-full bg-keel px-4 text-sm font-medium text-paper",
					children: "Check and save"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-full border border-paper-ink/20 px-4 text-sm",
					onClick: (e) => {
						const form = e.currentTarget.form;
						if (form && form.reportValidity()) save(true, form);
					},
					children: "Open in mail"
				})]
			}),
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-paper-mute",
				children: status
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-paper-mute",
				children: "Do not put customer lists, medical details, or payment card numbers in the form."
			})
		]
	});
}
//#endregion
export { Page as component };
