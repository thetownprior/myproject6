import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { i as Menu, r as MessageCircle, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-DWBLB2_o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHONE = "(603) 212-1165";
var PHONE_TEL = "tel:+16032121165";
var OPS = "ops@seraphtek.com";
var KEEL_MAIL = "hello@keel.studio";
var QUOTED = "https://buy.stripe.com/6oUeVdbU85gC8Xd2335EY0a";
var CAL_ON = "https://calendly.com/seraphtek/on-site-service-call";
var CAL = "https://calendly.com/seraphtek";
var STATES = [
	"MA",
	"ME",
	"NH",
	"RI",
	"CT"
];
var HOME_HOURLY = {
	onsite: {
		name: "Residential on-site",
		price: "$65",
		unit: "per hour",
		lines: [
			"Homes only. 1-hour minimum. Up to 8 hours at checkout.",
			"Billed in 15-minute increments after the hour.",
			"Travel included inside primary service zones.",
			"Travel fee quoted in advance outside those zones."
		],
		href: "https://buy.stripe.com/14AaEX8HW4cy3CT8rr5EY0b"
	},
	remote: {
		name: "Remote support",
		price: "$69",
		unit: "per session",
		lines: [
			"Up to 45 minutes. Additional time $25 per 15 minutes.",
			"Software, virus checks, email, basic Wi-Fi, printers.",
			"Default path when the job does not need a visit."
		],
		href: "https://buy.stripe.com/9B6fZh4rGgZk8XdePP5EY01"
	}
};
var HOME_FLATS = [
	{
		group: "Devices & cleanup",
		name: "Virus / Malware Removal",
		price: "$139",
		href: "https://buy.stripe.com/6oU28raQ4cJ45L14bb5EY0j"
	},
	{
		group: "Devices & cleanup",
		name: "Computer Tune-up / Speed Boost",
		price: "$109",
		href: "https://buy.stripe.com/aFa28r7DS24qc9p6jj5EY0k"
	},
	{
		group: "Devices & cleanup",
		name: "New Computer Setup + Data Transfer",
		price: "$159",
		href: "https://buy.stripe.com/bJe9AT5vK38u5L17nn5EY0l"
	},
	{
		group: "Devices & cleanup",
		name: "Windows / OS reinstall",
		price: "$159–$199",
		href: "https://buy.stripe.com/6oU00jbU8bF0c9pePP5EY0o"
	},
	{
		group: "Devices & cleanup",
		name: "RAM or SSD upgrade (labor)",
		price: "$129 + parts",
		href: "https://buy.stripe.com/14AfZhaQ424q6P55ff5EY0p"
	},
	{
		group: "Devices & cleanup",
		name: "Data transfer / drive clone",
		price: "$129–$179",
		href: "https://buy.stripe.com/aFaaEXgaoeRc0qH7nn5EY0q"
	},
	{
		group: "Devices & cleanup",
		name: "Dual-monitor / USB-C dock setup",
		price: "$99–$149",
		href: "https://buy.stripe.com/9B6eVd0bqaAWgpF9vv5EY0r"
	},
	{
		group: "Devices & cleanup",
		name: "Secure wipe of old PC",
		price: "$99",
		href: "https://buy.stripe.com/6oU9AT2jygZkflBgXX5EY0m"
	},
	{
		group: "Home network",
		name: "Home Wi-Fi / Router Setup",
		price: "$149",
		href: "https://buy.stripe.com/cNi8wPaQ44cy3CT3775EY0i"
	},
	{
		group: "Home network",
		name: "Mesh Wi-Fi System Install",
		price: "$199–$279",
		href: "https://buy.stripe.com/6oU3cvaQ4aAW5L1azz5EY0y"
	},
	{
		group: "Home network",
		name: "Network Optimization / Dead Zone Fix",
		price: "$149–$199",
		href: "https://buy.stripe.com/5kQ8wPf6k5gC2yP3775EY0z"
	},
	{
		group: "Home network",
		name: "Router replacement / ISP gateway to bridge",
		price: "$149–$199",
		href: "https://buy.stripe.com/00waEXgao5gCddtazz5EY0A"
	},
	{
		group: "Home network",
		name: "Home office workstation setup",
		price: "$179–$249",
		href: "https://buy.stripe.com/8x24gz2jy24q3CTbDD5EY0B"
	},
	{
		group: "Home network",
		name: "Home NAS (Synology / QNAP) first setup",
		price: "$199–$279",
		note: "NAS hardware extra.",
		href: "https://buy.stripe.com/4gM14ngaodN83CT0YZ5EY0C"
	},
	{
		group: "Home network",
		name: "MoCA or powerline for a dead room",
		price: "$129–$179",
		href: "https://buy.stripe.com/14AfZh1fueRc8Xd3775EY0D"
	},
	{
		group: "Accounts & backup",
		name: "Email / Account Setup",
		price: "$89",
		href: "https://buy.stripe.com/eVqdR94rG38ub5lgXX5EY0n"
	},
	{
		group: "Accounts & backup",
		name: "Password manager + 2FA cleanup",
		price: "$99",
		href: "https://buy.stripe.com/aFa9ATbU810ma1h9vv5EY0t"
	},
	{
		group: "Accounts & backup",
		name: "Parental controls / family DNS",
		price: "$89",
		href: "https://buy.stripe.com/00w28rgaofVg7T9bDD5EY0u"
	},
	{
		group: "Accounts & backup",
		name: "Family sharing (Apple / Google)",
		price: "$89",
		href: "https://buy.stripe.com/bJecN5gaodN87T96jj5EY0v"
	},
	{
		group: "Accounts & backup",
		name: "Hacked email / account recovery",
		price: "$129–$179",
		href: "https://buy.stripe.com/9B6cN50bqcJ40qH5ff5EY0E"
	},
	{
		group: "Accounts & backup",
		name: "Local backup + cloud backup setup",
		price: "$149–$199",
		href: "https://buy.stripe.com/28EeVdgaoaAW7T9bDD5EY0F"
	},
	{
		group: "Home extras",
		name: "Printer Setup",
		price: "$89",
		href: "https://buy.stripe.com/28EcN5f6k24q5L19vv5EY0s"
	},
	{
		group: "Home extras",
		name: "Home camera / video doorbell setup",
		price: "$129–$179",
		href: "https://buy.stripe.com/fZu9ATe2gcJ4b5l8rr5EY0G"
	},
	{
		group: "Home extras",
		name: "Smart TV / streaming device setup",
		price: "$89–$129",
		href: "https://buy.stripe.com/6oU00jgaogZka1h9vv5EY0H"
	},
	{
		group: "Home extras",
		name: "Phone or tablet setup & transfer",
		price: "$109",
		href: "https://buy.stripe.com/7sY28rf6kgZkddtcHH5EY0w"
	},
	{
		group: "Home extras",
		name: "UPS at the desk or closet",
		price: "$89 + hardware",
		href: "https://buy.stripe.com/dRmaEXf6kcJ46P58rr5EY0I"
	},
	{
		group: "Home extras",
		name: "Accessibility / simplified home PC",
		price: "$109",
		href: "https://buy.stripe.com/5kQ5kD2jy5gC6P50YZ5EY0x"
	}
];
var PREPAID = [{
	name: "Prepaid hours",
	hours: "5 hours",
	price: "$550",
	note: "Effective $110/hr. 7-day unused refund if no hours have been used.",
	href: "https://buy.stripe.com/14A00jbU8fVg3CT7nn5EY08"
}, {
	name: "Prepaid hours",
	hours: "10 hours",
	price: "$1,050",
	note: "Effective $105/hr. Same unused-refund rule. Not transferable.",
	href: "https://buy.stripe.com/eVq9ATgao6kG5L1ePP5EY09"
}];
var SHOP_HOURLY = {
	name: "On-site support · reference",
	price: "$135",
	unit: "per hour",
	lines: [
		"1-hour minimum, then 15-minute increments.",
		"Written range before work starts.",
		"Travel included inside the confirmed zone.",
		"Not paid on the residential hour checkout unless the writing says so."
	],
	href: "https://buy.stripe.com/dRmdR96zO24q4GX4bb5EY14"
};
var AUDIT = {
	name: "Network and access audit",
	price: "$497",
	href: "https://buy.stripe.com/5kQ7sL5vKgZkc9p9vv5EY0O"
};
var SHOP_JOBS = [
	{
		group: "Workstations & seats",
		name: "Staff workstation setup + data transfer",
		price: "$199–$279",
		href: "https://buy.stripe.com/7sYeVd2jy10ma1h5ff5EY0J"
	},
	{
		group: "Workstations & seats",
		name: "Hire / term checklist (one seat)",
		price: "$149–$199",
		href: "https://buy.stripe.com/28E6oH4rGbF0gpFePP5EY0K"
	},
	{
		group: "Workstations & seats",
		name: "Workstation malware cleanup",
		price: "$179–$249",
		href: "https://buy.stripe.com/aFa6oH7DSfVg8XdbDD5EY0L"
	},
	{
		group: "Workstations & seats",
		name: "Microsoft 365 user add or offboard",
		price: "$99–$149",
		href: "https://buy.stripe.com/9B6cN59M0aAW8Xd9vv5EY0M"
	},
	{
		group: "Workstations & seats",
		name: "Secure wipe of retired workstation",
		price: "$99–$149",
		href: "https://buy.stripe.com/14A28re2gfVg8XdcHH5EY0N"
	},
	{
		group: "Network & closet",
		name: "Network and access audit",
		price: "$497",
		href: AUDIT.href
	},
	{
		group: "Network & closet",
		name: "Staff vs guest Wi-Fi split",
		price: "$249–$349",
		href: "https://buy.stripe.com/fZucN53nC38uehx3775EY0P"
	},
	{
		group: "Network & closet",
		name: "Extra AP / dead-zone fill",
		price: "$199–$279",
		href: "https://buy.stripe.com/aFaeVd3nCdN86P5ePP5EY0Q"
	},
	{
		group: "Network & closet",
		name: "Guest captive portal",
		price: "$199–$279",
		href: "https://buy.stripe.com/6oU00jf6kdN82yP6jj5EY0R"
	},
	{
		group: "Network & closet",
		name: "PoE switch / closet tidy",
		price: "$249–$397",
		href: "https://buy.stripe.com/fZubJ1bU88sO8Xd8rr5EY0S"
	},
	{
		group: "Network & closet",
		name: "Remote-staff VPN (one site)",
		price: "$249–$397",
		href: "https://buy.stripe.com/aFa9AT3nCfVg6P57nn5EY0T"
	},
	{
		group: "Floor gear",
		name: "Business printer / scan-to-folder",
		price: "$129–$179",
		href: "https://buy.stripe.com/bJedR9f6k5gC2yPePP5EY0U"
	},
	{
		group: "Floor gear",
		name: "Camera / NVR add",
		price: "$199–$349",
		href: "https://buy.stripe.com/6oU7sLaQ4cJ4ehx6jj5EY0V"
	},
	{
		group: "Floor gear",
		name: "Conference / Zoom-Teams room",
		price: "$199–$349",
		note: "Display and camera hardware extra if not already on site.",
		href: "https://buy.stripe.com/4gM28r3nC10mb5l0YZ5EY0W"
	},
	{
		group: "Floor gear",
		name: "After-hours POS cutover",
		price: "$497 start",
		note: "Starting checkout. Larger scope is requoted.",
		href: "https://buy.stripe.com/cNi00jcYceRc3CT6jj5EY0X"
	},
	{
		group: "Floor gear",
		name: "Firewall / Cradlepoint install",
		price: "$497 start",
		note: "Starting checkout. Larger scope is requoted.",
		href: "https://buy.stripe.com/14A14n7DS10m6P52335EY0Y"
	},
	{
		group: "Identity & continuity",
		name: "Microsoft 365 tenant standup",
		price: "$349–$597",
		href: "https://buy.stripe.com/4gM28r3nC38u8Xd9vv5EY0Z"
	},
	{
		group: "Identity & continuity",
		name: "Domain / DNS / email cutover",
		price: "$199–$349",
		href: "https://buy.stripe.com/7sY00jf6kgZk1uLbDD5EY10"
	},
	{
		group: "Identity & continuity",
		name: "Shared NAS / file server first setup",
		price: "$349–$497",
		note: "NAS hardware extra.",
		href: "https://buy.stripe.com/5kQ4gz6zOcJ4c9pePP5EY11"
	},
	{
		group: "Identity & continuity",
		name: "Backup + restore test",
		price: "$249–$397",
		href: "https://buy.stripe.com/dRm7sLf6k4cy7T90YZ5EY12"
	},
	{
		group: "Identity & continuity",
		name: "New location network standup",
		price: "$497 start",
		note: "Starting checkout. Larger scope is requoted.",
		href: "https://buy.stripe.com/3cI9AT3nC8sOgpF0YZ5EY13"
	}
];
var HOME_NEEDS = [
	"Residential — On-site",
	"Residential — Remote",
	"Virus / Malware Removal",
	"Computer Tune-up",
	"New Computer Setup",
	"Wi-Fi / Mesh / Dead zone",
	"Router replacement / ISP bridge",
	"Home NAS",
	"Backup / drive clone",
	"Hacked email / account recovery",
	"Home camera / doorbell",
	"OS reinstall",
	"Secure wipe of old PC",
	"Other home job"
];
var SHOP_NEEDS = [
	"Network / access audit",
	"Staff workstation setup",
	"Hire / term checklist",
	"Staff vs guest Wi-Fi",
	"Microsoft 365 add / offboard",
	"Shared NAS / file server",
	"Remote-staff VPN",
	"Conference / Zoom-Teams room",
	"POS / payment floor",
	"Server / NAS / backup",
	"Firewall / Cradlepoint / topology",
	"Camera / NVR",
	"Property portfolio",
	"MSP overflow",
	"Other scoped job"
];
var HOME_NEEDS_WIDE = [
	"Residential — On-site",
	"Residential — Remote",
	"Commercial inquiry",
	"Municipal inquiry",
	"Virus / Malware Removal",
	"Computer Tune-up",
	"New Computer Setup",
	"Wi-Fi / Mesh / Dead zone",
	"Backup / drive clone",
	"Home camera / doorbell",
	"OS reinstall",
	"Home NAS",
	"Hacked email / account recovery",
	"Secure wipe of old PC",
	"Website creation",
	"Local SEO",
	"AEO — Answer Engine Optimization",
	"Site + Findable (web + SEO + AEO)",
	"AI / Automation / Crypto advisory",
	"Keel — Missed-call text-back",
	"Keel — Estimate follow-up"
];
var KEEL_OFFERS = [{
	id: "missed",
	name: "Missed-call text-back",
	sold: true,
	blurb: "A missed call gets one clear text and a way to book.",
	detail: "The first version does not use an AI voice. A missed call sends one text, in your wording, with a booking link and STOP. A person confirms the appointment.",
	who: "Plumbers, HVAC, auto shops, dental offices, and other phone-led businesses.",
	price: "Planning prices start at $1,200 to install and $149 a month. Not a market average."
}, {
	id: "estimate",
	name: "Estimate follow-up",
	sold: true,
	blurb: "An estimate is followed until they reply or the job changes.",
	detail: "A short sequence by email, and by text only where you already have permission. It stops when they reply or you mark the estimate won or lost.",
	who: "Contractors, landscapers, and other businesses that send estimates.",
	price: "Planning prices start at $900 to install and $99 a month. Not a market average."
}];
var KEEL_LATER = [
	{
		name: "Review requests",
		body: "Designed, not sold yet. The ask goes to every completed job. No incentive, no filtering out unhappy customers, no asking only the people who seemed pleased.",
		range: "Original planning range was $500–$1,500 setup and $50–$200 a month. Not verified sales."
	},
	{
		name: "Lead capture and routing",
		body: "Designed, not sold yet. Authorized sources only. The rules for who is qualified are written down, not hidden in a model.",
		range: "Original planning range was $1,000–$3,000 setup and $150–$400 a month."
	},
	{
		name: "Invoice capture",
		body: "Designed, not sold yet. Uncertain reads are flagged. Nothing is paid automatically.",
		range: "Original planning range was $1,200–$2,500 setup and $150–$300 a month."
	},
	{
		name: "Inbox drafts",
		body: "Designed, not sold yet. Drafts are not sent on their own in the first version.",
		range: "No fixed public price yet. Scoped after looking at the inbox."
	},
	{
		name: "Owner summaries",
		body: "Designed, not sold yet. A natural add-on once another system is already running.",
		range: "Original note: lower setup, useful as part of a monthly plan. Not a published package yet."
	},
	{
		name: "Site qualifier",
		body: "Designed, not sold yet. Answers come from a page you approve. If it is unsure, a person gets the thread.",
		range: "Original planning range was $1,000–$2,500 setup and $150–$300 a month."
	}
];
var KEEL_TIERS = [
	{
		id: "entry",
		label: "Entry",
		lede: "One location. One trigger. A person still confirms anything that matters.",
		time: "Usually one week after the tools and the wording are in hand.",
		changes: "About half an hour of changes included each month. Past that, changes are quoted at $95 an hour. That rate is a planning figure, not a surveyed market rate.",
		rows: [{
			name: "Missed-call text-back",
			setup: "$1,200",
			monthly: "$149",
			included: "300 text segments a month",
			points: [
				"One text after a missed call, in wording you approve",
				"A link to the calendar or booking page you already use",
				"STOP language on every text",
				"An alert if the text fails",
				"Two weeks of tuning after it goes live"
			]
		}, {
			name: "Estimate follow-up",
			setup: "$900",
			monthly: "$99",
			included: "Email only. No texting.",
			points: [
				"Two follow-ups after an estimate is sent",
				"The sequence stops when they reply",
				"You can turn a single estimate off",
				"A note when a follow-up bounces"
			]
		}]
	},
	{
		id: "core",
		label: "Core",
		lede: "The version most phone and estimate businesses actually need.",
		time: "Usually two weeks.",
		changes: "About an hour and a half of changes included each month. Past that, $95 an hour — a planning figure, not a surveyed market rate.",
		rows: [{
			name: "Missed-call text-back",
			setup: "$2,200",
			monthly: "$279",
			included: "800 text segments a month",
			points: [
				"Everything in Entry",
				"A few questions by text, then a person confirms the time",
				"After-hours versus open-hours wording",
				"A log you can read without opening the builder",
				"A written runbook"
			]
		}, {
			name: "Estimate follow-up",
			setup: "$1,600",
			monthly: "$179",
			included: "Email, plus text only to numbers you already have permission to text",
			points: [
				"Everything in Entry",
				"Stops when the estimate is marked won, lost, or expired",
				"An alert when a reply needs a person",
				"One pipeline, one brand voice"
			]
		}]
	},
	{
		id: "premium",
		label: "Premium",
		lede: "Two locations, tighter rules, or a second pipeline. Still not unlimited work.",
		time: "Usually two to three weeks.",
		changes: "About three hours of changes included each month. Past that, $95 an hour.",
		rows: [{
			name: "Missed-call text-back",
			setup: "$3,600",
			monthly: "$449",
			included: "1,500 text segments a month",
			points: [
				"Everything in Core",
				"A second number or a second location",
				"A short note drafted for the technician, which you can ignore",
				"A monthly review of what was missed and what booked"
			]
		}, {
			name: "Estimate follow-up",
			setup: "$2,400",
			monthly: "$279",
			included: "Two pipelines, for example residential and commercial",
			points: [
				"Everything in Core",
				"A second sequence with its own timing",
				"Status read from the sheet or CRM you already use",
				"A monthly count of estimates touched and replies received"
			]
		}]
	}
];
var KEEL_HURTS = [
	"Missed-call text-back",
	"Estimate follow-up",
	"Review requests (not offered yet)",
	"Lead capture and routing (not offered yet)",
	"Invoice capture (not offered yet)",
	"Inbox drafts (not offered yet)",
	"Owner summaries (not offered yet)",
	"Site qualifier (not offered yet)"
];
var WALK = [
	{
		t: "The call lands on voicemail",
		d: "A water-heater leak. Nobody is at the desk to pick up.",
		meta: "(415) 555-0148 · Voicemail 0:04 · 6:42pm · office closed"
	},
	{
		t: "A text goes out in your voice",
		d: "The number was not texted in the last few hours. One approved text goes out, with STOP and a booking link."
	},
	{
		t: "It asks only what you need",
		d: "A reply can collect a preferred time. No talking robot in this version."
	},
	{
		t: "Thursday is on the calendar",
		d: "A person confirms the appointment. The system does not invent a booking."
	},
	{
		t: "You hear about it once it’s real",
		d: "Failures notify you. They do not fail silently."
	}
];
var KEEL_FAQ = [
	["Are these prices what businesses usually pay?", "No. They are Keel’s planning prices. Public agency prices online in 2026 range from a few hundred dollars for a single workflow to several thousand. That spread is not a verified average of closed sales."],
	["Will a robot answer my phone?", "Not in the first product. A missed call gets a text. A person confirms the appointment. Voice agents add recording, consent, and per-minute cost, and they wait."],
	["Can you text my customers?", "A single text continuing a call the customer just made is the narrow product. Marketing sequences need permission you can show. Promotional blasts are out of scope. This is not legal advice; a campaign still needs a proper texting registration with the carrier."],
	["Can you get me more five-star reviews?", "Not by asking only happy people, and not by offering a discount for a review. Google’s Maps policy prohibits both. That service is not sold yet, and when it is, every completed job is asked the same way."],
	["Do I have to learn n8n?", "No. You approve wording and rules. You do not get a login to edit the workflow on a hosted instance. If the system is installed on a server you own, your access is whatever we agree in writing."],
	["Where does the data sit?", "In the tools you already use, plus the automation log. Customer lists are not sold. The contact form on this website stays in your browser until you choose to email it."],
	["What if I cancel?", "The monthly plan is cancelable. You keep the approved message copy and the runbook. Workflow files are exported to you if the contract says so. Hosting stops when the monthly stops."],
	["Do you pay my bills with the invoice tool?", "No. That service is not offered yet. The design flags uncertain reads and never sends a payment on its own."]
];
var SHOP_FAQ = [
	["How much does commercial IT support cost with Seraphtek?", "Commercial work is quoted as a written total range before it starts. Published reference is $135 per hour on-site with a one-hour minimum, then 15-minute increments. Known jobs — workstations, Wi-Fi, printers, NAS, VPN, conference rooms — have published ranges on the commercial page. Still request first, then pay the quoted checkout. The $497 network and access audit is the front door when you want a punch list first. Do not use residential package checkouts for a commercial job unless the written range says those SKUs apply."],
	["Do you require a monthly retainer?", "No. Scoped work. Written range first. Seraphtek is an independent contractor, not your in-house IT department and not an MSP under a monthly retainer unless a separate writing says so."],
	["Do prepaid hour blocks apply to commercial work?", "No, not by default. The $550 / 5-hour and $1,050 / 10-hour blocks are a standing residential buffer. They apply to a commercial job only when the written range for that job says so. They are not a retainer, not transferable, and unused hours expire 12 months after purchase."],
	["Do you work on POS systems?", "Yes. Toast, Clover, Square, and Lightspeed-class cutover — registers, receipt printers, cash drawers, payment terminals, and payment-network isolation so POS is not on guest Wi-Fi. Seraphtek is not the merchant of record and does not perform PCI QSA audits. Payment-card, medical, or student data jobs need a written addendum before work starts."],
	["Do you configure firewalls and Cradlepoint?", "Yes. Firewall install or rebuild on UniFi, SonicWall, FortiGate, Meraki, and pfSense / OPNsense, plus Cradlepoint IBR / E300-class SIM, APN, primary LTE or failover, and dual-WAN."],
	["Which states do you cover?", "Massachusetts, Maine, New Hampshire, Rhode Island, and Connecticut. Travel inside the zone confirmed at booking is included in the hourly rate. Travel outside that zone is quoted before the truck rolls. Keel takes fit automation work elsewhere in the United States when the phone system, calendar, and permission to text are straightforward."],
	["Who actually shows up on site?", "One operator. 1099 technicians only when the job needs more hands. The person who books or pays must have authority to bind the firm."],
	["What are the hours and cancellation rules?", "Published hours are Eastern Time, Monday–Friday, 9:00–17:00, unless we agree otherwise. After-hours and weekend work is quoted first. On-site: cancel or reschedule at least 24 hours ahead or the one-hour minimum may be charged. Remote: at least 2 hours, or the session may be charged. If Seraphtek cancels, you are not charged for the unused slot."]
];
function groupsOf(rows) {
	const order = [];
	const map = /* @__PURE__ */ new Map();
	for (const row of rows) {
		if (!map.has(row.group)) {
			map.set(row.group, []);
			order.push(row.group);
		}
		map.get(row.group).push(row);
	}
	return order.map((group) => ({
		group,
		rows: map.get(group)
	}));
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var askDesk = createServerFn({ method: "POST" }).validator((input) => {
	const messages = (input.messages ?? []).filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-6).map((m) => ({
		role: m.role,
		content: m.content.slice(0, 800)
	}));
	if (!messages.length || messages[messages.length - 1]?.role !== "user") throw new Error("Say something first.");
	return { messages };
}).handler(createSsrRpc("2cb320943d5c20f19688f52cb9e165145de0b3a8585a6d58c6d36875bca040d3"));
var STARTERS = [
	"Home rate?",
	"Missed-call text?",
	"Shop audit?",
	"How do I cancel?"
];
function DeskChat() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [messages, setMessages] = (0, import_react.useState)([{
		role: "assistant",
		content: "Desk for Seraphtek and Keel. Ask about a home rate, a shop job, or the missed-call text. I will not give investment advice."
	}]);
	async function send(text) {
		const content = text.trim();
		if (!content || busy) return;
		const next = [...messages, {
			role: "user",
			content
		}];
		setMessages(next);
		setDraft("");
		setBusy(true);
		try {
			const res = await askDesk({ data: { messages: next } });
			setMessages((cur) => [...cur, {
				role: "assistant",
				content: res.text
			}]);
		} catch {
			setMessages((cur) => [...cur, {
				role: "assistant",
				content: "The desk didn’t answer. Call (603) 212-1165 or write ops@seraphtek.com."
			}]);
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3",
		children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			role: "dialog",
			"aria-label": "Desk chat",
			className: "flex h-[min(32rem,70vh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between border-b border-line px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "Desk"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-mist",
						children: "Seraphtek · Keel"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "grid size-11 place-items-center",
						"aria-label": "Close chat",
						onClick: () => setOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-3 overflow-y-auto px-3 py-3",
					children: [messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `max-w-[95%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-signal text-ink" : "bg-panel-2 text-fg"}`,
						children: m.content
					}, i)), busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-mist",
						children: "Looking that up…"
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 overflow-x-auto px-3 pb-2",
					children: STARTERS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "shrink-0 rounded-full border border-line px-3 py-2 text-xs text-mist",
						onClick: () => void send(s),
						children: s
					}, s))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex gap-2 border-t border-line p-3",
					onSubmit: (e) => {
						e.preventDefault();
						send(draft);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "sr-only",
							htmlFor: "desk-q",
							children: "Message"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "desk-q",
							value: draft,
							onChange: (e) => setDraft(e.target.value),
							placeholder: "Ask a rate or a rule",
							className: "min-w-0 flex-1 rounded-full border border-line bg-ink px-3 py-2 text-sm outline-none",
							maxLength: 800
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy || !draft.trim(),
							className: "rounded-full bg-signal px-3 py-2 text-sm font-medium text-ink disabled:opacity-50",
							children: "Send"
						})
					]
				})
			]
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "grid size-14 place-items-center rounded-full bg-signal text-ink shadow-lg",
			"aria-expanded": open,
			"aria-label": open ? "Close desk chat" : "Open desk chat",
			onClick: () => setOpen((v) => !v),
			children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-6" })
		})]
	});
}
var NAV = [
	{
		to: "/#rise",
		label: "RISE"
	},
	{
		to: "/residential",
		label: "Residential"
	},
	{
		to: "/commercial",
		label: "Commercial"
	},
	{
		to: "/services",
		label: "Keel"
	},
	{
		to: "/pricing",
		label: "Pricing"
	},
	{
		to: "/pay",
		label: "Pay"
	},
	{
		to: "/#book",
		label: "Book"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function Shell({ children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-ink text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-signal focus:px-3 focus:py-2 focus:text-ink",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-3 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex min-w-0 items-baseline gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "display text-lg tracking-tight",
								children: "Seraphtek"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-keel",
								children: "Keel"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "ml-auto hidden items-center gap-4 text-sm text-mist lg:flex",
							children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.to,
								className: "hover:text-fg",
								children: item.label
							}, item.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: PHONE_TEL,
							className: "ml-auto hidden text-sm text-signal lg:ml-4 lg:inline",
							children: PHONE
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#book",
							className: "hidden rounded-full bg-signal px-3 py-2 text-sm font-medium text-ink lg:inline",
							children: "Book a call"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ml-auto grid size-11 place-items-center rounded-full border border-line lg:hidden",
							"aria-expanded": open,
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((v) => !v),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-line px-4 py-3 lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1",
						children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.to,
							className: "rounded-lg px-2 py-3 text-base",
							onClick: () => setOpen(false),
							children: item.label
						}, item.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: PHONE_TEL,
							className: "rounded-lg px-2 py-3 text-signal",
							children: PHONE
						})]
					})
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "content",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-mist",
							children: "General IT and AI · New England"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "text-signal",
									href: PHONE_TEL,
									children: PHONE
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-mist",
									children: " · "
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "hover:text-signal",
									href: `mailto:${OPS}`,
									children: OPS
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-md text-sm text-mist",
							children: "Remediate · Integrate · Secure · Evolve. Sole-member LLC. Residential, commercial, and municipal across MA, ME, NH, RI, and CT."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "display text-lg text-paper",
							children: "Keel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-md text-sm text-mist",
							children: "A one-person automation practice for small businesses in Maine and, where the work fits, elsewhere in the United States. No clients are claimed because there are none yet. Examples are examples. Provisional name. Domain and legal registration have not been completed."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:text-signal",
								href: `mailto:${KEEL_MAIL}`,
								children: KEEL_MAIL
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-mist",
							children: "n8n is a trademark of its owners. Keel is not an official partner and is not affiliated with Google, Twilio, or any CRM vendor."
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-4 py-4 text-xs text-mist",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Seraphtek. All rights reserved." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							className: "hover:text-fg",
							children: "Keel services"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/industries",
							className: "hover:text-fg",
							children: "Industries"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/how-it-works",
							className: "hover:text-fg",
							children: "How Keel works"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "hover:text-fg",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/faq",
							className: "hover:text-fg",
							children: "FAQ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pay",
							className: "hover:text-fg",
							children: "Pay"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://youtube.com/@seraphtek",
							className: "hover:text-fg",
							children: "YouTube"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://tiktok.com/@seraphtek",
							className: "hover:text-fg",
							children: "TikTok"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://instagram.com/seraphtek",
							className: "hover:text-fg",
							children: "Instagram"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://facebook.com/seraphtek",
							className: "hover:text-fg",
							children: "Facebook"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://x.com/Todstradamus",
							className: "hover:text-fg",
							children: "X"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/legal/terms",
							className: "hover:text-fg",
							children: "Terms"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/legal/service",
							className: "hover:text-fg",
							children: "Service Agreement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/legal/privacy",
							className: "hover:text-fg",
							children: "Privacy"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskChat, {})
		]
	});
}
function Eyebrow({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs font-medium tracking-[0.16em] text-signal uppercase",
		children
	});
}
function H1({ children, light }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: `display text-4xl leading-[1.12] tracking-tight sm:text-5xl ${light ? "text-paper-ink" : ""}`,
		children
	});
}
//#endregion
export { SHOP_JOBS as C, WALK as D, Shell as E, groupsOf as O, SHOP_HOURLY as S, STATES as T, PHONE as _, H1 as a, QUOTED as b, HOME_NEEDS as c, KEEL_HURTS as d, KEEL_LATER as f, OPS as g, KEEL_TIERS as h, Eyebrow as i, HOME_NEEDS_WIDE as l, KEEL_OFFERS as m, CAL as n, HOME_FLATS as o, KEEL_MAIL as p, CAL_ON as r, HOME_HOURLY as s, AUDIT as t, KEEL_FAQ as u, PHONE_TEL as v, SHOP_NEEDS as w, SHOP_FAQ as x, PREPAID as y };
