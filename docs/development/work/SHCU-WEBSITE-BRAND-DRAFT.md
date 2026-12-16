# SHCU — Website & Brand brief source draft

Status: preparation only, not approved for publication or submitted to Becomuna. Source: SHCU main at 2fed55e37e6a4980ff0fb95db1853a5759fb4f85. Use the existing Launch Studio website_brand workstream and canonical field/decision lifecycle. This is a review and transcription aid, not a second persistent brief format. The actual institution will be established in production becomuna_v1 when the owner completes and verifies pending migrations. No synthetic data in production.

## Launch brief field candidates

The field names below are from Becomuna apps/api/src/modules/launch/workspace-contracts.ts at main 5e790230e9222f3d91757515f4665cf059132887. Source values are preview copy; do not mark user_confirmed or approve decisions until the authorized institution representative confirms them.

| Canonical field | Candidate value | Existing source / basis |
| --- | --- | --- |
| institution.name | South Hayward Community University | index.html header |
| audience.primary | South Hayward residents seeking locally accessible community education | index.html mission; concise editorial interpretation |
| hero.headline | Opportunity begins with learning. | index.html hero |
| hero.summary | Free community education that builds health, skills, opportunity and a stronger South Hayward. | index.html hero |
| about.summary | Education opens doors. SHCU connects residents with free learning opportunities close to home, supporting individuals, families and the community they call home. | index.html mission |
| contact.callToAction | Explore classes and check GTCDC for confirmed schedules and registration information. | getting-started.html; proposed synthesis, not live enrollment |
| brand.primaryColor | #31065c | styles.css navy |
| brand.accentColor | #f6c444 | styles.css gold |
| brand.typography | editorial | serif editorial headings with sans body in existing preview; proposed choice |
| programs.featured | Diabetes Management; Artificial Intelligence (AI); Emergency Preparedness; Community Air Health Ambassadors; Small Business Classes | programs.html; submit as five text-list entries, not a single delimited string |
| community.story | SHCU builds on GTCDC's commitment to South Hayward through community learning. | about.html and index.html; confirm partner attribution |
| media.direction | Use approved promotional artwork and authorized local photography; do not imply depicted people are actual learners. | README.md and index.html image attribution |

Brand authoring candidate (separate versioned brand tokens): primary #31065c, surface #ffffff, ink #29213b, font serif. The existing gold secondary accent and dual typography must be preserved by the accepted shared renderer contract rather than overridden with local CSS. Gold is not a substitute for the primary link color on a white surface.

## Catalog content review

The preview describes five free announced offerings, not verified registration-ready records. Preserve the source distinctions; the program owner must approve modality, schedule, location, instructor, requirements, enrollment capacity, curriculum and completion/credential rules before publication.

| Subject | Source delivery description | Source |
| --- | --- | --- |
| Diabetes Management | Eight-week class | diabetes-management.html; programs.html |
| Artificial Intelligence (AI) | Series of classes | artificial-intelligence.html; programs.html |
| Emergency Preparedness | Train-the-trainer classes | emergency-preparedness.html; programs.html |
| Community Air Health Ambassadors | Classes | community-air-health.html; programs.html |
| Small Business Classes | Educational opportunities for small businesses | small-business.html; programs.html |

Do not infer single-session delivery, a specific number of AI sessions, certification, degree credit, regulated vocational education or sponsor contracts. January is an announcement in the source, not a confirmed live schedule. Use canonical program/class/offering/application workflows when approved. GTCDC service descriptions in about.html are separate, not SHCU offerings.

## Route and asset preservation

- Home, about, leadership, programs, five subject pages, getting-started, community, Hayward, impact, news, three article pages, contact and search: preserve existing paths or approved redirects after publication acceptance. Existing full IA is broader than the current brief compiler's home/about/contact/planned-programs projection; do not replace the preview with that reduced projection.
- Local shcu-hero.webp: AI-generated promotional illustration, explicitly attributed as such in the existing home page. Confirm authorization for platform publication; upload via canonical Files/website asset association.
- favicon.svg and social/*.png: provisional SHCU brand and social assets; confirm brand and co-brand approval and reproduce metadata on accepted renderer.
- External GTCDC/Glad Tidings, City of Hayward, Tilton Pacific Construction and Pexels photography: review rights, attribution, exact subjects and availability. Use authorized copies through canonical asset handling; no copying rights by assumption.
- Leadership page describes GTCDC governance and roles, not SHCU appointments. Use approved editorial descriptions; professional profile display requires the existing publication consent workflow.
- Contact and location: confirm the GTCDC phone, mailbox and Family Life Complex location with the institution before publication. Preserve an informational contact path until a real authorized form or registration workflow is connected.
- The preview contains noindex and is publicly reachable; noindex is not access control. Keep the current site available and do not publish unapproved content.

## Handoff

1. Verify owner-applied primary migration ledger through 0090 or the newly approved canonical target.
2. Confirm real platform owner session and no duplicate institution, then establish organization/site/website via the canonical production UI/SDK.
3. Enter the approved brief fields, record decisions and select the verified compatible template/brand release. Import the complete editorial IA through supported platform authoring, not a static HTML copy or SHCU-specific renderer.
4. Verify exact public website UUID, revision and hostname using the merged publication probe; test render fidelity, accessible navigation, actual publication readback and denial states.
5. Bind actual authorized offerings and transactional links; activate the existing domain only after independent visual/functional acceptance and explicit cutover approval.

No production record, asset upload, domain change or enrollment was performed by this draft.
