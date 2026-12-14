# Emma’s editing guide

## Art and homepage

1. Save an approved original image in artworks/ with a short, lowercase filename. Preserve its proportions and color. Copy an existing object in the artworks array in data.js.
2. Give it a unique id, title, artist, category, summary, image path, and descriptive alt text. Use statement for Emma’s exact paragraphs. Update the statement array when revising the writing. Leave uncertain dates or details empty.
3. For Beauty of Nature, add the original image and Emma’s approved description when available. Edit the existing beauty-of-nature entry to preserve its links.
4. Set artistProfile.featuredArtworkId for the hero and homepage.selected for the selected works. Edit homepage.hero, homepage.mission, artistProfile.story, and growth for the introduction and journey. Each growth entry holds a heading, description, and destination.

## Research and figures

Copy a researchProjects object, assign a unique id, and edit its description, questions, hypothesis, dataset, methods, findings, limitations, references, and publications. Each reference pairs a label with a URL. Use homepage.research to feature a project.

For paired regional measurements, add a researchFigures object with the matching projectId, a source, and rows in the order [region name, mean r, mean t]. Both signed charts use these rows. Check every value against the original figure. A different measurement requires its own chart labels and units.

Edit summerPrograms for program details and add approved student writing to reflection. Approved fair poster or presentation images belong in the fair record’s images array as objects with src, alt, and optional caption. Keep the full manuscript outside this repository until release and journal requirements are approved.

## Project milestones and Art for Healing

Give each exhibitionsAndAwards entry a unique id, title, and verified status (Award Recipient, Selected, Exhibited, Presented, or Submitted). Add period or date, organization, level, description, connection, and link as available. Use artworkId for the portfolio and relatedId for a companion record. Optional artworkImage and certificateImage each take an object with src, alt, and optional caption. exhibitionPhotos takes an array of these objects. Use only approved images. List two or three IDs in homepage.recognition. Research Presentations also appear on the research page.

Review artistProfile.story with Emma before publishing. Each string is a paragraph. Edit healing.campaigns for proposals and healing.goals for targets. In healing.results use null for unknown totals, 0 for a confirmed zero, and a formatted dollar amount for money raised.

Add dated entries to healing.updates with date (YYYY-MM-DD), title, description, status, optional reflection, images and phase (0 Planning, 1 Designing, 2 Engaging, 3 Fundraising, 4 Delivering, 5 Reflecting). Record only documented progress. For posters, cards, portraits or donation photos, add a title and images array to each healing.galleries entry. Each image needs src, alt and an optional caption. Use approved assets only. Empty collections stay hidden.

## Journal

Keep drafts outside this folder and Git history. After privacy review and approval, add an object to hospitalJournal with a title, ISO date, and essay array containing Emma’s original paragraphs. Omit names, patient details, private schedules, and identifying circumstances. Each published entry uses its date for its link. Use one entry per date. The archive sorts by date and the homepage shows the latest three.

## Preview and publish

Open index.html or start the local server described in README.md. Refresh after saving. Check links, artwork proportions, chart values, journal dates, and the mobile menu.

Once the local preview is approved, open this repository in GitHub Desktop. In Changes, review each diff and asset, select the intended files, enter a summary, and choose Commit to the current branch. Check the destination remote and branch, then choose Push origin. After GitHub Pages deploys, open the published project URL and repeat the navigation check.

