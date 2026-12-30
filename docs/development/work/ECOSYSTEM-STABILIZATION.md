# WS-ECOSYSTEM-STABILIZATION — SHCU institutional implementation

The owner authorized inclusion of this repository in the existing cross-repository assignment. Follow the canonical [Becomuna execution brief](https://github.com/bryanhkelly/becomuna/blob/main/docs/development/intake/ecosystem-stabilization/EXECUTION-BRIEF.md) (section 7 proposed in [PR #187](https://github.com/bryanhkelly/becomuna/pull/187)) and [SC-03](https://github.com/bryanhkelly/becomuna/blob/main/docs/scenarios/03-SOUTH-HAYWARD-UNIVERSITY.md). Do not create a competing project or acceptance register. Current main is an editorial preview (see the dated checkpoints below for exact revisions), not an accepted production university.

## Integration boundary

Preserve the existing website, purple/gold visual identity, editorial content, navigation and public paths while verifying the accepted reusable Website Templates renderer. SHCU provides authorized institution-specific content, brand, assets and entry links; Becomuna owns public publication, identity, permissions, records and generated SDK; Brentwood owns authenticated product pages. No parallel authentication, enrollment, billing, catalog, rendering engine or database. The current public domain stays unchanged until a separately approved cutover. Do not enter real learner data into synthetic environments.

## First implementation gate

Establish actual SHCU through Becomuna's authorized organization/site/Launch Studio workflows in production `becomuna_v1` after the owner completes and verifies pending canonical migrations. Disposable databases are only for synthetic regression. Capture expected website UUID independently. After compiling the SDK in the Becomuna repository, run:

```sh
node scripts/check-institution-publication.mjs API_ORIGIN HOSTNAME EXPECTED_WEBSITE_ID
````

Use the verified probe from Becomuna PR #187 (merged at 5e790230e9222f3d91757515f4665cf059132887). The read-only public SDK operation must return the exact authorized website and a current publication/revision; a successful static deployment is not evidence of this. Never invent identifiers. Use an approved preview hostname/publication before the real domain; do not activate the real domain without approval. Validate unknown and withdrawn publications, tenant isolation, responsive navigation and asset permissions in the existing SC-03 scenarios. Use the existing Becomuna live-deployment verification separately for frontend/API compatibility.

## Existing website to platform integration mapping

| Existing SHCU surface | Authoritative platform destination | Initial status |
| --- | --- | --- |
| Home, about, community, Hayward, impact, news | Versioned website editorial content and approved media | Static preview; approval/rights required |
| Leadership | Authorized profiles and explicit publication consent | Static reference; no appointments inferred |
| Programs and subject detail pages | Published programs, curriculum and class offerings | Illustrative subjects; no live catalog |
| Getting started | Canonical discovery, program application, registration and learner entry | Informational; not a transaction |
| Contact | Approved public website forms or authorized contact destinations | No connected intake backend established |
| Search and sharing | Published public content navigation and canonical URLs | Browser-local search/share only |
| Future authenticated experience | Becomuna application with Brentwood pages | Not connected |

Approve the institution's real identity, branding/GTCDC relationship, publication rights and actual offerings before activation. Reconcile diabetes, AI/digital skills, emergency preparedness, air-health and business subjects as drafts until approved. Use existing canonical workflows for free sessions, multi-session courses and structured noncredit programs; no new regulated vocational or sponsored education subsystem.

## Acceptance and recovery

Use SC-03 for establishment, publication, authorized staff, catalog, application/admission, registration/waitlist, instruction, attendance/assessment, completion, credentials and reporting. Record exact four-repository source revisions, approved artifact digests and independent evidence in canonical work records. Keep editorial preview available until verified; no production cutover or database mutation authorized by this record. Restore the previous immutable website publication or static preview if a future approved cutover fails. Do not claim operational readiness based on source review alone.

## Draft content preparation

[Website and brand source draft](SHCU-WEBSITE-BRAND-DRAFT.md) maps actual existing preview copy to the canonical Launch brief fields, with approval, asset and navigation gaps kept explicit. It is not an upload schema, competing catalog or new website renderer. Production migration remains owner-operated; no production writes during this preparation.

## Complete IA draft rehearsal

The declarative [website draft](shcu-editorial-draft.json) and [brand draft](shcu-brand-draft.json) use the existing Website Templates reference format. All 19 legacy HTML paths are represented; this is abridged editorial content, not a complete copy or approved publication. The exact pinned reference checkout can be used with `node docs/development/work/check-shcu-render.mjs /path/to/website-templates` to check every product pack and page at 320 and 1280 pixels using the existing renderer and shell validator. No second renderer, registry or production loader is added. Renderer rehearsal on 2026-12-16 against website-templates `0936c8099f23cd44eef2a5049927ee310dbff0a4` passed: 19 pages, 11 product packs, 418 static shell checks at 320 and 1280, zero failures. The checkout must keep LF line endings (`core.autocrlf=false`); CRLF changes illustration byte counts and fails the media inventory before render. That pass is not visual, accessibility, transactional or publication acceptance. Review copy, secondary gold accent, assets, named leadership, metadata, search, and live transactional links independently. Existing template components may still emit research copy or media; do not publish draft output. No production records or static HTML changed.

## Source content and intent alignment

Expanded the five subject detail bodies and three editorial articles directly from the existing HTML article regions at 59b15fd45807cfc049903fa9028352fce7e5f6f0; included source topic lists, audience, potential impact and participation language. Existing public schedules and program claims remain drafts. Fixed home description precedence (the reference hero prefers page.description over website.tagline), mapped contact to its canonical contact intent so shared hero/detail actions can find it, and removed the misleading empty expected search results assertion. Editorial headings/list text currently use the existing string-body contract; semantic sections, external resource URLs, contact details, image rights and full page search remain acceptance gaps. Source copy and all route identities remain under institutional review. Static shell rehearsal is recorded above. GitHub Actions browser, reference and research jobs still fail before any step starts because the account billing or spending limit blocked the runner. Browser acceptance remains unexecuted. No change to the live HTML or production database.

## Production establishment checkpoint — 2026-12-16

Becomuna registration integration [#193](https://github.com/bryanhkelly/becomuna/pull/193) and the publication authorization candidate [#194](https://github.com/bryanhkelly/becomuna/pull/194) are merged. The latter is not an activated public registration renderer contract. Main's registered migration ledger has been read back through `0091` on the designated primary. The standard administration UI and editable profile database candidate remain in [#195](https://github.com/bryanhkelly/becomuna/pull/195) and [#196](https://github.com/bryanhkelly/becomuna/pull/196).

The production preflight found no SHCU organization and no effective platform establishment permission. The existing platform operator assignment is pending acceptance (`valid_from = infinity`), not missing; the associated self account is active and the native access invitation was previously accepted. Do not bootstrap a duplicate owner, update the role directly, or substitute a synthetic persona. The authenticated assignee must use My profile → Accept role invitation (`/me/role-invitation`) with the privately supplied assignment reference. The canonical acceptance command must succeed before selecting the platform workspace and verifying `establish_organization` in the current session. No account, invitation, assignment or credential identifiers belong in this repository.

### Manual establishment inputs

Use the existing Organizations / organization / site settings experiences. Launch Studio is an optional orchestrator of the same canonical records.

| Field | Proposed initial value | Basis / approval |
| --- | --- | --- |
| Organization display name | South Hayward Community University | Existing stakeholder preview |
| Legal name | Leave unset until confirmed | Do not assume SHCU is a separate incorporated entity |
| Operation name | South Hayward Community University | Proposed display name |
| Operation kind | community_learning | Noncredit community education |
| Site name | Glad Tidings Family Life Complex | Existing announced location; confirm site designation |
| Site type | physical | Announced in-person location |
| Site time zone | America/Los_Angeles | Hayward, California |
| Organization / site route names | shcu / hayward | Proposed immutable app route names; confirm before claiming |
| Public hostname | shcu.aepistle.com | Proposed only; verify DNS, binding, publication and explicit cutover approval |

Confirm no duplicate institution before creating it. Create the organization, select its authorized workspace, create the community-learning operation, create its site, then read each independently through the canonical SDK. Record real organization, operation and site UUIDs in the authorized workspace/acceptance evidence, not as hardcoded public catalog identifiers. If the workflow stops after an accepted command, reopen the existing record instead of issuing a new create.

Set approved contact, branding, staff and facilities via standard settings as these capabilities become available. Use the source-backed editorial and brand draft for website preparation; do not publish any of the five subjects as open registration until an authorized offering, deployment, class, registration window and site association exist. Confirm scheduling, instructor, capacity and completion requirements separately. Then execute SC-03 and exact public publication readback. No production mutations or public site changes occurred during this checkpoint.

## Coordination reset smoke checkpoint — 2026-12-17

Source: SHCU main `e763ee7` (the renderer rehearsal branch is already merged into it; its branch is queued for owner-run deletion). Integration coordinator: product owner, recorded in Becomuna `STATE.json` `integrationCoordinator`.

- **Static deployment.** `https://shcu.bryanhkelly.workers.dev`: all 19 HTML pages return 200 after the platform's 307 clean-URL redirect, and each body is byte-identical to main. `styles.css`, `site.js`, `favicon.svg` and `shcu-hero.webp` are byte-identical. Every internal `.html` link resolves to a file in main. An unknown path returns 404.
- **Public hostname.** `shcu.aepistle.com` did not complete a TLS connection (the connection was reset). This is consistent with the table above, which lists the hostname as proposed only. No cutover is implied.
- **Renderer integration.** `check-shcu-render.mjs` passes against the pinned Website Templates `0936c80`: 19 pages, 11 packs, 418 static shell checks at 320 and 1280, zero failures. An unrecorded scratch run against Website Templates main `136004a` (renderer 1.16.0), with only the pin substituted, also passes with the same counts. The pin is unchanged; move it only with renderer 1.17.0 acceptance.
- **Platform integration.** Not established. Production `becomuna_v1`, whose ledger matches Becomuna main through `0106`, contains no SHCU organization or site. The owner-operated establishment above remains the gate, and `check-institution-publication.mjs` cannot run until a real website identifier exists.

This is static deployment and rehearsal evidence. It is not visual, accessibility, publication or SC-03 acceptance.

## Draft renders on the served renderer — 2026-12-30

The owner directed that the pages preventing rendering be fixed. Against the renderer Becomuna serves (Website Templates `57b05eb`, 1.23.0), only `search` still failed: that renderer refuses the search component because nothing operational is connected to it. `getting-started` already rendered, with its four questions and no demonstration copy.

- **Search.** The page keeps its `search` path and is now a browsable collection, "Find information", of the five subjects and eight articles that have their own pages, with the existing summaries. It makes no claim to search. Restore a search page when the platform offers one.
- **Rehearsal pin.** `check-shcu-render.mjs` now targets `57b05eb`. The old pin accepted the page the served renderer refuses.
- **Evidence.** The rehearsal passes: 19 pages, 11 packs, 418 static shell checks, zero failures. Becomuna's `ecosystem:check` passes all four SHCU checks. In Chromium, in a script-free sandboxed frame, every link on the new page opened its page in all 11 packs.
- **Shared design gap.** Campus, folio and heritage do not link the highlighted first entry of any collection page, so on those Diabetes Management is reached from the menu. This belongs to Website Templates.

The static preview, including its own search page, is unchanged. The draft is still not approved for publication, and its `notice` still says so.

### Menu labels

A page's title is also its menu label, so six headline titles are now short ones ("About SHCU", "Leadership", "Our community", "Community impact", "Contact", "Getting started"). The home page keeps its headline, and is reached from the name rather than a menu entry. Its first card, which repeated that headline and summary, is gone.

Becomuna can now bring these files in on Website and brand. A rehearsal on a disposable database saved, approved and published them, and opened them at a default address. Nothing was created in production.
