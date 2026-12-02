# FDPPUG website — client requirements and gap list

Sources: `FDPPUG WEBSITE REDESIGN.docx` (received 2 Dec 2026) and the WhatsApp thread with Namugera Joel Peter (2 Dec 2026).

## Confirmed direction

- Brand is **blue and white as in the logo**. The logo samples at about `#1060A0`; the site token is `#0F609F`, effectively the same blue. The site currently reads darker because large areas use navy `#001B3D`. Move large surfaces to the logo blue, keep white and pale blue for the rest, and use one tint of the same blue for minor details.
- Event photographs are approved for the website and should appear on the home page and in a gallery.
- Steering committee headshots and biographies will follow later.
- Main navigation: Home, About Us, Membership, Resources, Contact.

## Content corrections

| Area | Document says | Current site | Action |
|---|---|---|---|
| Contact email | `privacy@fdppug.org` | `info@fdppug.org` | Replace everywhere, including forms and privacy text. |
| Office | 7th Floor Rumee Towers, Plot 19 Lumumba Avenue, Kampala; Mon–Fri 9am–5pm | "Kampala, Uganda" | Add full address and business hours. |
| Steering Committee | Ivan Ojakol (Chairperson), Namugera Joel Peter (Vice Chairperson), Anita Kenyangi (Secretary), Opio Isaac Peter (Membership Director), Bigabwa Daisy (Treasurer), Frank Ssekamwa (Partnerships & Development) | Five people with invented roles such as "Convenor" and "Administrator"; Anita Kenyangi and Frank Ssekamwa missing | Replace the team data with the six confirmed roles. Add headshots and bios when supplied. |
| Membership tiers | Two: Individual UGX 200,000/yr; Corporate UGX 1,000,000/yr with 4 staff seats | Four invented categories; page says no fee schedule is published | Rebuild around the two tiers, fees and the benefits matrix. |
| Membership benefits | Ten-row matrix by tier (community, networking, training, resources, advocacy, regulator access, recognition, visibility, speaking, mentorship) | Generic benefits | Replace with the matrix. |
| Application form | Tier, applicant details, individual documents, corporate documents, declarations, 5-day review message | Short form that opens an email | Rebuild to the document's fields. File uploads need a form service. |
| Home | Four alternating hero panels with the supplied headings and CTAs; mission strip; 2–3 news teasers; two membership cards; partner logo strip | Single static hero; generic sections | Implement the supplied structure and copy. |
| News | Three real articles: PDPO courtesy visit (28 Sep 2026), Makerere Data Protection Dialogue (29 Oct 2026), BTA Summit (30–31 Jul 2026) | Placeholder articles about the Forum | Replace with the three supplied articles. |
| Resources | News Updates, Events, Publications, Gallery | News, Events, Knowledge Hub | Add Gallery and Publications; relabel the section "Resources". |
| Publication | Guidance Note: Processing of Personal Data at Events & Public Gatherings; download behind name + email lead capture | No publication or download | Add the page and the PDF once supplied. |
| About | Seven objectives, the full eight-point Code of Conduct, vision ending "every technology and system" | Six objectives, six values, no Code of Conduct | Add the Code of Conduct and align the objectives and vision text. |
| Privacy Notice | Full supplied text, last updated 1 Dec 2026 | Shorter generic notice | Replace with the supplied text and email. |
| Cookies | Cookie Notice page, consent banner with Accept All / Reject Non-Essential / Customise Preferences, footer preferences link | No cookie notice or banner | Build the notice, banner and saved preferences. |
| Social | LinkedIn (Forum for Data Protection Practitioners Uganda) and X (@FDPPUG) | Not linked | Add the confirmed profile URLs. |
| Footer | Supplied association description, useful links, Privacy Notice and Cookies Policy | Close but no cookies link | Align wording and links. |

## Photographs in the WhatsApp thread

These need original files; the screenshots are compressed and cannot be used at print or hero size.

1. PDPO courtesy visit group photograph.
2. Makerere University Data Protection Dialogue group photograph.
3. BTA Summit wide stage shots (two).
4. BTA Summit speaker and panel shots (two).
5. Raymond Amumpaire portrait.
6. Ivan Ojakol portrait.
7. Ivan Ojakol, Daisy Bigabwa and Dr Olumide Babalola.
8. Davis Othieno and Namugera Joel Peter.
9. Event speaker at the podium; panel at the table; group at the table (three photographs).

For each photograph: original file, date, event name, caption, and the names of people left to right. Confirm consent for publishing identifiable people.

## Decisions needed

- **Forms:** the static site cannot store applications or uploaded CVs by itself. Netlify Forms supports file uploads on the free tier and fits static hosting; Google or Microsoft Forms is the alternative. Choose one before rebuilding the application form.
- Is `privacy@fdppug.org` live and monitored?
- Permission and files for the Tech Hive and DPLAN partner logos.
- LinkedIn and X profile URLs.
- A contact telephone number, which the document does not include.
- The Guidance Note PDF.
- Which photographs are cleared for public use.

## Suggested order

1. Brand colour pass and navigation labels.
2. Replace team, membership, contact and About content.
3. Add the three news articles and the Resources structure.
4. Add gallery and publish the photographs.
5. Rebuild forms around the chosen form service.
6. Add Privacy Notice, Cookie Notice and consent banner.
7. Full responsive, accessibility and link check.