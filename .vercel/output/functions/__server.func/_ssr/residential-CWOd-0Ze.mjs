import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Shell, _ as PHONE, a as H1, c as HOME_NEEDS, g as OPS, i as Eyebrow, o as HOME_FLATS, s as HOME_HOURLY, v as PHONE_TEL, y as PREPAID } from "./shell-DWBLB2_o.mjs";
import { a as SkuList, i as RequestForm, r as Pay, t as Book } from "./bits-CiIvTrrO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/residential-CWOd-0Ze.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Residential · New England" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H1, { children: "Home IT. Published prices." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-lg text-mist",
				children: "$65 on-site. Flats when the job is known."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-mist",
				children: "Repair, setup, Wi-Fi, virus, backup, cameras. I come to the house, or I connect remotely. Same operator. Commercial and municipal stay on the commercial page at $135/hour, quoted first."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#menu",
					className: "inline-flex min-h-11 items-center rounded-full bg-signal px-4 text-sm font-medium text-ink",
					children: "Flat-rate menu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#book",
					className: "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm",
					children: "Book a time"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-mist",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "text-fg",
						href: PHONE_TEL,
						children: PHONE
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${OPS}?subject=Residential%20inquiry`,
						children: OPS
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs tracking-[0.16em] text-mist uppercase",
				children: "MA · ME · NH · RI · CT · Homes only"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display text-3xl",
						children: "Hourly & remote"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 max-w-2xl text-sm text-mist",
						children: [
							"Pay the rate. Then book the slot. Checkout asks for state and phone. Scheduling is confirmed after payment at ",
							OPS,
							". Range jobs that are not on the menu still get a written total first. Payment is acceptance of the ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/legal/terms",
								className: "underline",
								children: "Terms of Service"
							}),
							" and ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/legal/service",
								className: "underline",
								children: "Service Agreement"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-4 md:grid-cols-2",
						children: [HOME_HOURLY.onsite, HOME_HOURLY.remote].map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-line bg-panel p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium",
									children: card.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "display mt-2 text-4xl",
									children: [
										card.price,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-base text-mist",
											children: card.unit
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-1 text-sm text-mist",
									children: card.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: l }, l))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pay, {
										href: card.href,
										children: card.name.startsWith("Remote") ? "Pay remote session" : "Pay on-site hour"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#book",
										className: "inline-flex min-h-11 items-center text-sm text-signal",
										children: "Then book a time"
									})]
								})
							]
						}, card.name))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "menu",
				className: "mt-16 scroll-mt-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display text-3xl",
						children: "Flat-rate menu"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-mist",
						children: "Known home jobs. One price. Every row pays on Stripe. The checkout is the published service fee plus $65/hour where the link is stacked that way. Change the hour quantity at checkout (1–8). If the job grows past that, I stop and requote."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkuList, { rows: HOME_FLATS })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display text-3xl",
						children: "Standing buffer"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-mist",
						children: "Used against residential field and remote work as it happens. Not a commercial retainer unless a writing for that job says so. Unused hours expire 12 months after purchase."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-4 md:grid-cols-2",
						children: PREPAID.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-line p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-mist",
									children: b.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "display mt-1 text-3xl",
									children: [
										b.price,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-base text-mist",
											children: b.hours
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-mist",
									children: b.note
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pay, {
										href: b.href,
										children: [
											"Pay ",
											b.hours.split(" ")[0],
											"-hour block"
										]
									})
								})
							]
						}, b.hours))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display text-3xl",
					children: "How a home job runs."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-6 grid gap-3 md:grid-cols-4",
					children: [
						[
							"01",
							"Pick the job",
							"Pay a published SKU, or request a range item. Homes only on this page."
						],
						[
							"02",
							"Book the slot",
							"On-site or remote. Payment holds the SKU; the calendar holds the time."
						],
						[
							"03",
							"Work",
							"If it is outside the published job, I stop and requote. No surprise hours."
						],
						[
							"04",
							"Close",
							"You get a short summary. Prepaid hours if you want a standing buffer."
						]
					].map(([n, t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border border-line p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-signal",
								children: n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 font-medium",
								children: t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: d
							})
						]
					}, n))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Book, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "contact",
				className: "mt-16 scroll-mt-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display text-3xl",
						children: "Write the job."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 max-w-2xl text-sm text-mist",
						children: [
							"Pay a published SKU above. Use this form only if the job is not on the menu. Shop and office work lives on ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/commercial",
								className: "text-signal",
								children: "Commercial"
							}),
							". Homes in MA, ME, NH, RI, and CT."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 max-w-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestForm, {
							needs: HOME_NEEDS,
							subject: "Residential inquiry",
							storageKey: "seraphtek-residential",
							mail: OPS
						})
					})
				]
			})
		]
	}) });
}
//#endregion
export { Page as component };
