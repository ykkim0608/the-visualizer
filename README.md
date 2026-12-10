# The Visualizer

Emma Cheon's English-language art portfolio and journal. The site uses plain HTML, CSS, and JavaScript. Edit `data.js` to update the content. No build step is required.

## Add an artwork

1. Put your photograph in the `artworks/` folder. Use a lowercase filename with hyphens, such as `my-new-artwork.jpg`.
2. Open `data.js`, find the `artworks` array, and copy the existing artwork object. Paste the copy inside that array after the existing entry, with a comma between the two objects.
3. Give the new artwork a unique `id`. Set `title`, `artist`, `image`, `alt`, `medium`, `category`, and `summary`. The image path is relative to the site, such as `artworks/my-new-artwork.jpg`. In `alt`, briefly describe what someone would see. Use a category exactly as written in the `categories` array.
4. Fill in confirmed dates using `YYYY-MM-DD`. Leave unknown values empty. Keep your own statement in the `statement` array and the short gallery description in `summary`. Use `instagramPostUrl` only once the exact post link is known.
5. To feature an artwork on the homepage, set `artistProfile.featuredArtworkId` to its `id`.

The current image for **Love and Devotion** is `artworks/love-and-devotion.png`. To replace it with a higher-resolution photo, update that file or put the new photo in `artworks/` and point the `image` field to it. Crop away Instagram controls and margins while preserving the complete artwork and signature. Confirm the provisional October 4, 2026 date before adding it to `publicationDate`.

## Add process images or a process entry

Put your files in `process/`. Add an object like this inside an artwork's `processImages` array or an entry's `images` array. Write an accurate description of each actual image.

```js
{ src: "process/your-file.jpg", alt: "Describe the image", caption: "Optional caption" }
```

To add a standalone entry in Behind the Canvas, add an object to `artisticProcesses`. Use `title`, `date`, `description`, and `images`. Available text fields include `initialSketches`, `compositionStudies`, `colorStudies`, `workInProgress`, `finalArtwork`, and `reflection`.

## Publish a hospital journal entry

Add an object to `hospitalJournal` with `title`, `date`, `experience`, `observation`, `questions`, `furtherExploration`, `reflection`, and optional `connectionToArt`. Entries with dates appear newest first. To share a continuous essay, set `essay` to an array of paragraphs. If only a date range is known, use `period` for a display label. Remove patient identifiers, medical records, and other confidential details. Use only photographs you are allowed to share.

## Update research information

Add a record to `researchProjects` with `title`, `date`, `category`, and `description`. Use `questions` and `methods` for the study design, `findings` and `dataVisualization` for evidence, and `interpretation` for the artistic response. Use `publications`, `link`, and `images` for relevant materials. Store supporting images in `research/`.

## Add a community project

Add a record to `communityProjects` with `title`, `date`, `category`, `description`, and `status`. Use one of `Completed`, `Ongoing`, or `Planned`. Add photos in `community/` and reference them in the record's `images` array.

## Add an exhibition or award

Add a verified record to `exhibitionsAndAwards` with `title`, `date`, `description`, `award`, and `link`. Store the photo in `exhibitions/` and enter its relative path in `image`. Use `alt` to describe it.

For all records, optional fields may be omitted or left empty. Use quotes around text, and separate objects and fields with commas. You can preview changes locally before sharing them.

## Preview locally

1. Open a terminal in the folder containing `index.html`.
2. Run `python3 -m http.server 3000` (Windows users can run `py -m http.server 3000`).
3. Open [http://localhost:3000](http://localhost:3000) in your browser.
4. After editing, save the files and refresh the browser. Press Ctrl+C in the terminal when finished.

## Publish with GitHub Pages after content approval

1. Create a GitHub repository and upload the contents of this folder to its `main` branch. Keep `index.html`, `style.css`, `data.js`, and `app.js` at the repository root, alongside the asset folders.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.
3. Open the site link shown in GitHub Pages settings when deployment finishes. Check the homepage, navigation, and images at that address.
4. Commit later updates to the same branch. GitHub Pages redeploys them automatically.
