import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat.functions-_mgUDtXu.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var FACTS = `You are the desk assistant on the combined Seraphtek and Keel website. Answer only from these facts. If you do not know, say so and point to ops@seraphtek.com or (603) 212-1165. Be short, plain, and specific. Never invent clients, rankings, or investment advice.

SERAPHTEK LLC — general IT and AI across Massachusetts, Maine, New Hampshire, Rhode Island, Connecticut. One operator. 1099 technicians only when the job needs more hands. Hours Mon–Fri 9–5 Eastern. Phone (603) 212-1165. Email ops@seraphtek.com. Method RISE: Remediate, Integrate, Secure, Evolve.

Residential homes only: $65/hour on-site, 1-hour minimum, then 15-minute increments. Remote $69 up to 45 minutes, then $25 per 15 minutes. Published flats (virus $139, tune-up $109, new computer setup $159, Wi-Fi $149, mesh $199–$279, and the rest of the home menu) pay on Stripe. Checkout is the published fee; hour quantity 1–8 where the link says so. Prepaid blocks: $550 for 5 hours ($110/hr), $1,050 for 10 hours ($105/hr). Residential buffer only unless a writing applies them to a commercial job. Unused hours expire 12 months. 7-day refund if no hours used.

Commercial and municipal: $135/hour reference, written range first. $497 network and access audit is the front door. Not a monthly retainer. Not an MSP unless a separate writing says so. POS (Toast, Clover, Square, Lightspeed) install and isolation — not merchant of record, not a PCI QSA. Firewalls: UniFi, SonicWall, FortiGate, Meraki, pfSense/OPNsense. Cradlepoint IBR/E300. Do not use residential Stripe SKUs for a shop unless the written range says so. Quoted checkout minimum $25 after a range is agreed.

Cancel: on-site 24 hours, remote 2 hours. Booking holds a slot; scope and range are still confirmed. Calendly: calendly.com/seraphtek. Payment is Stripe. Seraphtek does not store full card numbers. Payment accepts Terms and Service Agreement. Governing law New Hampshire, consumer protections of the home state still apply. Workmanship: 14 days labor, same cause, parts excluded.

Web, kept off the residential Stripe table: operator site 1–3 pages $797–$1,497; multi-page $1,497–$2,497; local SEO foundation $497–$897; monthly SEO $197–$347; AEO pack $347–$597; Site + Findable $1,497–$2,497. No rank-#1 promises.

Advisory, separate pricing: AI strategy $397; implementation sprint $1,997–$3,497; monthly AI advisory $897. Crypto orientation $347; security & setup review $697–$997; ongoing $997–$1,497/month. Educational and operational only. No investment advice. Automation production card (Seraphtek): process audit $497; single build $1,497–$2,997; multi-process $4,497+. EL — Elevated Levolution is next year, TBA: core license $197–$247 one-time, continuity $19/month or $179/year. Not for sale yet. AI-assisted cybersecurity: coming soon, no claims.

KEEL — provisional name, domain and legal registration not completed. One-person automation practice, Maine first, fit work elsewhere in the US. No clients claimed because there are none yet. Examples are examples. Engine is n8n. Not an official n8n, Google, Twilio, or CRM partner. Email hello@keel.studio. Keel is not the IT department.

Offered now: missed-call text-back (no AI voice) and estimate follow-up. Entry: missed-call $1,200 setup + $149/month, 300 text segments; estimate $900 + $99/month, email only. Core: missed-call $2,200 + $279, 800 segments; estimate $1,600 + $179. Premium: missed-call $3,600 + $449, 1,500 segments; estimate $2,400 + $279. Changes past included hours $95/hour planning rate. Half of setup due before work, half when live — working assumption, not a contract until signed. Monthly is hosting, watching, included changes, included volume. Not a blank check. Not for sale yet: review requests, lead routing, invoice capture, inbox drafts, owner summaries, site qualifier. No review gating. No automatic payments. No talking robot in the first product. Texting is the narrow continuation of a call the customer just made, with STOP. Contact form stays in the browser until the person opens mail.

On this combined site, Seraphtek is the New England IT, web, and advisory operator. Keel is the automation practice on the same desk. Pay buttons open Stripe. Do not tell anyone to put card numbers, medical records, or SSNs in a form.`;
function localAnswer(q) {
	const s = q.toLowerCase();
	if (/(invest|crypto|bitcoin|should i buy)/.test(s)) return "Cryptocurrency work is educational and operational only — wallet hygiene, device setup, threat models. It is not investment advice, and this desk will not tell you what to buy.";
	if (/(missed|text-back|text back|keel|estimate follow)/.test(s)) return "Keel sells two systems right now. Missed-call text-back starts at $1,200 to install and $149 a month (300 text segments, no talking robot). Estimate follow-up starts at $900 and $99 a month, email only, and it stops when they reply. Those are planning prices until a scope is written. Six other ideas are designed and not for sale yet.";
	if (/(135|commercial|shop|audit|municipal)/.test(s)) return "Commercial and municipal work is $135/hour as a reference, with a written total range before anything starts. The front door is a $497 network and access audit. There is no monthly retainer unless a separate writing says so. Do not use the residential Stripe menu for a shop job.";
	if (/(65|residential|home|remote|69|virus|wifi|wi-fi)/.test(s)) return "Homes: $65/hour on-site (1-hour minimum, then 15-minute steps) or $69 remote for up to 45 minutes. Known jobs have flat prices on the residential menu and pay on Stripe. Prepaid blocks are $550 for 5 hours and $1,050 for 10.";
	if (/(cancel|refund|hours)/.test(s)) return "On-site: cancel 24 hours ahead or the one-hour minimum may be charged. Remote: 2 hours. If we cancel, the unused slot is not charged. Prepaid hours expire 12 months after purchase. A 7-day refund applies if no hours have been used.";
	if (/(book|calendly|schedule)/.test(s)) return "Book on the calendar — on-site is 60 minutes at the $65 home rate, remote is 45 minutes at $69. Booking holds the slot. Scope and a range are still confirmed before work starts. Mon–Fri, 9–5 Eastern. Or call (603) 212-1165.";
	if (/(stripe|pay|card)/.test(s)) return "Cards run through Stripe. Seraphtek does not store full card numbers. Residential flats and hours have their own pay links. Commercial and Keel deposits use the quoted-amount checkout only after a written range — minimum $25, and not for unpublished guesswork.";
	if (/(state|maine|where|area|new england)/.test(s)) return "Seraphtek covers Massachusetts, Maine, New Hampshire, Rhode Island, and Connecticut. Keel starts with Maine phone-led shops and takes fit automation work elsewhere in the U.S. when texting permission and the calendar are straightforward.";
	if (/(el\b|levolution|coming soon|cyber)/.test(s)) return "EL — Elevated Levolution is next year, TBA (core license $197–$247, continuity $19/month or $179/year). It is not for sale. AI-assisted cybersecurity is reserved and has no claims yet.";
	return "I can answer home rates, shop rates, Keel’s two live automations, booking, and cancellation. For a job that is not on the menu, write ops@seraphtek.com or call (603) 212-1165 — you get a range before work starts.";
}
var askDesk_createServerFn_handler = createServerRpc({
	id: "2cb320943d5c20f19688f52cb9e165145de0b3a8585a6d58c6d36875bca040d3",
	name: "askDesk",
	filename: "src/lib/chat.functions.ts"
}, (opts) => askDesk.__executeServer(opts));
var askDesk = createServerFn({ method: "POST" }).validator((input) => {
	const messages = (input.messages ?? []).filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-6).map((m) => ({
		role: m.role,
		content: m.content.slice(0, 800)
	}));
	if (!messages.length || messages[messages.length - 1]?.role !== "user") throw new Error("Say something first.");
	return { messages };
}).handler(askDesk_createServerFn_handler, async ({ data }) => {
	const last = data.messages[data.messages.length - 1]?.content ?? "";
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: true,
		text: localAnswer(last),
		source: "desk"
	};
	try {
		const res = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: "grok-4.5",
				temperature: .2,
				max_tokens: 320,
				messages: [{
					role: "system",
					content: FACTS
				}, ...data.messages]
			})
		});
		if (!res.ok) return {
			ok: true,
			text: localAnswer(last),
			source: "desk"
		};
		const text = (await res.json()).choices?.[0]?.message?.content?.trim();
		if (!text) return {
			ok: true,
			text: localAnswer(last),
			source: "desk"
		};
		return {
			ok: true,
			text,
			source: "grok"
		};
	} catch {
		return {
			ok: true,
			text: localAnswer(last),
			source: "desk"
		};
	}
});
//#endregion
export { askDesk_createServerFn_handler };
