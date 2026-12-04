# Catalog and inquiry polish

Goal: help industrial buyers navigate 13 categories and send context without rereading the page. Continue the existing preprod design rather than choosing an unapproved redesign.
Scope: catalog and inquiry UI only. No new dependency, stock or lead-time claim, API contract or deployment configuration change.

1. Test catalog queries with mixed case, dimensions, Cyrillic/Latin abbreviations and no results; implement local matching over published catalogue fields. Add a results toolbar, clear action, mobile-friendly cards and a path to the inquiry when nothing matches.
2. Test that a catalog selection has two explicit paths: category-only or a chosen image. Keep the existing payload and field focus; make transferred selection and next steps visible in the form. Group task details before contacts.
3. Run unit, lint, type and integration checks and exercise a mobile browser with a local mail sink. Prepare changes for preprod only; do not merge or send real mail.

Edge cases: no photo, empty query, no match, editing category after choosing a product, keyboard focus, narrow screens and failed submission.
