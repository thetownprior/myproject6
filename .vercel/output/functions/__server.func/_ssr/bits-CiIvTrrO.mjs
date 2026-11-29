import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { O as groupsOf, T as STATES, _ as PHONE, b as QUOTED, g as OPS, n as CAL, r as CAL_ON, v as PHONE_TEL } from "./shell-DWBLB2_o.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bits-CiIvTrrO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Pay({ href, children = "Pay" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		target: "_blank",
		rel: "noreferrer",
		className: "inline-flex min-h-11 items-center justify-center rounded-full bg-signal px-4 text-sm font-medium text-ink",
		children
	});
}
function SkuList({ rows, shop }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10",
		children: [groupsOf(rows).map(({ group, rows: items }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-sm font-medium tracking-wide text-mist",
			children: group
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 divide-y divide-line border-y border-line",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: item.name
					}),
					item.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-mist",
						children: item.note
					}) : null,
					shop ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-mist",
						children: "Low end of the range, plus $135/hour at checkout."
					}) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4 sm:justify-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display text-xl",
						children: item.price
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pay, { href: item.href })]
				})]
			}, item.name))
		})] }, group)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-line bg-panel p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: "Quoted job / deposit"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-mist",
					children: "After a range is agreed, enter that total or deposit at checkout. Minimum $25. Do not use this for unpublished guesswork."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pay, {
						href: QUOTED,
						children: "Pay quoted amount"
					})
				})
			]
		})]
	});
}
function Book() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "book",
		className: "scroll-mt-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-[0.16em] text-signal uppercase",
				children: "Schedule"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display mt-2 text-3xl",
				children: "Book a service call."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 max-w-2xl text-mist",
				children: [
					"On-site or remote. Pick a time on the live calendar. Booking holds the slot — scope and a range are still confirmed before work starts. Booking is subject to the",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/legal/service",
						className: "text-fg underline",
						children: "Service Agreement"
					}),
					". On-site cancel 24 hours ahead; remote 2 hours."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-4 text-sm text-mist",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"On-site ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-fg",
						children: "60 min"
					}),
					" · $65/hr"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Remote ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-fg",
						children: "45 min"
					}),
					" · $69"
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 overflow-hidden rounded-2xl border border-line bg-panel",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: "Book on-site service",
					src: "https://calendly.com/seraphtek/on-site-service-call?hide_event_type_details=1&hide_gdpr_banner=1&background_color=101216&text_color=eceae4&primary_color=4ec4ee",
					className: "h-[680px] w-full"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-mist",
				children: [
					"Calendar not loading?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "text-signal",
						href: CAL_ON,
						children: "Open on-site booking"
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "text-signal",
						href: CAL,
						children: "Open in Calendly"
					}),
					". Calendar is Mon–Fri, 9–5 Eastern."
				]
			})
		]
	});
}
function RequestForm({ needs, subject, storageKey, intro, mail = OPS }) {
	const [status, setStatus] = (0, import_react.useState)("");
	const [agree, setAgree] = (0, import_react.useState)(false);
	function onSubmit(e) {
		e.preventDefault();
		if (!agree) {
			setStatus("Agree to the Terms and Service Agreement before sending.");
			return;
		}
		const data = new FormData(e.currentTarget);
		const payload = {
			name: String(data.get("name") ?? ""),
			email: String(data.get("email") ?? ""),
			phone: String(data.get("phone") ?? ""),
			state: String(data.get("state") ?? ""),
			need: String(data.get("need") ?? ""),
			notes: String(data.get("notes") ?? ""),
			savedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		const prior = JSON.parse(localStorage.getItem(storageKey) || "[]");
		prior.push(payload);
		localStorage.setItem(storageKey, JSON.stringify(prior));
		const body = encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nState: ${payload.state}\nNeed: ${payload.need}\n\n${payload.notes}`);
		setStatus("Saved in this browser. Your mail app can send it — nothing was posted to a server.");
		window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${body}`;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "grid gap-3 rounded-2xl border border-line bg-panel p-5",
		children: [
			intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-mist",
				children: intro
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						name: "name",
						label: "Name",
						required: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						name: "email",
						label: "Email",
						type: "email",
						required: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						name: "phone",
						label: "Phone",
						required: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1 text-sm",
						children: ["State", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							name: "state",
							className: "min-h-11 rounded-lg border border-line bg-ink px-3",
							required: true,
							children: STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: ["Need", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					name: "need",
					className: "min-h-11 rounded-lg border border-line bg-ink px-3",
					required: true,
					children: needs.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: n }, n))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: ["Notes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "notes",
					rows: 4,
					className: "rounded-lg border border-line bg-ink px-3 py-2"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-2 text-sm text-mist",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					className: "mt-1",
					checked: agree,
					onChange: (e) => setAgree(e.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"I agree to the ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/legal/terms",
						className: "text-fg underline",
						children: "Terms of Service"
					}),
					" and",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/legal/service",
						className: "text-fg underline",
						children: "Service Agreement"
					}),
					", and I am authorized to request work on the systems involved."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 rounded-full bg-signal px-4 text-sm font-medium text-ink",
					children: "Submit request"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/#book",
					className: "inline-flex min-h-11 items-center text-sm text-signal",
					children: "Book a service call"
				})]
			}),
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-mist",
				children: status
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-mist",
				children: [
					"No spam. A total range is quoted before work begins. Or call ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "text-fg",
						href: PHONE_TEL,
						children: PHONE
					}),
					".",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/legal/privacy",
						className: "underline",
						children: "Privacy"
					}),
					"."
				]
			})
		]
	});
}
function Field({ name, label, type = "text", required }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "grid gap-1 text-sm",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			name,
			type,
			required,
			className: "min-h-11 rounded-lg border border-line bg-ink px-3"
		})]
	});
}
function Faq({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "divide-y divide-line border-y border-line",
		children: items.map(([q, a]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "group py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
				className: "cursor-pointer list-none py-2 font-medium marker:content-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-2 text-signal",
					children: "+"
				}), q]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pb-3 pl-5 text-sm leading-relaxed text-mist",
				children: a
			})]
		}, q))
	});
}
//#endregion
export { SkuList as a, RequestForm as i, Faq as n, Pay as r, Book as t };
