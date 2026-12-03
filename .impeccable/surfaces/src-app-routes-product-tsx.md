---
version: 1
slug: "src-app-routes-product-tsx"
primary_target: "src/app/routes/product.tsx"
related_targets: ["src/features/products/components/product-view.tsx"]
---

# Surface: product page (Caméléon)

Mode: Persuade (jury demo first, shopper story second). Build path: code-led (no image generation).
Scope: src/app/routes/product.tsx and the product feature components; landing reuses the world.

## Direction contract

THESIS: Each product page is a Decathlon workshop job card filled in for this item and this visitor. Refuses the stock PDP (gallery left, buy box right, tabs below) and its opposite, the experimental magazine.

OWN-WORLD: Decathlon blue (#3643BA) header strips and actions on white card stock, set on a pale blue-grey workshop ground; ink #101828; stamp yellow for annotations, signal red for the safety stamp. Barlow Condensed caps for field labels and headings, Barlow for text, tabular numerals in boxed readouts. Hairline form rules, perforated tear-off sign-off, rubber stamps, pinned photo. Product colour tints only the photo mat.

STORY: The jury sees one card system become a short receipt for socks and a full job card for the bike, then watches the visitor profile and the AI annotation fill and reorder the card while stamped blocks stay put. They believe it could ship on decathlon.fr.

FIRST VIEWPORT: Blue top bar; the job card fills the width: header strip with card reference, product name in large condensed caps, rating; pinned photo left; right column of form fields (profil visiteur segmented control, objectif + Adapter, readouts price/weight/limit, colour, size); the perforated sign-off with the buy action visible without scrolling on desktop.

FORM: Fiche Atelier, position 6 of 7 on the grounded list. seed:db499abf23be8b58. Raises: one visitor control remaps the card (specimen); fixed-position numeric readouts (nixie); running head naming the section (lexicon); numbered named pictogram benefits (loteria); text changes in place (storm). Signature interaction: changing the visitor profile re-fills the card through a view transition, the AI annotation lands as a stamped slip. Motion grammar: stamp-in (scale 1.15→1, ease-out) once per change; reduced motion = instant.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
