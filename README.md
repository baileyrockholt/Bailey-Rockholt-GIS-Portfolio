# Bailey Rockholt — Environmental GIS & Spatial Data Analysis

Static portfolio for the existing GitHub Pages repository. No framework or build dependency is required.

## Pages and assets

- index.html: homepage, projects, current work, background, skills, résumé status, contact.
- california-wildfire.html: R and ArcGIS Online case study with all four original charts.
- lake-tahoe.html: ArcGIS Pro map, workflow, methodology, and limitations.
- clarkia-habitat.html: botanical mapping case study and workflow.
- style.css and site.js: responsive styling and accessible mobile navigation.

All nine original images remain at the repository root, unchanged. Map previews retain their full composition. Case studies offer original-resolution viewing and image downloads. Navigation works without JavaScript; the enhanced mobile menu supports Escape and expanded-state announcements. Reduced-motion preferences are respected.

## Validate and preview

Run node check-site.cjs and node --check site.js. Serve this directory using a static HTTP server, or open index.html directly. No build step is required. Relative paths support deployment beneath /Bailey-Rockholt-GIS-Portfolio/.

## Update content

Edit the HTML pages directly. Keep source image names or update their references. Retain documentation limitations until the source data, citations, and analysis details are supplied. Do not infer causal findings, completed research, or publication status from map exports.

The consolidated environmental GIS résumé is in assets/Bailey_Rockholt_Environmental_GIS_Resume.pdf. Confirmed dates: State Parks August 2026–Present; B.S. December 2022; CMS ended August 2026; USDA remains active. This earlier generated version was replaced on December 11 with Bailey’s newly supplied two-page résumé. The supplied version includes city, phone, email, and professional links. Other original résumé variants are not committed.

Supplied R and Python scripts are retained in code/ with setup instructions, interpretation limits, and a generated Python example. The R script is a recovered workflow, reviewed but not rerun because its raw CSV and the R runtime were unavailable. The Python tool is a separately labeled exploratory prototype, not an official agency product or validated agronomic model. See crop-suitability.html.

## Public map verification

Verified without authentication on November 7, 2026 through ArcGIS item metadata and item data:

- https://arcg.is/1vK0ru3 resolves to web map 9f0e311728474400ae384e9b4a210f7d, titled California Wildfire Analysis (2013-2019), owner baileyrockholt, access public. The layer configuration includes county boundaries and the wildfire analysis feature service.
- Web map 8f87df10fd2b419f9c45ee53890ff7ae is California Recreation and Conservation Explorer, owner baileyrockholt, access public. Layers include public lands, critical habitat, recreation, and current wildfire groups. This map appears separately from the three case studies.

Public item availability does not guarantee that every third-party layer will remain available. No interactive map was substituted for Tahoe or Clarkia. Reference portfolio metadata was inspected for context; its visual design was not copied.

## Validation performed

Five pages and 126 local references passed file/anchor, unique-id, image-alt, viewport, and heading checks. JavaScript syntax and git whitespace checks passed. Desktop homepage and 390px mobile homepage and Tahoe case study were inspected in the browser. Mobile menu expansion and Escape dismissal worked. The full-resolution and download destinations are original image files.

## Review and deployment

Based on main commit 4c952d2. Local development branch: portfolio/environmental-gis-case-studies. Do not merge or deploy to main without Bailey's approval.

GitHub installation access is now verified. The development branch and pull request #1 are available for review. Do not merge or deploy without Bailey's approval.

## Case study refinements

The wildfire page includes the verified public ArcGIS map in a responsive frame with a direct-link fallback. Original chart captions now explain the visible annual/monthly peaks and county rankings, and correct the distinction between acres burned and ecological burn severity. Tahoe and Clarkia workflow captions describe the visible layer/symbology evidence and identify remaining source-data questions.

