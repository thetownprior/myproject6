import { createFileRoute } from "@tanstack/react-router";
import { LegalDoc } from "@/components/legal-doc";

export const Route = createFileRoute("/legal/privacy")({
  component: () => (
    <LegalDoc
      kicker="Legal"
      title="Privacy Policy"
      lede="What Seraphtek collects, why, who processes it, and how to ask us to correct or delete it. We do not sell customer lists. The Automation consultation form is called out at the end because it never leaves this browser until you open mail."
      effective="September 19, 2026 · Automation disclosure updated October 17, 2026"
      sections={[
        { n: "01", title: "What we collect", body: [
          "Name, email, phone, state, and the notes you type in the request form.",
          "Appointment details from Calendly (name, email, event type, timezone).",
          "Payment metadata from Stripe (last4, amount, state, phone if you entered them at checkout). We do not receive or store full card numbers.",
          "Call and text metadata when you use the published number.",
          "Work logs: device type, what was done, time on site or remote. Not a full disk image unless the job is data recovery and you asked for one.",
          "Ordinary server logs on the host (IP, user-agent) for security and uptime.",
          "Do not put medical records, student records, full Social Security numbers, or complete card numbers in the public form. Those jobs need a written addendum first.",
        ]},
        { n: "02", title: "How we use it", body: [
          "To quote, schedule, do the work, and bill.",
          "To confirm a booking after a package is paid.",
          "To contact you about the job you asked for — not a newsletter unless you opt in separately.",
          "To keep a record if there is a dispute, chargeback, or warranty callback.",
        ]},
        { n: "03", title: "Who processes it", body: [
          "Stripe — card checkout and payouts. Calendly — appointment booking. The host that serves the site. Google Fonts — typefaces. Email to ops@seraphtek.com and, for Automation consultations you choose to mail, hello@keel.studio.",
          "Remote-support tools used during a session are installed with your consent and removed after unless you ask to leave them.",
          "We do not sell, rent, or trade personal information. We do not run third-party advertising pixels on this site.",
        ]},
        { n: "04", title: "Cookies and the desk chat", body: [
          "The public pages do not require an account. Booking and paying happen on Calendly and Stripe, which set their own cookies on their domains.",
          "The floating desk chat sends the message you type to the assistant so it can answer from the published rates. Do not put secrets, card numbers, or customer lists in the chat.",
          "Request drafts and the Automation form are stored in this browser (keys such as seraphtek-requests and keel-consult). They are not sent to a Automation server, because this version has no form backend. Choosing “Open in mail” or “Submit request” hands the text to whatever mail application you use.",
        ]},
        { n: "05", title: "Retention", body: [
          "Invoices, work logs, and prepaid balances: at least 7 years (tax and dispute records).",
          "Request-form emails: until the job is closed plus a reasonable archive, then deleted on request if we are not required to keep them.",
          "Calendly and Stripe retain data under their own schedules. Remote session recordings are not the default. If a tool records, we will tell you.",
        ]},
        { n: "06", title: "Your rights", body: [
          "Email ops@seraphtek.com to access, correct, or delete personal information we hold, or to ask for a copy. We will need enough detail to find you. We may keep what the law requires, for example paid invoices.",
          "If you are in a state with a consumer privacy statute, we will honor the rights that statute actually gives you. We do not sell personal information as that term is used in those statutes. There is no separate “Do not sell” toggle because there is no sale.",
        ]},
        { n: "07", title: "Children, security, and where it sits", body: [
          "The site and the services are for adults. We do not knowingly collect information from children under 13. A parent or guardian must book work that involves a minor’s device.",
          "We use TLS on this site, Stripe for cards, and limited access to the operations mailbox. No operator can promise that a transmission is never intercepted.",
          "We operate in New England. Vendors may process data in other U.S. states.",
        ]},
        { n: "08", title: "Automation workflows", body: [
          "This page is not a customer data-processing agreement. That document is written per client before any workflow goes live.",
          "Client workflows, once they exist, are a different system. Credentials belong in the automation host’s secret store, not in the browser. Message content is limited to what the workflow needs. Retention of execution logs follows the hosting plan and is written into the client scope.",
          "Customer lists are not sold. hello@keel.studio is provisional until a domain is registered.",
        ]},
      ]}
    />
  ),
});
