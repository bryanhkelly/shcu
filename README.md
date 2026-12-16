# South Hayward Community University

Independent custom static website for leadership review. GTCDC's supplied Coming Soon flyer is the content source for the announced January classes, free pricing, institutional taglines and location. The AI series has no confirmed session count. Specific dates, registration, instructors, and credentials are not yet available. The flyer does not identify a year, so the public site uses January without adding a year.

The Black Church Certificate and Issachar are possible future offerings, not announced January classes, and are not published in the site catalog. SHCU does not claim accreditation or confirmed affiliations beyond the GTCDC announcement.

## Local preview

`python -m http.server 8000` and open http://localhost:8000. Static files deploy to the existing Cloudflare Workers site. No separate database or backend. Becomuna is the intended future system of record.

The visual identity is provisional and based on the Glad Tidings church’s purple/gold palette. The SHCU mark and decorative illustrations are original placeholders, not approved GTCDC or SHCU logos. The uploaded flyer itself and facility photos are not embedded. Leadership biographies link to the official GTCDC team website; listed roles are GTCDC roles, not SHCU appointments. Portrait placeholders are used until approved photos are available. Preview pages use noindex; this is not access control.

## Editorial image sourcing
The leadership and campus preview uses externally hosted photographs from Glad Tidings International and Tilton Pacific Construction. Each image carries a source link. These are reference placements for stakeholder review; reuse authorization has not been verified. Before public promotion, obtain approval and original files, self-host optimized WebP/AVIF assets, and replace the external URLs. The preview is publicly reachable despite noindex.

Additional editorial direction: real adult learners in community workshops, practical health education, technology coaching, emergency preparedness, environmental health, and small-business owners. Do not portray stock or generated people as SHCU participants. An authentic historic event photo source is IEEE Oakland East Bay's December 2024 STEM workshop at the Family Life Complex: https://r6.ieee.org/oeb/blog/2025/01/20/youth-stem-workshop-inspires-young-minds/ (rights and image content still to verify).

## Community and editorial catalog update
About Hayward uses the City of Hayward Discover, History and 2040 Vision pages as factual sources. The City Hall image is an externally hosted reference placement, with attribution; permission remains to be confirmed. Course photography uses Pexels illustrative images and is explicitly labeled as such. Photos do not depict SHCU students, instructors or announced curricula; specific learning activities remain unconfirmed. Sources are linked on each image. Replace externally hosted images with authorized optimized local files before promotion. Homepage and catalog use compact hero layouts to prioritize actionable information in the first viewport; rendered viewport QA remains required.

## GTCDC partnership content
The site identifies GTCDC as the community partner per the stakeholder's direction. Its official homepage (https://www.gtcdc.org/home) and programs directory (https://www.gtcdc.org/programs) support the historical overview, contact details and related program descriptions. GTCDC programs are clearly separated from SHCU classes. The official logo is externally hosted from GTCDC's website; approval for public co-branding and self-hosted assets remains a launch review item. No additional GTCDC partners are represented as SHCU partners.

## Class experience revision
Homepage and catalog restore icon-driven class cards. Homepage hero uses an illustrative adult-learning photo rather than facility photography (facility images remain in location sections). Class detail pages distinguish confirmed offering details from illustrative topic areas and potential impact; no curriculum, outcomes, certifications or registration dates are asserted. External educational resource links are supplemental, not institutional partnerships. Photo permissions, external image availability and browser viewport verification remain outstanding.

## SHCU 2.0
University-style institutional header, grouped navigation, wordmark, serif editorial typography and compact homepage hero. Added learner resources/FAQ, community impact, news/perspectives, three original educational articles, contact and local site search. Class catalog supports local filtering and detail pages support sharing with an email fallback. No enrollment or newsletter backend is connected. Search is a curated local index. Noindex remains enabled for leadership review. The new shield is an original provisional brand mark, not an approved institutional seal. Editorial photos are illustrative and externally hosted. All internal links, anchors, duplicate IDs and single-H1 checks passed on 19 pages at authoring time. Browser rendering, live external links, accessibility conformance and performance require independent verification.

## Platform attribution
All public pages include a restrained “Powered by Becomuna” footer credit alongside, but distinct from, GTCDC partnership attribution. This is the requested platform brand placement; live Becomuna API integration remains pending. The text is not linked until an official public Becomuna destination is confirmed, and is not an official logo asset.

## Homepage editorial and social previews
Homepage uses a new full-width editorial learning photograph, with a responsive purple gradient/solid text region, consistent chevron alignment and compact launch messaging. The image is a Pexels illustration, not actual SHCU learners. Social metadata uses unique canonical URLs, titles/descriptions, large image cards, and explicit image alternative text. All 19 pages now use unique, locally hosted 1200×630 PNG social cards, branded with SHCU, GTCDC and Becomuna. Open Graph and Twitter/X metadata include absolute image URLs, dimensions where supported, image type and alternative text. Live crawler and deployment validation remain pending.

## Homepage campaign refinement
Replaced the homepage hero with a compact editorial campaign layout, an illustrative Pexels photograph of a diverse adult workshop, live promotional headline and actions, a restrained gold curve, and linked launch facts. The generated concept is a visual design reference, not embedded as a flattened website screenshot. The photograph is a temporary stock placement; exact subject representation and live browser cropping remain to be visually verified. No other pages or class card styles were changed.

## Approved homepage artwork
The final user-supplied campaign reference was cropped to its photographic content (1092×519 WebP) so all website text, navigation and controls remain real HTML. Upload the supplied `shcu-hero.webp` to the repository root. The homepage now references that filename and keeps the previous temporary photograph only as a loading-error fallback until the binary asset is present. The intended artwork is AI-generated promotional imagery, not a record of an actual SHCU event. No other pages are modified.

## Becomuna institutional integration

SHCU is now the fourth repository in the owner-authorized WS-ECOSYSTEM-STABILIZATION assignment. This static website remains the stakeholder preview until the platform publication and complete operational journey have been verified and cutover separately approved. See [SHCU integration work](docs/development/work/ECOSYSTEM-STABILIZATION.md) for the implementation boundary and first publication check. The [canonical assignment](https://github.com/bryanhkelly/becomuna/pull/187) is merged in Becomuna; SC-03 remains the permanent acceptance scenario.

The actual SHCU tenant will use production `becomuna_v1`, with pending migrations executed separately by the owner. [Source-backed website and brand draft](docs/development/work/SHCU-WEBSITE-BRAND-DRAFT.md) prepares the existing website for the Launch Studio workflow without changing the preview.