The ArcGIS embedded wildfire map now renders in the local browser with map attribution and zoom controls visible. Desktop and 390px mobile views were checked, including the new Python project page; a mobile grid-overflow issue was corrected and the page width now fits the viewport. The résumé returns HTTP 200 as application/pdf. Static link, syntax, and Python prototype checks pass. The two-page résumé PDF was rendered and both pages visually inspected.

## Preview review

A complete offline preview ZIP accompanies this revision. Extract it and open index.html. Maps require internet access; the rest of the site and résumé work locally. Do not merge or deploy until Bailey has reviewed the preview.

## What the Land Grows StoryMap

Bailey confirmed on December 11, 2026 that the Cuesta College GIS certificate has been earned. The homepage and consolidated résumé now show it as earned rather than expected; no exact award date is inferred.

Added December 11, 2026 as the lead featured project with a dedicated methods page, direct public StoryMap link, and verified world-overview map link. The existing mountain photograph remains the homepage hero.

Public ArcGIS metadata identifies StoryMap 7654134067024a87a8aab2241d75fb26 as What the Land Grows, owner baileyrockholt, access public. All 15 web-map item resources also returned public access and the same owner. Item checks establish sharing status; they do not validate every layer or numerical result. The case study reflects the current published story rather than earlier proposed outlines. Submission was confirmed in the chat Review StoryMap Access and Authorship. No award or finalist status is claimed.

The cover image comes from the StoryMap resource Photo_Mekong_Copernicus_ESA_2023.jpg. Visible credit and the original CC BY-SA 3.0 IGO license link accompany the image.

## Conservation and field experience

Added the documented Santa Ana sucker research support, Fisheries Resource Volunteer Corps service, California bighorn sheep monitoring, and CSU Sacramento aquaponics experience from Bailey's supplied CV and résumé variants. March 2026 and June 2025 are dates stated in the source CV, not inferred continuous service periods. No private field coordinates or research/client photos were published. The alpine-pond description now distinguishes sampling-location/elevation cartography from proposed hydrology, persistence, and solar-exposure analyses, consistent with the GIS Portfolio Project chat.

### GIS volunteering — December 11, 2026
Added a separate GIS volunteering section based on direct project correspondence: Felidae Conservation Fund (maps delivered and acknowledged), Sutter Buttes Regional Land Trust (project setup), Tahoe Rim Trail Association (initial layer review), SYRCL (water-temperature visualization scoping), and Tahoe-Pyramid Trail (structure-inventory onboarding). Status reflects the available correspondence; planned work is not presented as completed. Felidae camera maps and locations are explicitly private. No partner attachments, credentials, parcel records, or monitoring coordinates are included.

### Résumé attachment and editorial review — December 11, 2026
The résumé download now serves the exact newly supplied PDF (unchanged). Its B.S. January 2023 and CMS June 2026 dates differ from Bailey’s earlier direct confirmation of December 2022 and August 2026; these are flagged in the review rather than silently reconciled. The homepage retains the directly confirmed B.S. date. Removed the speculative future-interests list, unfinished Kings County project teaser, proposed alpine analyses, repeated interests, and vague experience placeholder. Updated State Parks title and internship wording from the supplied résumé, preserving the distinction between orientation/planned research and completed output.

## Portfolio strengthening — December 11, 2026
Added Hawaii coffee suitability as a finished coursework case study using the existing project map and Maxent report/results. Layout provenance and random-split/iteration-limit caveats are explicit. Removed the repeated introduction, elevated outcome-focused project summaries, made the Python prototype secondary, and collapsed supplementary fieldwork under an accessible native disclosure. Alpine maps remain unshared pending review of public-release suitability. No private partner data was added.

### Hands-on tools
Added a browser implementation of the supplied Python crop scoring logic, using its exact county/crop constants. Inputs are editable; results explain the lowest factor and export to CSV. Scores are labeled as points, not probabilities or advice. Added an expandable recreation-map embed with its existing direct-link fallback. Partner cartography descriptions now foreground delivered work.
