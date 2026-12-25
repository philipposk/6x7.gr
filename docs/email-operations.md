# 6x7 email operations

This is a handoff for the 6x7 project, not a generic Shipyard recipe. It documents public DNS and the website's mail integration only. Keep mailbox settings, DNS snapshots containing verification values, messages, credentials, and private addresses outside Git.

## Status — 16 December 2026

| Domain | DNS host | Incoming mail | Status |
| --- | --- | --- | --- |
| 6x7.dk | Simply.com | Public MX points to iCloud Mail | Apple verified the address in Step 2. Step 3 still showed domain verification in progress; Continue was disabled. Receiving, sending, reply, and spam placement were not verified. |
| 6x7.gr | Papaki | ImprovMX | Existing routing left unchanged. Do not start its cutover until .dk passes delivery tests. |

For .dk, Simply's three authoritative nameservers and public resolvers 1.1.1.1 and 8.8.8.8 returned both Apple MX targets at priority 10, Apple's DKIM selector CNAME, and one Apple verification TXT record. At the apex there was one SPF record authorizing iCloud and Simply. These are DNS observations, not proof that Apple accepts mail for the address. Recheck the live Apple wizard before changing records; compare its exact expected values privately. Do not split SPF into multiple records.

## Architecture and migration order

- Registrar, DNS, website hosting, mailbox, and application mail are separate services. Do not touch the website's A/AAAA/CNAME records to move a mailbox. Do not remove the application's verified Resend sender/return-path DNS when moving apex MX. The website contact form uses Resend in `src/app/api/contact/route.ts`, configured through `RESEND_API_KEY`, `CONTACT_FROM`, and `CONTACT_TO`. This is not the personal inbox.
- Finish iCloud+ activation for .dk first. Test from an independent mailbox to the new address, from iCloud back to that mailbox, and by replying in both directions. Check both Inbox and Junk and the outbound Authentication-Results (SPF, DKIM, DMARC, including alignment). Log the time and result privately, not the message contents. One placement test does not guarantee future inbox delivery.
- Before moving .gr, inventory all ImprovMX aliases, forwarding rules and catch-all behavior against the actual addresses that still receive mail. Confirm which addresses iCloud supports and reproduce necessary routes before switching MX. Allow enough time for verification and record the exact existing mail DNS privately so it can be restored if necessary. Leave the existing historical mail where it is by default. Import or copy selected mail only if needed; do not delete the originals. Gmail mail already forwarded there won't move automatically when MX changes.
- Don't mix Zoho MX and iCloud MX as a backup. A backup should have a defined recovery path, not two providers competing to receive the same mailbox. No Zoho cutover or subscription is recorded here.
- Keep the .dk domain registration renewed independently of the Simply hosting bundle. Do not cancel a combined product while the cancellation screen also ends domain renewal, or while it could delete mail or invalidate DNS. Only downgrade after delivery is proven and Simply explicitly confirms domain renewal and DNS stay active.

## What to do if the wizard stalls

Check Apple's exact DNS instructions in the existing wizard and verify apex MX/TXT, the DKIM CNAME, and a single coherent SPF record against authoritative DNS. Do not remove unrelated legitimate senders or loosen DMARC just to clear a pending status. If it is still pending beyond Apple's stated window, diagnose with the provider before retrying setup; test inbound and watch for rejects while the new MX is advertised. If the recipient is rejected and mail continuity is at risk, use the saved prior MX/forwarding plan if the previous route is still valid, and verify delivery. DNS caches make rollback non-instant.

- [Apple: custom email domains](https://support.apple.com/en-us/102540)
- [Apple: import existing mail separately](https://support.apple.com/en-us/102061)

## 16 December follow-up

After Simply saved a one-record SPF change from hard fail to soft fail, its three authoritative nameservers returned the new value and Apple advanced from pending to ready. Both provider includes and Apple's MX were retained. This sequence does not prove which Apple check had blocked activation. The address was active in Apple's domain panel. An independent Gmail test arrived in iCloud Junk; do not report inbox placement as passing. The custom address was not yet offered in web Mail's From menu, so outbound delivery and authentication were not verified. Do not cut over the other domain on the basis of this inbound-only result.
