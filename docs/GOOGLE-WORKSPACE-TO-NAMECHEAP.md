# Google Workspace to Namecheap: migration runbook

**For:** Forum for Data Protection Practitioners Uganda (FDPPUG)  
**Scope:** `fdppug.org`, all Google Workspace users and data, and the public role address `privacy@fdppug.org`  
**Prepared:** 9 December 2026  
**Owner:** _assign one named migration lead and one rollback owner_

> **Read this first.** Namecheap Private Email is not a like-for-like replacement for Google Workspace. It provides mailboxes, aliases, forwarding, calendar and contacts. It does not replace Google Drive, Docs, Sheets, Slides, Meet, Chat, Keep, Sites, Forms or Tasks. Decide where those services and their data will live before the Google Workspace subscription is cancelled.

## 1. What is actually being moved

There are four separate moves. Doing them separately is what makes the migration safe:

| Layer | Current position | Recommended move |
| --- | --- | --- |
| Domain registration | Squarespace Domains II LLC | Transfer registrar to Namecheap, keeping the current nameservers during the move |
| DNS | Wix nameservers (`ns4.wixdns.net`, `ns5.wixdns.net`) | Keep at Wix during the email cutover; move to Namecheap only when the new website is ready |
| Email | Google Workspace (`smtp.google.com`) | Move to Namecheap Private Email |
| Files and collaboration | Google Drive, Docs, Meet, Chat, Groups, Keep, Sites, Forms | Export to an agreed alternative; Namecheap does not replace these |

**Do not transfer the domain, change nameservers and change MX records on the same day.** Each change has its own propagation and failure mode. Separate them by at least 48–72 hours, and longer if possible.

### Current public setup, checked 9 December 2026

