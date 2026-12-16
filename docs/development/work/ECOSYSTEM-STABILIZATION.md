# WS-ECOSYSTEM-STABILIZATION — SHCU institutional implementation

The owner authorized inclusion of this repository in the existing cross-repository assignment. Follow the canonical [Becomuna execution brief](https://github.com/bryanhkelly/becomuna/blob/main/docs/development/intake/ecosystem-stabilization/EXECUTION-BRIEF.md) (section 7 proposed in [PR #187](https://github.com/bryanhkelly/becomuna/pull/187)) and [SC-03](https://github.com/bryanhkelly/becomuna/blob/main/docs/scenarios/03-SOUTH-HAYWARD-UNIVERSITY.md). Do not create a competing project or acceptance register. Current main 75b0ae405eea152e6fb1e5ed61f9f0d9ef9847cc is an editorial preview, not an accepted production university.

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
