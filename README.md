# MMAC Collection Atlas v0.5
Serve this folder using `python3 -m http.server 8000` and open http://localhost:8000/collection.html. The adapted 2D and 3D views are linked there. 94 catalog entries, 57 named artist profiles; anonymous works remain in the gallery. Only explicitly cataloged process terms are assigned. Birth dates, countries and movements are not yet researched; movement mode is disabled. Existing general Atlas taxonomy remains internal to the inherited code, not an active collection classification. Images are remote museum URLs, not bundled. No claim of complete collection coverage or image reuse permission. Original source captions and record links are retained. Browser interaction has not been fully tested.

Version 0.2: corrected disclosure menus ported from Art Atlas v30. Existing MMAC seed data retained.

Version 0.3 merges the second supplied MMAC HTML snapshot by accession number. Original captions are retained, including truncated or inconsistent source text. No additional live record research performed.

Version 0.4 merges the third supplied HTML snapshot by accession number.

Version 0.5 merges the fourth supplied HTML snapshot: 22 new records, 2 duplicate accessions skipped.

Version 0.6: caption-based artwork metadata and provisional artist movement context. Gallery has five metadata filters. Artist graph uses combined theme and subject tags, as required by inherited schema. Movement explorer remains disabled pending verification and taxonomy mapping. No live record or image inspection performed. Date is artwork date, not artist birth date.

## v0.7
Artwork thumbnails and metadata now appear directly below the research links in both artist views, including after profile redraws. Database unchanged.

## v0.8
Improved contrast of sidebar collection and research link buttons in both atlas views.

## v0.9
Partial web research; source URLs in records. Artist context is distinct from object attribution. Other print impressions are not the MMAC copy. Caption-derived fields remain interpretive. Artwork relationships page compares available tags and reports evidence coverage. No image analysis or verified provenance.

## v0.10
Demo sample: 117 objects, 67 named artists. Imported 23 new accessions from fifth supplied HTML snapshot; skipped 1 duplicate accession. New classifications derived from captions; existing documented artist context retained. No new external research or image inspection.
v0.11: enabled collection movement explorer; connected existing formal qualities to aesthetic tags; active-tag scoring excludes missing categories.


### v0.12
Fixed 3D timeline ticks to use the same fixed year coordinates as artist nodes; clipped offscreen ticks and corrected the unknown birth-year range label.

## v0.13
211 objects, 108 named artist profiles. Imported 94 new accessions from four HTML snapshots; skipped 2 repeated accessions. Caption-derived classifications only; existing artist context preserved.

## v0.14
327 objects, 162 named artist profiles. Imported 116 new accessions from five HTML snapshots; skipped 4 repeated accessions. Caption-derived classifications only; existing artist context preserved.

## v0.15
Header simplified to MMAC ATLAS. Movement mode follows the selected artist on entry; unclassified artists receive an explicit notice and the full movement list. Artwork relationship links moved to individual artwork entries in artist sidebars and gallery, with accession-based preselection. No catalog changes.

## v0.16
Unclassified artists enter a neutral movement browser, with graph and profile hidden until a movement is explicitly selected. Classified artists open their associated movement. No catalog changes.

## v0.17
Restores the inherited 207-entry proposed movement taxonomy and curated historical links; adds provisional Pop Art context. Gray dots mean no currently cataloged association, not confirmed absence. Movement counts include unique accessions with either object-level or artist-level classifications; these are associations, not verified artwork movement attributions. Node radius uses square-root scaling with a readability cap; viewing controls offer holdings, visible connections, uniform size, contextual nodes and labels. Media mode groups existing catalog medium fields using overlapping keyword rules, with unclassified objects separately available. Media links represent parent/child or sibling taxonomy relationships, not documented influence. Both pages include media navigation, with rotation in spatial view. No new catalog or scholarly research was performed. Interactive browser testing outstanding.

### v0.18
Media constellation now uses independent, slow sinusoidal node drift in 2D and 3D, with selection-triggered motion surge, anchored active node, live edges and hit positions, and reduced-motion support. Animation redraws only while Media is visible (25 fps maximum). No catalog changes.

## v0.19
Movement Families shares the organic media renderer, with a holdings-only filter and legacy historical network. Families are provisional groupings of the inherited taxonomy; counts include artist-level affiliations. 3D Media has organic and analytical layouts, four presets, independently selectable axes, approximate family-level traits and collection-derived metrics. Missing analytical values are shown in a separate bottom band. No catalog records changed.

## v0.20
3D media and movement-family views now default to analytical axes, with color-coded projected arrows and persistent metric definitions. Movement-family axes use collection-derived metrics; organic layout axes are spatial only. Existing historical relationship view retained.

### v0.21
3D artist, historical movement, movement-family and media nodes use shared radial-gradient sphere shading. Flat 2D nodes and holdings-based radii are unchanged. Corrected an inherited artist renderer reference from links to edges.

## v0.22
Removed 3D artist label projection threshold; artist labels include holdings and sit outside node radius. Shared palette stylesheet harmonizes Media and Movement Families with existing cream sidebars, maroon header and charcoal stage. No catalog changes.

## v0.23
Collapsible media/movement family menus and detail sections; endpoint labels in all 3D renderers. Artist aesthetic axis uses explicit descriptive tags; other hashed categorical layouts are labeled as such. Official UM palette plus black/white; gradients and opacity blend those colors. No new catalog data.

### v0.24
Collection hub and radial connections in Media and Movement family overview; circular green-to-black stage gradients; darker sidebar text; persistent axis keys in legacy 3D maps and staggered endpoint labels. No catalog changes.

### v0.25
Compact shared sidebar typography: 12px menu headings, 11px menu text, 10px secondary notes. Mobile input sizes retained. No data or map rendering changes.

## v0.26 — Heritage
Shared maroon-to-black radial maps, Wheat sidebars, Tan controls, Glacier Sky nodes. UM 2013 wordmark linked directly from Wikimedia Commons (network required): https://upload.wikimedia.org/wikipedia/commons/3/3d/University_of_Montana_logo_%282013%29.svg. Source: https://commons.wikimedia.org/wiki/File:University_of_Montana_logo_(2013).svg. Prototype branding is subject to university trademark/brand approval. No collection data changes.

## v0.27
Logo loads locally first, then Wikimedia, with a visible text fallback. Run `bash install-logo.command` to download the original SVG locally. The SVG could not be fetched in the build environment.