- Registrar: **Squarespace Domains II LLC**; domain expires **3 March 2027**; the registry currently shows `clientTransferProhibited`, so it must be unlocked before transfer ([RDAP record](https://rdap.org/domain/fdppug.org)).
- DNS: **Wix** (`ns4.wixdns.net`, `ns5.wixdns.net`).
- Mail: Google Workspace, with MX `smtp.google.com` at priority 1.
- SPF: `v=spf1 include:_spf.google.com ~all`.
- DMARC: no public `_dmarc.fdppug.org` TXT record was visible.
- DKIM: no public `google._domainkey` or `default._domainkey` TXT record was visible. Confirm the real selector in the Google Admin console before relying on this.
- Website: the public `www` record points to Wix. The new static site is not yet pointed at this domain.

These facts should be re-checked on the day of the change. DNS and registrar status can change.

### Decision: Private Email, cPanel email, or Google Workspace resold by Namecheap?

- **Namecheap Private Email** is the usual replacement for a small organisation that mainly needs professional mailboxes on its own domain. It is standalone, supports IMAP/SMTP, aliases, forwarding, calendar, contacts, CalDAV/CardDAV, filters, auto-reply and 2FA ([plan comparison](https://www.namecheap.com/support/knowledgebase/article.aspx/10789/2179/private-email-plans-comparison/)).
- **Namecheap cPanel email** comes with a hosting plan. It is only a good fit if FDPPUG is also buying Namecheap hosting and wants mail managed beside the website.
- **Google Workspace resold by Namecheap** is not a data migration. It keeps Google Workspace and changes who bills for it. If that is what the Secretariat wants, stop here and use a reseller-change procedure instead; do not move mailboxes.

This runbook assumes **Namecheap Private Email**.

## 2. Phase 0: decisions and inventory

Complete this before buying or changing anything.

### 2.1 Name the owners

- Migration lead: one person who can make the cutover decision.
- Technical operator: one person who can edit DNS, Google Admin and Namecheap.
- Data protection lead: the DPO or Secretariat lead who signs off on retention, access and cross-border processing.
- Rollback owner: one person who can restore the old MX records.

### 2.2 Inventory Google Workspace

From the Google Admin console, record:

- Users, suspended users, aliases and alternate domains.
- Groups, shared mailboxes, delegated mailboxes and role addresses.
- Google Vault matters, retention rules and legal holds, if Vault is used.
- Shared drives, Drive folders, Docs, Sheets, Slides, Sites, Forms, Keep, Tasks, Meet and Chat.
- Calendar resources, rooms, shared calendars and appointment schedules.
- Admin roles, super admins, recovery contacts and billing contacts.
- OAuth apps and Marketplace apps connected to the account.
- Email routing, content-compliance rules, quarantine settings and default routing.
- Current signatures, vacation responders, filters and forwarding rules.

### 2.3 List the critical accounts

For every account that uses `@fdppug.org` for sign-in or recovery, record it now:

- Domain registrar and DNS.
- Bank, mobile-money and payment accounts.
- Accounting, payroll and procurement systems.
- Website, social media and analytics accounts.
- Fundraising, CRM, mailing-list and event platforms.
- Regulator filings, legal correspondence and statutory registers.
- Any account where `privacy@fdppug.org` is the recovery address.

Changing mail providers can lock the organisation out of accounts if password-reset mail stops arriving. Test password resets for the most critical accounts before cancelling Google.

### 2.4 Agree the data rules

Email contains personal data. Before migrating:

- Confirm the lawful basis and retention period for mailboxes, especially `privacy@`.
- Record Namecheap as a processor, obtain its data processing terms and record the transfer mechanism for data leaving Uganda.
- Update the privacy notice if the provider, storage location or international-transfer position changes.
- Decide who may access `privacy@`, how access is logged, and how a subject access request or breach is handled.
- Back up the exported archive in an encrypted, access-controlled location with a defined retention period.

## 3. Phase 1: prepare Namecheap

### 3.1 Choose the mailbox plan

Current Private Email plans (confirm prices and limits at checkout):

| Plan | Mailboxes included | Storage per mailbox | Aliases per mailbox | Current list price |
| --- | --- | --- | --- | --- |
| Launch | 1 | 5 GB | 10 | $14.88/year |
| Expand | 3 | 10 GB | 50 | $41.88/year |
| Scale | 5 | 15 GB | Unlimited | $71.88/year |

Additional mailboxes are available on each plan. If FDPPUG needs more than five named mailboxes, price the combination of plans plus additional mailboxes rather than assuming one plan covers everyone. A 30-day trial is available, so the first test mailbox can be created before the cutover ([plan comparison](https://www.namecheap.com/support/knowledgebase/article.aspx/10789/2179/private-email-plans-comparison/)).

### 3.2 Create the mailboxes

Recommended minimum:

- `privacy@fdppug.org` — a full mailbox, not just an alias. This is the public privacy contact and the address used by the website forms.
- `info@fdppug.org` — a mailbox or an alias of the Secretariat mailbox.
- `membership@fdppug.org` — a mailbox or alias for the Membership Director.
- `events@fdppug.org` — a mailbox or alias for event administration.

Only create role addresses that someone will actually monitor. A large set of unmonitored aliases creates risk.

For `privacy@`:

- Use a display name such as **FDPPUG Privacy**.
- Give access to named people only; do not circulate a shared password.
- Turn on 2FA for the mailbox and the Namecheap account.
- Store recovery codes in the organisation's password manager.
- Decide whether the DPO needs a separate named mailbox and a forward from `privacy@`.
- Test that the mailbox can send as `privacy@`, not only receive.

Private Email advertises aliases, catch-all and forwarding, but not a native shared-mailbox delegation feature. If several staff must work the same inbox, confirm the current capability with Namecheap support or plan for a small shared-mailbox/ticketing tool. Do not rely on an alias as a substitute for a shared inbox.

### 3.3 Generate DKIM before changing MX

In the Namecheap account, open **Private Email → Manage → DKIM → Generate**. Namecheap generates a unique public key for the subscription ([DKIM guide](https://www.namecheap.com/support/knowledgebase/article.aspx/10383/2176/how-to-set-up-a-dkim-record-for-private-email/)).

- For subscriptions purchased from 2 June 2026, the host is `privateemail._domainkey`.
- For older subscriptions, the host is `default._domainkey`.
- DKIM is mandatory for reliable outgoing mail; do not skip it.

### 3.4 Prepare calendar and contacts

Private Email supports calendar and CalDAV/CardDAV. Create the shared calendars FDPPUG needs (for example, Secretariat, Events and Steering Committee) and decide who owns each one. Do not wait until cutover day to discover that a shared Google Calendar has no direct equivalent.

## 4. Phase 2: DNS preparation

### 4.1 Choose where DNS will live during the email cutover

**Recommended: keep DNS at Wix for the email cutover.** This avoids breaking the current Wix website while the new static site is still being prepared. The MX, SPF, DKIM and DMARC records can be added at Wix.

Move DNS to Namecheap only when the new website is ready to go live, and recreate every record before changing nameservers. The new site's deployment guide already assumes a static host such as Netlify or Vercel; Namecheap can hold the domain without holding the website.

### 4.2 Lower TTLs first

At least 24–48 hours before cutover, lower the TTL on the MX, SPF, DKIM and DMARC records to **300–600 seconds**. Keep a copy of the current zone file or screenshots of every record.

### 4.3 Add the Namecheap records

The essential records for a domain using third-party DNS are ([Namecheap DNS guide](https://www.namecheap.com/support/knowledgebase/article.aspx/1340/2176/namecheap-private-email-records-for-domains-with-thirdparty-dns/)):

| Host | Type | Priority | Value |
| --- | --- | --- | --- |
| `@` | MX | 10 | `mx1.privateemail.com` |
| `@` | MX | 10 | `mx2.privateemail.com` |
| `@` | TXT | — | `v=spf1 include:spf.privateemail.com ~all` |
| `privateemail._domainkey` | TXT | — | `v=DKIM1; k=rsa; p=...` generated in the Private Email dashboard |
| `_dmarc` | TXT | — | `v=DMARC1; p=none; rua=mailto:privacy@fdppug.org; adkim=r; aspf=r; pct=100; fo=1` |

Optional records, which improve client auto-configuration but do not affect delivery:

| Host | Type | Value |
| --- | --- | --- |
| `mail` | CNAME | `privateemail.com` |
| `autodiscover` | CNAME | `privateemail.com` |
| `autoconfig` | CNAME | `privateemail.com` |
| `_autodiscover._tcp` | SRV (priority 0, weight 0, port 443) | `autodiscover.privateemail.com` |

Notes:

- Both Namecheap MX records currently use priority **10** in Namecheap's own guide. Do not copy an old blog post that uses 20 for the second record.
- Keep exactly **one** SPF TXT record for the domain. Multiple SPF records cause authentication failures.
- While Google and Namecheap are both sending during the transition, a combined SPF record can be used: `v=spf1 include:_spf.google.com include:spf.privateemail.com ~all`. Remove the Google include after Google stops sending.
- Add DKIM and DMARC **before** the MX cutover. DKIM is mandatory for reliable delivery, and DMARC reports give early warning of authentication problems.
- Start DMARC at `p=none`. Move to `p=quarantine` and then `p=reject` only after several weeks of clean reports.
- If `privacy@` is not ready to receive DMARC reports, use another monitored address in `rua=`; do not use an unmonitored address.
- Do not turn on catch-all unless there is a documented reason. Catch-all addresses attract spam and can misroute sensitive mail.

### 4.4 What to remove at cutover

At cutover, remove the Google MX record (`smtp.google.com`) from the active MX set. Keep the Google Workspace subscription and data alive for the parallel period, but mail will now arrive at Namecheap.

Keep any Google domain-verification TXT records until Google Workspace is fully closed. Do not delete them early if they are also used for Search Console or other Google services.

## 5. Phase 3: migrate the data

### 5.1 Mailboxes

Namecheap's current official method is to connect both the old and new accounts to an IMAP email client and move the messages between them. Namecheap recommends Thunderbird and explicitly recommends IMAP over POP3 ([migration guide](https://www.namecheap.com/support/knowledgebase/article.aspx/10802/2226/how-to-transfer-emails-to-namecheap-private-email-account/)).

Before starting:

- Enable IMAP for the Google Workspace users in the Admin console.
- If 2-Step Verification is enforced, create a Google app password for the migration, or use an OAuth2-capable client. App passwords require 2-Step Verification and may be disabled by Workspace policy ([Google app passwords](https://support.google.com/accounts/answer/185833)).
- Test with one low-risk mailbox first.

For each mailbox:

1. Add the Google account and the Namecheap account to Thunderbird using IMAP.
2. Copy Inbox, Sent, Drafts, custom labels and any archive folders.
3. Preserve the folder structure; Gmail labels normally appear as folders.
4. Avoid copying both **All Mail** and every label if that would duplicate messages.
5. Check attachments, read/unread state, dates and sent mail.
6. Record the message count before and after the copy.

For larger mailboxes, use `imapsync` or a commercial IMAP migration tool rather than dragging folders by hand. Run a first pass, then a final delta pass immediately before cutover. Keep the Google account read-only during the final pass so the delta is small.

### 5.2 Whole-organisation archive

Use the Google Workspace **Data Export** tool as the compliance archive. A super administrator can export all user data and shared drives to a Google Cloud Storage archive, then download it ([Google Data Export](https://knowledge.workspace.google.com/admin/migrate/export-all-your-organizations-data)). The archive is organised by user and service, with Gmail, Drive and other data split into parts where necessary.

The Data Export archive is not a direct import into Namecheap. Keep it as the authoritative record of what existed in Google, and use the IMAP copy for the live mailboxes.

For individual users, Google Takeout can export Mail, Drive, Calendar and Contacts. Mail is exported as MBOX; import it into Thunderbird and copy it to Private Email. Calendar exports as ICS and contacts as vCard/CSV. Check whether the Workspace administrator allows Takeout before relying on it.

### 5.3 Calendar

- Export each user's calendar as ICS from Google Calendar settings.
- Import into the Private Email calendar or a CalDAV client.
- Recreate shared calendars and permissions; shared-calendar ACLs generally do not transfer.
- Re-test recurring events, exceptions, reminders and invitations.
- Calendar invitations already in mailboxes are preserved as messages, but the underlying events may need to be recreated.

### 5.4 Contacts

- Export Google Contacts as vCard or CSV.
- Import into Private Email.
- Recreate contact groups and labels.
- Check shared contacts and directory contacts separately; they may not export with a personal contacts file.

### 5.5 Drive, Docs and collaboration

Namecheap Private Email does not provide a Drive replacement. Before cancelling Google:

- Export Drive and shared drives with Google Takeout or the Data Export tool.
- Convert Google Docs, Sheets and Slides to `.docx`, `.xlsx` and `.pptx` where those formats are needed.
- Move the files to the agreed platform (for example OneDrive, SharePoint, Nextcloud or a local file server).
- Audit external sharing links; they will break when the Google account is closed.
- Transfer ownership of shared drives and important files to a surviving owner before deleting users.
- Record what cannot be exported faithfully, such as comments, version history, Apps Script, Forms responses and Sites.

Google Groups, Meet, Chat, Keep, Sites, Forms and Tasks have no direct Private Email equivalent. Export their membership and content, then choose a replacement or archive them read-only.

## 6. Phase 4: cutover day

### 6.1 Before the change window

- Send notice to all users at T-48 hours, T-24 hours and T-1 hour.
- Ask users to finish drafts and send from Google before the window.
- Run the final IMAP delta sync.
- Confirm that every new mailbox can receive a test message from an external address.
- Confirm that `privacy@` can send and receive.
- Confirm DKIM is visible in DNS and the Private Email dashboard.
- Confirm the rollback owner has the old MX values and access to Wix DNS.

### 6.2 The change

1. In Wix DNS, replace the Google MX record with the two Namecheap MX records.
2. Replace the Google SPF record with the Namecheap SPF record, or use the combined SPF record for the parallel period.
3. Confirm the DKIM and DMARC TXT records are present.
4. Do not cancel Google Workspace.
5. Do not change nameservers.

### 6.3 Verify

Run these checks from more than one network, including a Ugandan mobile network if possible:

```powershell
Resolve-DnsName fdppug.org -Type MX
Resolve-DnsName fdppug.org -Type TXT
Resolve-DnsName privateemail._domainkey.fdppug.org -Type TXT
Resolve-DnsName _dmarc.fdppug.org -Type TXT
```

Or use a public resolver and Google's Dig tool:

```text
nslookup -type=mx fdppug.org 8.8.8.8
```

Then test:

- External Gmail → `privacy@fdppug.org`.
- `privacy@fdppug.org` → external Gmail, Outlook and Yahoo addresses.
- Reply, forward, attachment and a message with an embedded image.
- A calendar invitation sent and received.
- Each alias and forwarding rule.
- Mobile and desktop clients using `mail.privateemail.com`, IMAP 993/SSL and SMTP 465/SSL or 587/STARTTLS.
- Password reset for a critical account that uses the domain email.

Check the message headers for `spf=pass`, `dkim=pass` and `dmarc=pass`. A useful external check is [mail-tester](https://www.mail-tester.com/).

### 6.4 Update every reference to the old address

At minimum:

- Website footer, Contact page, Privacy Notice and membership/contact mailto links.
- Google Forms, Calendly, CRM, mailing lists and event registration tools.
- Email signatures, letterheads and presentation templates.
- Social media profiles, regulator filings and statutory records.
- Bank, accounting and payment accounts that use the address for recovery.
- Any printed material going to press.

The website currently composes a `mailto:` message to `privacy@fdppug.org`; there is no backend form. Test that the address opens correctly in a browser and that the resulting message sends.

## 7. Phase 5: transfer the domain to Namecheap

Do this after email has settled, unless the domain is close to expiry. It is a registrar change, not an email migration.

1. Log in to the current registrar, **Squarespace Domains**.
2. Unlock the domain (`clientTransferProhibited` is currently set).
3. Copy the authorisation/EPP code.
4. Confirm the registrant and admin email addresses are accessible.
5. Check for DNSSEC. If DNSSEC is enabled, remove the DS record before transfer and re-enable it after the domain is at Namecheap.
6. Order the transfer at Namecheap, enter the EPP code and pay. A `.org` transfer normally adds one year to the registration ([Namecheap transfers](https://www.namecheap.com/domains/transfer/)).
7. Approve the transfer email from the current registrar.
8. Wait 5–7 days. Keep the current nameservers unchanged during the transfer.
9. After completion, verify the registrar, expiry date, nameservers and DNSSEC status.

Do not transfer the domain if it is within 60 days of registration or a previous transfer, expired, or locked. The current domain was registered on 3 March 2026 and expires on 3 March 2027, so it is past the initial 60-day period, but the transfer lock must still be removed.

### If DNS will move to Namecheap

Do this only when the new website is ready:

1. Recreate every DNS record at Namecheap: website A/CNAME, `www`, verification TXT records, MX, SPF, DKIM, DMARC and any service-specific records.
2. Lower the TTL on the existing records.
3. Change the nameservers to Namecheap's nameservers.
4. Wait for propagation and test the website and email.
5. Keep the old DNS zone available for rollback.

If the website remains on Wix, keep Wix's nameservers. Transferring the registrar alone does not require moving DNS.

## 8. Phase 6: close Google Workspace

Do not cancel on cutover day. Keep Google Workspace active for **30–60 days** so users can retrieve old mail, calendar entries and files, and so the organisation can roll back if necessary.

Before cancellation:

- Confirm the Data Export archive is complete and readable.
- Confirm every mailbox has been copied and the message counts reconcile.
- Confirm Drive, shared drives, Groups, Vault and other data have been exported.
- Transfer ownership of files that must survive.
- Revoke Google app passwords and OAuth tokens used for the migration.
- Remove the old Google account from phones and mail clients only after the archive is verified.
- Confirm the privacy notice, retention schedule and processor register are updated.

At cancellation:

- Cancel the Google Workspace subscription and remove the payment method.
- Keep the domain and DNS records.
- Remove Google MX and Google SPF entries.
- Keep DMARC and Namecheap DKIM.
- Keep any Google verification TXT record only if another Google service still needs it.
- Record the cancellation date, the last export date and the archive location.

Google may suspend and later delete Workspace data after cancellation. Confirm the current retention position in the Admin console and contract before cancelling; do not rely on a remembered grace period.

## 9. Rollback plan

Keep this ready before cutover:

- Old MX: `smtp.google.com`, priority 1.
- Old SPF: `v=spf1 include:_spf.google.com ~all`.
- Google Workspace super-admin access and billing active.
- A copy of the old Wix DNS zone.
- The Namecheap mailbox passwords and DKIM key.
- The migration lead's phone number and an out-of-band contact.

If a critical failure occurs within the first 24–48 hours:

1. Restore the old Google MX and SPF records at Wix.
2. Wait for the lowered TTL to expire.
3. Confirm mail is reaching Google again.
4. Export or forward any mail that arrived at Namecheap during the rollback window.
5. Do not delete the Namecheap mailboxes; they are part of the evidence and the next attempt.

## 10. privacy@fdppug.org checklist

This address deserves its own checklist because it is published, it receives personal data and it is likely to be used in regulatory correspondence.

- [ ] Create `privacy@fdppug.org` as a full mailbox, not an alias to an individual.
- [ ] Set the display name to **FDPPUG Privacy**.
- [ ] Assign access to the DPO and named Secretariat staff only.
- [ ] Enable 2FA and store recovery codes in the organisation's password manager.
- [ ] Configure a monitored forward to the DPO if that is the agreed workflow.
- [ ] Test sending as `privacy@`, not only receiving.
- [ ] Add a professional signature with the postal address and privacy notice link.
- [ ] Set an auto-reply only if the Secretariat can monitor it; never promise a response time that cannot be met.
- [ ] Migrate all historical `privacy@` mail, including Sent and any Google Group archive.
- [ ] Update the website, Privacy Notice, membership form, Contact page and all social profiles.
- [ ] Update regulator filings, contracts and letterheads.
- [ ] Check password-reset emails for accounts that use `privacy@`.
- [ ] Add `privacy@` to the retention schedule and access log.
- [ ] Confirm Namecheap's processor terms and the international-transfer position.
- [ ] Test a subject access request, a complaint and a breach-report email path.

## 11. Suggested timeline

| Day | Action |
| --- | --- |
| T-14 | Decide Private Email vs another platform; inventory users, mailboxes, data and critical accounts |
| T-10 | Buy the Private Email plan or start the trial; create `privacy@` and the other mailboxes |
| T-7 | Generate DKIM; add DKIM and DMARC at Wix; lower TTLs |
| T-5 | Test one pilot mailbox end to end |
| T-3 | Export Google Workspace data and Takeout archives; record message counts |
| T-1 | Final delta sync; notify users; confirm rollback access |
| T-0 | Change MX and SPF; verify inbound, outbound, aliases, calendar and headers |
| T+1 to T+3 | Fix client issues; monitor bounces and DMARC reports |
| T+7 | Confirm stable service; update remaining references |
| T+30 | Start domain transfer to Namecheap, keeping nameservers unchanged |
| T+30 to T+60 | Keep Google Workspace active for archive and rollback |
| T+60 | Cancel Google Workspace after final archive verification |
| When new site is ready | Move DNS to Namecheap or point the new host's records; test website and email |

## 12. Open decisions for the Secretariat

1. How many named mailboxes are needed, and who owns each one?
2. Is `privacy@` a full mailbox, a shared inbox, or a forward to the DPO?
3. Which Google services are actually used, and where will Drive, Docs, Meet, Chat, Groups, Keep, Sites and Forms go?
4. How much mail and Drive data is there, and how long must it be retained?
5. Does FDPPUG need Google Vault or another archiving/legal-hold tool?
6. Will the website stay on Wix during the migration, or move to the new static site at the same time?
7. Is the domain transfer to Namecheap required now, or can it wait until the website move?
8. Who signs off on the privacy notice, processor terms and cross-border transfer position?
9. Who is the migration lead, technical operator and rollback owner?
10. What is the acceptable downtime window, and who communicates with members if mail is delayed?

## 13. Sources

- [Namecheap: Private Email records for domains with third-party DNS](https://www.namecheap.com/support/knowledgebase/article.aspx/1340/2176/namecheap-private-email-records-for-domains-with-thirdparty-dns/)
- [Namecheap: How to set up a DKIM record for Private Email](https://www.namecheap.com/support/knowledgebase/article.aspx/10383/2176/how-to-set-up-a-dkim-record-for-private-email/)
- [Namecheap: How to transfer emails to a Private Email account](https://www.namecheap.com/support/knowledgebase/article.aspx/10802/2226/how-to-transfer-emails-to-namecheap-private-email-account/)
- [Namecheap: Private Email plans comparison](https://www.namecheap.com/support/knowledgebase/article.aspx/10789/2179/private-email-plans-comparison/)
- [Namecheap: Domain transfers](https://www.namecheap.com/domains/transfer/)
- [Google Workspace: Export all your organisation's data](https://knowledge.workspace.google.com/admin/migrate/export-all-your-organizations-data)
- [Google: Sign in with app passwords](https://support.google.com/accounts/answer/185833)
- [RDAP record for fdppug.org](https://rdap.org/domain/fdppug.org)
