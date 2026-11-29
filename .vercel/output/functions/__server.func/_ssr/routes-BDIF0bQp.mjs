import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as WALK, E as Shell, _ as PHONE, a as H1, g as OPS, i as Eyebrow, l as HOME_NEEDS_WIDE, v as PHONE_TEL } from "./shell-DWBLB2_o.mjs";
import { i as RequestForm, t as Book } from "./bits-CiIvTrrO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BDIF0bQp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RISE = [
	[
		"R",
		"Remediate",
		"Find what is failing. Fix it. No padded hours."
	],
	[
		"I",
		"Integrate",
		"Devices, accounts, and networks made to work as one."
	],
	[
		"S",
		"Secure",
		"Cleanup, access, backups. Quiet protection."
	],
	[
		"E",
		"Evolve",
		"Tune-ups, upgrades, prepaid hours. Keep the environment moving."
	]
];
var STEPS = [
	[
		"01",
		"Request",
		"Tell me what is failing, or book a slot. Residential, business, municipal, or findable."
	],
	[
		"02",
		"Diagnose",
		"I confirm scope and quote a total range before anything starts. No surprise hours."
	],
	[
		"03",
		"Resolve",
		"On-site or remote. Flat rates when the job is known. Hourly only when it is not."
	],
	[
		"04",
		"Close",
		"You get a clear summary of what was done. Prepaid hours if you want a standing buffer."
	]
];
function Home() {
	const [step, setStep] = (0, import_react.useState)(0);
	const beat = WALK[step];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Residential · Commercial · Municipal" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(H1, { children: ["We keep systems running.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 block text-mist",
					children: "Clear prices. Direct work."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xl text-lg text-mist",
					children: "Residential, commercial, and local government. On-site or remote. Same operator. Same pricing discipline."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#book",
						className: "inline-flex min-h-11 items-center rounded-full bg-signal px-4 text-sm font-medium text-ink",
						children: "Book a service call"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/residential",
						className: "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm",
						children: "Residential rates"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 text-sm text-mist",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-fg",
							href: PHONE_TEL,
							children: PHONE
						}),
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-fg",
							href: `mailto:${OPS}`,
							children: OPS
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs tracking-[0.18em] text-mist uppercase",
					children: "MA · ME · NH · RI · CT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-mist",
					children: "Remediate · Integrate · Secure · Evolve"
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rounded-3xl border border-line bg-panel p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.16em] text-keel uppercase",
						children: "Keel · on the same desk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display mt-3 text-3xl leading-tight",
						children: "The call you missed still has a next step."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-mist",
						children: "A text after a missed call, and follow-up after an estimate. Setup is a fixed fee. The monthly covers hosting, watching, and a limited number of changes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "mt-5 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "6:42pm — Call missed" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "6:43pm — One text, with a booking link" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Next morning — You confirm the time" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-mist",
						children: "Example only · not a client. North & Pine is a fictional shop."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/services",
						className: "mt-4 inline-flex text-sm text-signal",
						children: "The two systems for sale"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "rise",
			className: "scroll-mt-24 border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Method" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display mt-2 text-4xl",
						children: "RISE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-mist",
						children: "How the work is done. Not a slogan bolted on after the fact."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: RISE.map(([k, t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-line bg-panel p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "display text-3xl text-signal",
									children: k
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 font-medium",
									children: t
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-mist",
									children: d
								})
							]
						}, k))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display text-3xl",
						children: "Service lines"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-mist",
						children: "Residential, commercial, and municipal. Three lines. One operator."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 grid gap-4 md:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								title: "Residential",
								body: "Homes and on-site systems. Repair, setup, Wi-Fi, networks, virus removal. I come to you, or I connect remotely.",
								href: "/residential",
								cta: "Residential menu"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								title: "Commercial",
								body: "Small-to-mid sized firms that need a competent operator, not a retainer theater. Setup, networks, workstation issues, and practical security hygiene. Scoped work. Written range first.",
								href: "/commercial",
								cta: "Commercial inquiry"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
								title: "Local Government",
								body: "Libraries, schools, municipal courts, town halls, police and fire, other municipal properties. Straight communication. No vendor fog.",
								href: "/contact",
								cta: "Municipal inquiry"
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line bg-panel",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display text-3xl",
					children: "Rates"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-mist",
					children: "Homes and shops. Separate menus. Residential flats and hourly live on their own page. Commercial keeps quoted ranges — including shop versions of the jobs that also happen at home."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-line bg-ink p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-mist",
								children: "Residential"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "display mt-2 text-4xl",
								children: ["$65 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg text-mist",
									children: "/ hour on-site"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: "$69 remote. Published flats for virus, Wi-Fi, setup, backup, cameras, NAS, and the rest of the home menu. Pay the SKU or request a range item."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/residential",
								className: "mt-3 inline-flex text-sm text-signal",
								children: "Residential menu"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-line bg-ink p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-mist",
								children: "Commercial"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "display mt-2 text-4xl",
								children: ["$135 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg text-mist",
									children: "/ hour reference"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: "$497 network audit as the front door. Quoted workstation, Wi-Fi, printer, Microsoft 365, NAS, VPN, conference room, and closet jobs — not the residential Stripe table."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/commercial",
								className: "mt-3 inline-flex text-sm text-signal",
								children: "Commercial rates"
							})
						]
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Process" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display mt-2 text-3xl",
						children: "How it works"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-8 grid gap-4 md:grid-cols-4",
						children: STEPS.map(([n, t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-line p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-signal",
									children: n
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 font-medium",
									children: t
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-mist",
									children: d
								})
							]
						}, n))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-paper text-paper-ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-[0.16em] text-keel uppercase",
						children: "Keel · Maine and the United States · one founder"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display mt-3 text-4xl leading-tight sm:text-5xl",
						children: "The call you missed still has a next step."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-2xl text-paper-mute",
						children: "Keel builds a small number of business automations for shops and trades: a text after a missed call, and follow-up after an estimate. Setup is a fixed fee. The monthly covers hosting, watching, and a limited number of changes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "inline-flex min-h-11 items-center rounded-full bg-keel px-4 text-sm font-medium text-paper",
							children: "Request a consultation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pricing",
							className: "inline-flex min-h-11 items-center rounded-full border border-paper-line px-4 text-sm",
							children: "See planning prices"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							["Recover the call", "A missed ring gets a text while the job is still warm."],
							["Follow the estimate", "Quiet quotes get a planned follow-up, then stop when someone replies."],
							["Leave the retyping", "The first systems connect the phone, the inbox, and the calendar you have."],
							["See the week", "You get a count of what ran, what failed, and what needs a person."]
						].map(([t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-paper-line bg-white/60 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-medium",
								children: t
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-paper-mute",
								children: d
							})]
						}, t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-[0.14em] text-paper-mute uppercase",
								children: "Offered now"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "display mt-2 text-3xl",
								children: "Two systems. The rest wait until these are boringly reliable."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/services",
								className: "mt-3 inline-flex text-sm underline",
								children: "All eight, including the ones not sold yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "mt-6 border-t border-paper-line pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-medium",
									children: "Missed-call text-back"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-paper-mute",
									children: "From $1,200 to install and $149 a month. No talking robot in this version."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "mt-4 border-t border-paper-line pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-medium",
									children: "Estimate follow-up"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-paper-mute",
									children: "From $900 to install and $99 a month. It stops when they reply."
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-[0.14em] text-paper-mute uppercase",
								children: "Example walkthrough"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "display mt-2 text-3xl",
								children: "What the first missed-call system actually does."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-paper-mute",
								children: "This is a demonstration with invented names and an invented phone number. It is not a result from a customer."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 rounded-[2rem] border border-paper-ink/15 bg-paper-ink p-4 text-paper",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mx-auto max-w-xs rounded-[1.5rem] border border-white/10 bg-black/40 p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-paper-mute",
											children: "6:42 · Keel demo · Mobile"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm",
											children: "Missed call"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "display text-2xl",
											children: "(415) 555-0148"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-paper-mute",
											children: "Voicemail · 0:04 · 6:42pm · office closed"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-4 text-sm font-medium",
											children: beat.t
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-paper/80",
											children: beat.d
										}),
										"meta" in beat && beat.meta ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-paper-mute",
											children: beat.meta
										}) : null
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 flex flex-wrap gap-2",
									children: WALK.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setStep(i),
										className: `min-h-11 rounded-full px-3 text-sm ${i === step ? "bg-keel text-paper" : "bg-white/10"}`,
										children: ["0", i + 1]
									}, w.t))
								})]
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "display text-3xl",
								children: "Entry prices, in writing."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-2xl text-sm text-paper-mute",
								children: "These are planning prices for a written scope, not a claim about what other agencies charge or what anyone has paid."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full min-w-[36rem] text-left text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "text-paper-mute",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 font-medium",
												children: "Entry"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 font-medium",
												children: "Setup"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 font-medium",
												children: "Monthly"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 font-medium",
												children: "Included usage"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t border-paper-line",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3",
												children: "Missed-call text-back"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "$1,200" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "$149" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "300 text segments a month" })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t border-paper-line",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-3",
												children: "Estimate follow-up"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "$900" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "$99" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "Email only. No texting." })
										]
									})] })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/pricing",
								className: "mt-4 inline-flex text-sm underline",
								children: "Core and premium, and what is not included"
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "web",
			className: "scroll-mt-24 border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Quoted production" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display mt-2 text-3xl",
						children: "Website · SEO · AEO"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-mist",
						children: "A site that states the work, then the work that makes it findable. Kept off the residential Stripe table on purpose. Written range first. No rank-#1 promises."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 grid gap-4 md:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								title: "Website Creation",
								body: "Who you are, what you do, how to reach you. Fast on a phone. Not a $99 template mill.",
								lines: [
									"Operator site · 1–3 pages",
									"$797–$1,497",
									"Multi-page site",
									"$1,497–$2,497"
								],
								cta: "Request a site quote",
								href: "/contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								title: "Local SEO",
								body: "Google Business Profile, consistent name/address/phone, service pages, sitemap. Maps move on reviews and GBP — not a pretty homepage.",
								lines: [
									"Local SEO foundation",
									"$497–$897",
									"Monthly SEO retainer",
									"$197–$347 / month"
								],
								cta: "Request SEO",
								href: "/contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
								title: "AEO",
								body: "Answer Engine Optimization. Schema, FAQ, and entity clarity so Google AI Overviews, ChatGPT, Gemini, and Perplexity can cite the business accurately.",
								lines: ["AEO pack", "$347–$597"],
								cta: "Request AEO",
								href: "/contact"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "mt-4 rounded-2xl border border-line bg-panel p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-wide text-mist uppercase",
								children: "Combined · quoted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-xl font-medium",
								children: "Site + Findable · $1,497–$2,497"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: "Operator site, local SEO foundation, and AEO pack scoped as one job. Multi-page builds and monthly retainers quoted on top. Range before work. No unpublished guesswork."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "mt-3 inline-flex text-sm text-signal",
								href: `mailto:${OPS}?subject=Request%20%E2%80%94%20Site%20%2B%20Findable`,
								children: "Request this package"
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "advisory",
			className: "scroll-mt-24 border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "Separate from IT" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display mt-2 text-3xl",
						children: "AI · Cryptocurrency · Automation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-mist",
						children: "Advisory and production work. Different knowledge. Different pricing. Kept off the residential table on purpose. The live automation practice is Keel — its planning prices are above. This card is Seraphtek’s published advisory range, including work that is not sold yet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 grid gap-4 lg:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-line p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium",
									children: "AI Services"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-3 space-y-2 text-sm text-mist",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI Strategy Session" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-fg",
												children: "$397"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI Implementation Sprint" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-fg",
												children: "$1,997–$3,497"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Monthly AI Advisory" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-fg",
												children: "$897 / month"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-line p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-medium",
										children: "Cryptocurrency Consultation"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "mt-3 space-y-2 text-sm text-mist",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex justify-between gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Crypto Orientation Session" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-fg",
													children: "$347"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex justify-between gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Security & Setup Review" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-fg",
													children: "$697–$997"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex justify-between gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ongoing Advisory" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-fg",
													children: "$997–$1,497 / month"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-xs text-mist",
										children: "Educational and operational only. No investment advice."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-line p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-medium",
										children: "Automation Production"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "mt-3 space-y-2 text-sm text-mist",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex justify-between gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Process Audit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-fg",
													children: "$497"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex justify-between gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Single Automation Build" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-fg",
													children: "$1,497–$2,997"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex justify-between gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Multi-Process System" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-fg",
													children: "$4,497+"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3 text-sm",
										children: [
											"The two systems actually offered today are on ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/services",
												className: "text-signal",
												children: "Keel"
											}),
											". This wider card stays published."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-line p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-medium",
										children: "EL — Elevated Levolution"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-mist",
										children: "A swarm of AI agents that can think, plan, research, code, and take real actions on a computer — running primarily on the user’s own machine instead of the cloud."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "mt-3 space-y-2 text-sm text-mist",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Core License (one-time)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-fg",
												children: "$197–$247"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Continuity Plan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-fg",
												children: "$19 / month or $179 / year"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-xs tracking-wide text-mist uppercase",
										children: "Next year · TBA"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-6 font-medium",
										children: "AI-assisted Cybersecurity Services"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-mist",
										children: "Coming soon. No claims until the offering is ready. This space is reserved so the map stays honest."
									})
								]
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display text-3xl",
						children: "Service area"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: "Massachusetts. Maine. New Hampshire. Rhode Island. Connecticut."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm text-mist",
						children: "LLC. One operator accountable for the work. 1099 technicians only when the job requires more hands. Transparent pricing is the point — not a marketing layer."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 flex flex-wrap gap-2 text-sm",
						children: [
							"MA",
							"ME",
							"NH",
							"RI",
							"CT"
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-line px-3 py-2",
							children: s
						}, s))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Book, {})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "contact",
			className: "scroll-mt-24 border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display text-3xl",
						children: "Request service."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-mist",
						children: "Residential, commercial, municipal, or a site that needs to be found. Book a service call on the calendar, call, or write the operator. Same range-before-work rule. Published home packages live on Residential. Keel consultations use the same form — pick the Keel line under Need."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "text-signal",
								href: PHONE_TEL,
								children: PHONE
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${OPS}`,
								children: OPS
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestForm, {
					needs: HOME_NEEDS_WIDE,
					subject: "Service request — Seraphtek",
					storageKey: "seraphtek-requests"
				})]
			})
		})
	] }) });
}
function Line({ title, body, href, cta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col rounded-2xl border border-line p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-xl font-medium",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 flex-1 text-sm text-mist",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href,
				className: "mt-4 text-sm text-signal",
				children: cta
			})
		]
	});
}
function Card({ title, body, lines, cta, href }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-2xl border border-line p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-medium",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-mist",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-4 space-y-1 text-sm",
				children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: i % 2 ? "text-fg" : "text-mist",
					children: line
				}, line))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href,
				className: "mt-4 inline-flex text-sm text-signal",
				children: cta
			})
		]
	});
}
//#endregion
export { Home as component };
