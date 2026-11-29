import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Shell, b as QUOTED, h as KEEL_TIERS } from "./shell-DWBLB2_o.mjs";
import { r as Pay } from "./bits-CiIvTrrO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pricing-Dxic2iRH.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "bg-paper text-paper-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.16em] text-keel uppercase",
					children: "Keel · Pricing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display mt-3 text-4xl sm:text-5xl",
					children: "A setup fee, then a capped monthly."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-paper-mute",
					children: "These figures are planning prices for Keel’s first offers. They are not published market averages, and they are not a quote until the scope is written down. The original wider ranges are still the starting hypothesis; these numbers sit inside or just above them so the monthly hours and the texting cap can be real."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 space-y-12",
					children: KEEL_TIERS.map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "display text-3xl",
							children: tier.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl",
							children: tier.lede
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-paper-mute",
							children: tier.time
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-paper-mute",
							children: tier.changes
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid gap-4 md:grid-cols-2",
							children: tier.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-paper-line bg-white/70 p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-medium",
										children: row.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "display mt-2 text-3xl",
										children: [
											row.setup,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-base",
												children: "setup"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm",
										children: [
											"then ",
											row.monthly,
											" a month"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm",
										children: [
											"Included: ",
											row.included,
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-3 space-y-1 text-sm text-paper-mute",
										children: row.points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: p }, p))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pay, {
											href: QUOTED,
											children: "Pay deposit on Stripe"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs text-paper-mute",
										children: "Enter the agreed amount at Stripe. Half of setup is the working assumption before work starts. Not a bill until the scope is written."
									})
								]
							}, row.name))
						})
					] }, tier.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-14 max-w-3xl text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "display text-3xl",
							children: "What the fees cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-medium",
							children: "Setup"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-paper-mute",
							children: "The workflow, the wording, the connections to tools you already pay for, a test with sample data, error alerts, two weeks of fixes, and a one-page runbook. Half is due before work starts. Half is due when it is live. That payment split is the working assumption, not a contract until you sign one."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-medium",
							children: "Monthly"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-paper-mute",
							children: "Hosting on an instance clients do not log into, monitoring, the included change hours, and the included text or email volume. It is not a blank check for new automations. A new system is a new setup."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-medium",
							children: "Not included"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-1 list-disc space-y-1 pl-5 text-paper-mute",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "AI phone agents that talk to the caller. That is a later project with its own consent, recording, and cost rules." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Asking only happy customers for reviews, or offering anything in exchange for a review." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sending email or texts without a person, beyond the exact messages you approved in advance." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Approving, scheduling, or sending payments." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Unlimited edits. Work past the monthly hours is quoted, not absorbed." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Extra locations, extra inboxes, and new systems that were not in the written scope." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Text segments above the cap. Those are billed at the carrier’s cost, shown on the invoice." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-paper-mute",
							children: "How a customer can tell it worked: missed calls that received a text, replies, bookings a person confirmed, and estimates that got a reply. Those counts are reported. They are not a promise of revenue."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "mt-4 inline-flex underline",
							children: "Ask for a written scope"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-10 text-sm",
					children: [
						"Seraphtek residential and commercial prices stay on their own pages and pay their own Stripe SKUs. ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pay",
							className: "underline",
							children: "All pay links"
						}),
						"."
					]
				})
			]
		})
	}) });
}
//#endregion
export { Page as component };
