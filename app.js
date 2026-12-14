"use strict";

const main = document.querySelector("main");
const navigation = document.querySelector("#navigation");
const menu = document.querySelector(".menu-toggle");
const viewer = document.querySelector("#image-viewer");
const profile = content.artistProfile;
const arrow = '<span class="arrow-diagonal" aria-hidden="true"></span>';
let activeCategory = "";
let viewerTrigger;

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));

function dateLabel(date) {
  const parsed = new Date(date);
  if (!date || Number.isNaN(parsed.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long", timeZone: "UTC"
  }).format(parsed);
}

function artworkUrl(artwork) {
  return "#artwork/" + encodeURIComponent(artwork.id);
}

function artworkImage(artwork, { cover = false, zoom = false } = {}) {
  const fallback = cover
    ? '<span class="cover-ring" aria-hidden="true"></span><span class="cover-label"><span class="cover-mark" aria-hidden="true"></span><small>Featured artwork</small><strong>' + escapeHtml(artwork.title) + '</strong><span class="cover-credit">' + escapeHtml(artwork.artist) + '</span></span>'
    : '<span class="media-note">Artwork image unavailable</span>';
  const image = artwork.image
    ? `<img src="${escapeHtml(artwork.image)}" alt="${escapeHtml(artwork.alt || artwork.title)}" loading="${cover || zoom ? "eager" : "lazy"}" data-art-image hidden>`
    : "";
  return `<div class="art-media ${cover ? "cover" : ""} ${zoom ? "detail-media" : ""}">
    <div class="art-fallback">${fallback}</div>
    ${image}
    ${zoom ? '<button type="button" class="zoom-button" hidden>View full screen <span class="expand-icon" aria-hidden="true"></span></button>' : ""}
  </div>`;
}

function prepareArtworkImages(artwork) {
  main.querySelectorAll("[data-art-image]").forEach(image => {
    // A hidden lazy image cannot enter the viewport until it has a layout box.
    image.hidden = false;
    const media = image.closest(".art-media");
    const zoom = media.querySelector(".zoom-button");
    const ready = () => {
      media.classList.add("has-image");
      if (zoom) zoom.hidden = false;
    };
    const unavailable = () => {
      image.hidden = true;
      media.classList.remove("has-image");
      if (zoom) zoom.hidden = true;
      if (media.classList.contains("cover")) {
        main.querySelector(".image-status")?.removeAttribute("hidden");
      }
    };

    image.addEventListener("load", ready);
    image.addEventListener("error", unavailable);
    if (image.complete) (image.naturalWidth ? ready : unavailable)();
    if (zoom) zoom.addEventListener("click", () => openViewer(artwork, zoom));
  });
  if (!profile.featuredArtworkId || (artwork && !artwork.image)) {
    main.querySelector(".image-status")?.removeAttribute("hidden");
  }
}

function openViewer(artwork, trigger) {
  viewerTrigger = trigger;
  const image = new Image();
  image.src = artwork.image;
  image.alt = artwork.alt || artwork.title;
  viewer.querySelector("#viewer-title").textContent = artwork.title;
  viewer.querySelector(".viewer-image").replaceChildren(image);
  viewer.showModal();
  document.body.classList.add("viewing-image");
}

viewer.querySelector("button").addEventListener("click", () => viewer.close());
viewer.addEventListener("close", () => {
  document.body.classList.remove("viewing-image");
  viewer.querySelector(".viewer-image").replaceChildren();
  if (viewerTrigger?.isConnected) viewerTrigger.focus();
});


function homeSection(title, body, href, label) {
  return `<section class="wrap editorial"><h2>${escapeHtml(title)}</h2>${body}<a class="text-link" href="#${href}">${escapeHtml(label)} ${arrow}</a></section>`;
}

function homeFeatures() {
  const h = content.homepage;
  const research = content.researchProjects.find(p => p.id === h.research);

  const works = h.selected.map(id => content.artworks.find(a => a.id === id)).filter(Boolean);
  const project = content.healing;
  return projectStory() +
    homeSection(project.title, `<p class="eyebrow">Current initiative · ${escapeHtml(project.status)}</p><p>${escapeHtml(project.subtitle)}</p><p>${escapeHtml(project.introduction[1])}</p>`, "community", "Explore Art for Healing") +
    homeSection("Selected Artworks", `<div class="triptych">${works.map(a => `<a class="selected-art" href="${artworkUrl(a)}">${artworkImage(a)}<h3>${escapeHtml(a.title)}</h3></a>`).join("")}</div>`, "portfolio", "Visit the portfolio") +
    (research ? homeSection("Exploring the Fatigued Mind.", `<p class="eyebrow">${escapeHtml(research.period)} · ${escapeHtml(research.category)}</p><h3>${escapeHtml(research.title)}</h3><p>${escapeHtml(research.description)}</p><p>25 original participants · 90-minute fatigue task · 9 cortical regions</p>`, "research", "Explore the research") : "") +
    `<div class="wrap">${bookFeature()}</div>` +
    journalHighlights() +
    recognitionHighlights();
}

function recognitionLink(record) {
  return `<a href="#exhibitions/${encodeURIComponent(record.id)}">${escapeHtml(record.title)} ${arrow}</a>`;
}

function recognitionHighlights() {
  const selected = content.homepage.recognition.map(id =>
    content.exhibitionsAndAwards.find(record => record.id === id)
  ).filter(Boolean).slice(0, 3);
  return `<section class="wrap editorial recognition">
    <p class="eyebrow">EXHIBITIONS &amp; RECOGNITION</p>
    <h2>Sharing the Vision.</h2>
    <p>Selected exhibitions and recognitions that reflect my journey in art and visual expression.</p>
    <div class="triptych">${selected.map(record => `<article>
      <p class="eyebrow">${escapeHtml(record.period)} · ${escapeHtml(record.status)}</p>
      <h3>${recognitionLink(record)}</h3>
      <p>${escapeHtml(record.description)}</p>
    </article>`).join("")}</div>
    <a class="text-link" href="#exhibitions">View Exhibitions &amp; Awards ${arrow}</a>
  </section>`;
}

function artworkRecognition(artwork) {
  const matches = content.exhibitionsAndAwards.filter(record => record.artworkId === artwork.id);
  if (!matches.length) return "";
  return `<section class="editorial"><h2>Exhibitions &amp; Awards</h2>
    ${matches.map(record => `<p class="eyebrow">${escapeHtml(record.period || record.date)} · ${escapeHtml(record.status)}</p>
      <h3>${recognitionLink(record)}</h3><p>${escapeHtml(record.organization)}</p>`).join("")}
  </section>`;
}

function projectStory() {
  const work = content.artworks.find(a => a.id === "human-features-collage");
  const photos = profile.storyPhotos.length ? profile.storyPhotos : work ? [{src: work.image, alt: work.alt, caption: work.title + " · " + work.artist}] : [];
  return `<section class="story" id="my-story"><div class="wrap story-inner">
    <div class="narrative"><p class="eyebrow">My Story · Emma Cheon</p><h2>Why I Started <em>The Visualizer.</em></h2>
      ${profile.storyQuote ? `<p class="story-quote"><em>${escapeHtml(profile.storyQuote)}</em></p>` : ""}
      <p>${escapeHtml(profile.story[0])}</p><p>${escapeHtml(content.homepage.mission)}</p>
      <a class="text-link" href="#story">Read My Story &amp; Mission ${arrow}</a></div>
    ${imageGrid(photos, "carousel")}
  </div></section>
  <section class="wrap editorial"><h2>My Growth Journey</h2><ol class="pathway">
    ${content.growth.map(stage => `<li><a href="#${escapeHtml(stage.page)}"><h3>${escapeHtml(stage.title)} ${arrow}</h3>
    ${stage.period ? `<time>${escapeHtml(stage.period)}</time>` : ""}<p>${escapeHtml(stage.description)}</p></a>
    ${imageGrid(stage.images, "carousel")}</li>`).join("")}
  </ol></section>
  <section class="wrap editorial vision">
    <div><p class="eyebrow">My Mission</p><h2>Making the Invisible <em>Visible.</em></h2>
    <p>${escapeHtml(content.homepage.mission)}</p>
    <p class="framework">Observation → Expression → Understanding → Impact</p></div>
    <figure><div class="venn">
      <span>Art<small>Expression</small></span><span>Science<small>Understanding</small></span>
      <span>Humanity<small>Compassion</small></span><strong>The<br>Visualizer</strong>
    </div><figcaption><a href="#community">See the Unseen: Art for Healing ${arrow}</a></figcaption></figure>
  </section>`;
}

function renderHealing() {
  const project = content.healing;
  const updates = [...project.updates].sort((a,b) => b.date.localeCompare(a.date));
  main.innerHTML = `<article class="wrap page healing">
    ${sectionIntro(project.title, project.subtitle, project.status)}
    ${activityPhotos(project.banner, "Fundraising event", "banner")}
    <div class="narrative">${project.introduction.map(p => `<p>${escapeHtml(p)}</p>`).join("")}</div>
    <div class="campaigns">${project.campaigns.map(c => `<section><p class="eyebrow">${escapeHtml(c.status)}</p>
      <h2>${escapeHtml(c.title)}</h2>${c.slogan ? `<p><em>${escapeHtml(c.slogan)}</em></p>` : ""}
      <p>${escapeHtml(c.description)}</p>${activityPhotos(c.images, c.photoLabel, c.layout)}</section>`).join("")}</div>
    <section class="editorial"><h2>Campaign Goals</h2><ul class="tags">${project.goals.map(g => `<li>${escapeHtml(g)}</li>`).join("")}</ul></section>
    <section class="editorial"><h2>Verified Impact</h2><dl class="impact">${Object.entries(project.results).map(([label,value]) =>
      `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value ?? "—")}</dd></div>`).join("")}</dl><p>— indicates a result awaiting verification.</p></section>
    ${updates.length ? `<section class="editorial"><h2>Project Updates</h2>${updates.map(u => recordCard({...u, category: project.phases[u.phase]}, {fields:[["Student Reflection","reflection"]]})).join("")}</section>` : ""}
    ${project.galleries.filter(g => g.images?.length).map(g => `<section class="editorial"><h2>${escapeHtml(g.title)}</h2>${imageGrid(g.images, g.layout)}</section>`).join("")}
    <a class="text-link" href="#journal">Read the Hospital Journal ${arrow}</a></article>`;
}

function journalHighlights() {
  const recent = [...content.hospitalJournal].sort((a,b) => b.date.localeCompare(a.date)).slice(0,3);
  return homeSection("From My Hospital Journal", `<p>Personal observations and reflections from hospital volunteering.</p><div class="triptych">${recent.map(j => `<article><time>${dateLabel(j.date)}</time><h3><a href="#journal/${encodeURIComponent(j.date)}">${escapeHtml(j.title)}</a></h3></article>`).join("")}</div>`, "journal", "Read the hospital journal");
}

function researchCharts(project) {
  return content.researchFigures.filter(f => f.projectId === project.id).map(f =>
    `<section><h3>Scientific Data Visualization</h3><div class="charts">${["r","t"].map((metric,i) => {
      const extent = Math.ceil(Math.max(...f.rows.map(row => Math.abs(row[i+1]))) * 2)/2 || 1;
      return `<figure class="research-chart"><h4>Mean ${metric}-values</h4><dl>${f.rows.map(row => {
        const v = row[i+1], width = Math.abs(v) / extent * 50;
        return `<div><dt>${escapeHtml(row[0])}</dt><dd><span class="plot" aria-hidden="true"><i style="left:${v < 0 ? 50-width : 50}%;width:${width}%"></i></span><span>${v.toFixed(2)}</span></dd></div>`;
      }).join("")}</dl><figcaption>Regional means from the ${i ? "task contrast" : "fatigue correlation"} map. The center line marks zero. Scale −${extent} to +${extent}. Source: ${escapeHtml(f.source)}</figcaption></figure>`;
    }).join("")}</div></section>`
  ).join("");
}

function renderHome() {
  const featured = content.artworks.find(artwork => artwork.id === profile.featuredArtworkId);
  const [firstLine, ...subtitle] = profile.subtitle.split(" ");
  main.innerHTML = `<div class="wrap hero">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Art, emotion &amp; neuroscience</p>
      <h1>${escapeHtml(firstLine)}<br><em>${escapeHtml(subtitle.join(" "))}.</em></h1>
      <p class="intro">${escapeHtml(content.homepage.hero)}</p>
      <div class="hero-actions">
        <a class="button primary" href="#portfolio">Explore the portfolio <span aria-hidden="true">→</span></a>
        <a class="text-link" href="#my-story">My story <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    ${featured ? `<figure class="featured">
      <a class="featured-link" href="${artworkUrl(featured)}" aria-label="Explore ${escapeHtml(featured.title)}">${artworkImage(featured, { cover: true })}</a>
      <figcaption><div><p class="eyebrow">Featured work</p><a href="${artworkUrl(featured)}" class="caption-title">${escapeHtml(featured.title)}</a>
      <p class="image-status" ${featured.image ? "hidden" : ""}>Artwork image unavailable</p></div>
      <a href="${artworkUrl(featured)}" class="round-link" aria-label="View artwork details">${arrow}</a></figcaption>
    </figure>` : ""}
  </div>
  ${homeFeatures()}
`;
  prepareArtworkImages(featured);
}

function sectionIntro(title, description, eyebrow = "") {
  return `<header class="section-intro">
    ${eyebrow ? `<p class="eyebrow"><span></span> ${escapeHtml(eyebrow)}</p>` : ""}
    <h1>${escapeHtml(title)}</h1>
    ${description ? `<p>${escapeHtml(description)}</p>` : ""}
  </header>`;
}

function artworkCard(artwork) {
  if (!artwork.image) return `<article class="artwork-note"><h2><a href="${artworkUrl(artwork)}">${escapeHtml(artwork.title)} ${arrow}</a></h2><p>${escapeHtml(artwork.summary)}</p></article>`;
  return `<article class="art-card">
    <a class="featured-link" href="${artworkUrl(artwork)}" aria-label="View ${escapeHtml(artwork.title)}">${artworkImage(artwork)}</a>
    <div class="card-copy"><p class="eyebrow">${escapeHtml(artwork.category)}</p>
    <h2><a href="${artworkUrl(artwork)}">${escapeHtml(artwork.title)} ${arrow}</a></h2>
    <p>${escapeHtml(artwork.summary)}</p></div>
  </article>`;
}

function renderGallery() {
  const section = content.sections.portfolio;
  main.innerHTML = `<section class="wrap page">
    ${sectionIntro(section.title, section.description)}
    ${imageGrid(section.banner, "banner")}
    <div class="filter-list" role="group" aria-label="Filter artworks">${["", ...content.categories].map(category =>
      `<button type="button" data-category="${escapeHtml(category)}" aria-pressed="${category === activeCategory}">${escapeHtml(category || "All Artworks")}</button>`).join("")}</div>
    <p id="gallery-count" class="eyebrow gallery-count" role="status"></p>
    <div class="gallery-grid"></div>
  </section>`;

  function updateGallery() {
    const results = content.artworks.filter(artwork => !activeCategory || artwork.category === activeCategory);
    main.querySelector("#gallery-count").textContent = `${results.length} ${results.length === 1 ? "artwork" : "artworks"}`;
    main.querySelector(".gallery-grid").innerHTML = results.length
      ? results.map(artworkCard).join("")
      : '<p class="empty">No artworks in this category yet.</p>';
    main.querySelectorAll("[data-category]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
    });
    prepareArtworkImages();
  }

  main.querySelector(".filter-list").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    updateGallery();
  });
  updateGallery();
}

function textBlocks(fields) {
  return fields.filter(([, value]) => value).map(([label, value]) =>
    `<section class="text-block"><h3>${escapeHtml(label)}</h3>${(Array.isArray(value) ? value : [value]).map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("")}</section>`
  ).join("");
}

const localPreview = location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);

function activityPhotos(images, label, layout = "carousel") {
  if (images?.length) return imageGrid(images, layout);
  if (!localPreview || !label) return "";
  return `<div class="photo-slot ${layout === "banner" ? "wide-slot" : ""}">
    <div class="local-gallery"></div>
    <label><span class="eyebrow">Local preview only</span>
      <strong>${escapeHtml(label)}</strong>
      <span class="choose-photo">Choose photos</span>
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple>
    </label>
    <small>Photos stay on this device and clear when you leave this page.</small>
  </div>`;
}

const previewUrls = new Set();
main.addEventListener("change", event => {
  const input = event.target;
  const slot = input.closest(".photo-slot");
  if (!slot || !input.files?.length) return;
  const gallery = slot.querySelector(".local-gallery");
  for (const img of gallery.querySelectorAll("img")) {
    URL.revokeObjectURL(img.src);
    previewUrls.delete(img.src);
  }
  const photos = Array.from(input.files, (file, index) => {
    const src = URL.createObjectURL(file);
    previewUrls.add(src);
    return { src, alt: slot.querySelector("strong").textContent + " " + (index + 1) };
  });
  gallery.innerHTML = imageGrid(photos, "carousel");
  slot.classList.add("has-preview");
  slot.querySelector(".choose-photo").textContent = "Replace photos";
});

function imageGrid(images, layout = "grid") {
  if (!images?.length) return "";
  const carousel = layout === "carousel" && images.length > 1;
  const controls = carousel ? `<div class="photo-controls">
    <button type="button" data-step="-1" aria-label="Previous photo">←</button>
    <button type="button" data-step="1" aria-label="Next photo">→</button></div>` : "";
  return `<div class="photos">${controls}<div class="image-grid ${escapeHtml(layout)}">
    ${images.map(photo => {
      const caption = [photo.caption, dateLabel(photo.date), photo.project].filter(Boolean).join(" · ");
      return `<figure><button type="button" class="photo-open" aria-label="Enlarge ${escapeHtml(photo.alt)}">
        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy"></button>
        ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""}</figure>`;
    }).join("")}</div></div>`;
}

main.addEventListener("click", event => {
  const trigger = event.target.closest(".photo-open, [data-step]");
  if (!trigger) return;
  if (trigger.dataset.step) {
    const track = trigger.closest(".photos").querySelector(".carousel");
    const slides = [...track.children];
    const current = slides.findIndex(slide => slide.offsetLeft >= track.scrollLeft - 1);
    const next = (current + Number(trigger.dataset.step) + slides.length) % slides.length;
    track.scrollLeft = slides[next].offsetLeft;
    return;
  }
  const photo = trigger.querySelector("img");
  openViewer({ image: photo.src, alt: photo.alt, title: trigger.nextElementSibling?.textContent || photo.alt }, trigger);
});

function bookFeature(detail = false) {
  const book = content.book;
  const cover = imageGrid(book.cover, "carousel") || (localPreview ? `<div class="proof-cover">
    <small>Concept cover · Local preview</small><strong>${escapeHtml(book.title)}</strong>
    <em>${escapeHtml(book.subtitle)}</em><span>${escapeHtml(book.author)}</span></div>` : "");
  const tag = detail ? "h1" : "h3";
  return `<section class="editorial book-feature ${cover ? "paired" : ""}">
    ${cover}<div>${detail ? '<p class="eyebrow">About the Book</p>' : '<h2 class="book-origin">From Journal to Book</h2>'}
    <p class="eyebrow">${escapeHtml(book.status)}</p>
    <${tag}>${escapeHtml(book.title)}</${tag}><p class="book-sub"><em>${escapeHtml(book.subtitle)}</em></p>
    <p>Written and illustrated by ${escapeHtml(book.author)}</p><p>${escapeHtml(detail ? book.description : book.feature)}</p>
    <a class="text-link" href="${detail ? "#journal" : "#book"}">${detail ? "Read the Hospital Journal" : "Explore the Book Project"} ${arrow}</a></div></section>`;
}

function bookList(title, entries, intro = "") {
  if (!entries.length) return "";
  return `<section class="editorial"><h2>${title}</h2>${intro}<ol class="book-list">
    ${entries.map(item => `<li><div class="eyebrow">${escapeHtml([dateLabel(item.date), item.status].filter(Boolean).join(" · "))}</div>
      <h3>${escapeHtml(item.title)}</h3>
      ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
      ${item.sourceTitle ? `<a class="text-link" href="#journal/${item.date}">Read the journal entry · ${escapeHtml(item.sourceTitle)}</a>` : ""}
      ${item.excerpt ? `<blockquote>${escapeHtml(item.excerpt)}</blockquote>` : ""}
      ${imageGrid(item.images, item.layout)}</li>`).join("")}</ol></section>`;
}

function bookFacts(title, fields, links = "") {
  const rows = Object.entries(fields).filter(([,value]) => value);
  if (!rows.length && !links) return "";
  return `<section class="editorial"><h2>${title}</h2><dl class="book-facts">${rows.map(([key,value]) =>
    `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>${links}</section>`;
}

function renderJournal(entry) {
  const info = content.sections.journal;
  const entries = [...content.hospitalJournal].sort((a,b) => b.date.localeCompare(a.date));
  const selected = entries.find(item => item.date === entry);
  const card = item => recordCard(item, archiveSettings.journal);
  if (selected) {
    main.innerHTML = `<article class="wrap page"><a class="text-link back-link" href="#journal/reflections">← Journal &amp; Reflections</a>
      <h1>Hospital Journal</h1>
      ${card(selected)}<p><a class="text-link" href="#book">From Journal to Book ${arrow}</a></p></article>`;
    return;
  }
  main.innerHTML = `<article class="wrap page">
    ${sectionIntro(info.title, info.description, "Junior Volunteer · St. Peter’s Hospital")}
    ${activityPhotos(info.banner, info.photoLabel, "banner")}
    <section class="editorial" id="volunteer"><h2>My Volunteer Journey</h2>
      <p>${escapeHtml(info.journey)}</p><a class="text-link" href="#community">Art for Healing ${arrow}</a></section>
    ${info.photos.length ? `<section class="editorial"><h2>Activity Photo Gallery</h2>${imageGrid(info.photos, "carousel")}</section>` : ""}
    <section class="editorial" id="reflections"><h2>Journal &amp; Reflections</h2>
      <div class="archive-records">${entries.map(card).join("")}</div></section>
    ${bookFeature()}
  </article>`;
}

function selectedEssays(book) {
  return book.essays.map(selection => {
    const source = content.hospitalJournal.find(item => item.date === selection.journalDate);
    if (!source) return selection;
    return { title: selection.title || source.title, date: source.date, sourceTitle: source.title,
      excerpt: source.essay?.[0], images: source.illustrations };
  });
}

function renderBook() {
  const book = content.book;
  const links = book.status === "Published" && book.publication["Publication date"]
    ? Object.entries(book.purchase).filter(([,url]) => url.startsWith("https://")).map(([label,url]) =>
      `<a class="text-link" href="${escapeHtml(url)}">${escapeHtml(label)} ${arrow}</a>`).join(" ") : "";
  main.innerHTML = `<article class="wrap page book">${bookFeature(true)}
    <section class="editorial"><h2>From Journal to Book</h2><p>${escapeHtml(book.process)}</p>
      <a class="text-link" href="#journal/reflections">Journal &amp; Reflections ${arrow}</a></section>
    ${book.motivation.length ? textBlocks([["Why I Am Writing This Book", book.motivation]]) : ""}
    ${book.updates.length ? bookFacts("Planned Book Format", book.format) : ""}
    ${bookList("Selected Essays", selectedEssays(book), "<p>Proposed titles and reflection dates</p>")}
    <section class="editorial"><h2>Original Artwork &amp; Illustrations</h2>
      ${book.illustrations.length ? imageGrid(book.illustrations, "carousel") : "<p>Emma plans to pair the essays with her own drawings and artwork.</p>"}</section>
    ${bookList("Behind the Book", book.updates) || bookFacts("Behind the Book · Planned Format", book.format)}
    ${bookList("Publication Journey", book.stages, "<p>Planned stages from journal to publication</p>")}
    ${bookFacts("Publication &amp; Distribution", book.publication, links) || '<section class="editorial"><h2>Publication &amp; Distribution</h2><p>The book is in development. A release date has yet to be announced.</p></section>'}
    ${bookList("Community Outreach", book.outreach) || '<section class="editorial"><h2>Community Outreach</h2><p>Community outreach is a planned stage of the book project.</p><a class="text-link" href="#community">Explore Art for Healing →</a></section>'}</article>`;
}

function renderArtwork(artwork) {
  const metadata = [
    ["Artist", artwork.artist], ["Medium", artwork.medium], ["Category", artwork.category],
    ["Created", dateLabel(artwork.creationDate)], ["Published", dateLabel(artwork.publicationDate)], ["Dimensions", artwork.dimensions]
  ].filter(([, value]) => value);
  const related = content.artworks.filter(item => item.id !== artwork.id && (artwork.relatedIds
    ? artwork.relatedIds.includes(item.id)
    : item.category === artwork.category));
  main.innerHTML = `<article class="wrap page artwork-page">
    <a class="text-link back-link" href="#portfolio"><span aria-hidden="true">←</span> Back to portfolio</a>
    ${sectionIntro(artwork.title, artwork.summary, "Artwork")}
    <div class="artwork-layout">
      ${artwork.image ? artworkImage(artwork, { zoom: true }) : artworkRecognition(artwork)}
      <aside class="artwork-meta" aria-label="Artwork metadata">
        <h2>Artwork details</h2><dl>${metadata.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
        ${artwork.themes?.length ? `<h3>Themes</h3><ul class="tags">${artwork.themes.map(theme => `<li>${escapeHtml(theme)}</li>`).join("")}</ul>` : ""}
        <a class="text-link" href="${escapeHtml(artwork.instagramPostUrl || profile.instagram)}">${artwork.instagramPostUrl ? "View Instagram post" : "Emma on Instagram"} ${arrow}</a>
      </aside>
    </div>
    ${artwork.image ? artworkRecognition(artwork) : ""}
    ${imageGrid(artwork.images, artwork.layout)}
    <div class="artwork-writing">
      ${artwork.statement?.length ? `<section><h2>Artist statement</h2><blockquote>${artwork.statement.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("")}<cite>— ${escapeHtml(artwork.artist)}</cite></blockquote></section>` : ""}
      ${artwork.symbolism?.length ? `<section><h2>Color &amp; symbolism</h2><dl class="symbolism">${artwork.symbolism.map(item => `<div><dt><span aria-hidden="true" style="--swatch:${/^#[a-f0-9]{6}$/i.test(item.tone) ? item.tone : "#b08075"}"></span>${escapeHtml(item.element)}</dt><dd>${escapeHtml(item.meaning)}</dd></div>`).join("")}</dl></section>` : ""}
      ${artwork.inspiration || artwork.concept || artwork.process || artwork.reflection || artwork.exhibitionAndAwardInfo ? `<section><h2>Notes on the work</h2>${textBlocks([["Inspiration", artwork.inspiration], ["Artistic concept", artwork.concept], ["Artistic process", artwork.process], ["Personal reflection", artwork.reflection], ["Exhibitions & awards", artwork.exhibitionAndAwardInfo]])}</section>` : ""}
      ${artwork.processImages?.length ? `<section><h2>Process images</h2>${imageGrid(artwork.processImages)}</section>` : ""}
    </div>
    ${related.length ? `<section><h2>Related artworks</h2><div class="gallery-grid">${related.map(artworkCard).join("")}</div></section>` : ""}
  </article>`;
  prepareArtworkImages(artwork);
}

const archiveSettings = {
  process: { collection: "artisticProcesses", fields: [
    ["Initial sketches", "initialSketches"], ["Composition studies", "compositionStudies"],
    ["Color studies", "colorStudies"], ["Work in progress", "workInProgress"],
    ["Final artwork", "finalArtwork"], ["Artistic reflection", "reflection"]
  ] },
  research: { collection: "researchProjects", fields: [
    ["Research Question", "questions"], ["Hypothesis", "hypothesis"], ["Dataset", "dataset"], ["Methodology", "methods"],
    ["Key Findings", "findings"], ["Research Limitations", "limitations"],
    ["Artistic interpretation", "interpretation"], ["Manuscript Status", "publications"]
  ] },
  journal: { collection: "hospitalJournal", fields: [
    ["Experience", "experience"], ["Observation", "observation"], ["Questions", "questions"],
    ["Further exploration", "furtherExploration"], ["Personal reflection", "reflection"], ["Connection to art", "connectionToArt"]
  ] },
  exhibitions: { collection: "exhibitionsAndAwards", fields: [["Connection to The Visualizer", "connection"]] }
};

function recordCard(record, settings) {
  const date = dateLabel(record.date);
  const linkedArt = record.artworkId && content.artworks.find(a => a.id === record.artworkId);
  const status = escapeHtml(record.status || "");
  const relatedRecord = record.relatedId && content.exhibitionsAndAwards.find(r => r.id === record.relatedId);
  const photos = [...(record.image ? [{ src: record.image, alt: record.alt || record.title }] : []), ...(record.images || []), ...(record.illustrations || []), record.artworkImage, record.certificateImage, ...(record.exhibitionPhotos || [])].filter(Boolean);
  return `<article class="record">
    <div class="record-header"><div>
      ${date ? `<time datetime="${escapeHtml(record.date)}" class="eyebrow">${date}</time>` : record.period ? `<p class="eyebrow">${escapeHtml(record.period)}</p>` : ""}
      <h2>${escapeHtml(record.title)}</h2>
    </div>${status ? `<span class="status">${status}</span>` : ""}</div>
    ${record.category ? `<p class="eyebrow">${escapeHtml(record.category)}</p>` : ""}
    ${record.organization || record.level ? `<p class="eyebrow">${[record.organization, record.level].filter(Boolean).map(escapeHtml).join(" · ")}</p>` : ""}
    ${record.description ? `<p>${escapeHtml(record.description)}</p>` : ""}
    ${linkedArt ? `<a href="${artworkUrl(linkedArt)}">View ${escapeHtml(linkedArt.title)}</a>` : ""}
    ${relatedRecord ? `<p>${recognitionLink(relatedRecord)}</p>` : ""}
    ${imageGrid(photos, record.layout)}
    ${record.essay?.length ? `<div class="essay">${record.essay.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>` : ""}
    ${textBlocks(settings.fields.map(([label, field]) => [label, record[field]]))}
    ${settings.collection === "researchProjects" ? researchCharts(record) : ""}
    ${record.references?.length ? `<h3>References</h3><ul>${record.references.map(([label,url]) => `<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`).join("")}</ul>` : ""}
    ${record.link ? `<a class="text-link" href="${escapeHtml(record.link)}">${escapeHtml(record.linkLabel || "View reference")} ${arrow}</a>` : ""}
  </article>`;
}

function renderArchive(page, entry) {
  const info = content.sections[page];
  const settings = archiveSettings[page];
  const records = [...content[settings.collection]].sort((first, second) =>
    String(second.date || "").localeCompare(String(first.date || ""))
  );
  const filtered = entry ? records.filter(record => encodeURIComponent(record.id) === entry) : records;
  const visibleRecords = page === "exhibitions" && filtered.length ? filtered : records;
  main.innerHTML = `<section class="wrap page">
    ${sectionIntro(info.title, info.description)}
    ${activityPhotos(info.banner, info.photoLabel, "banner")}
    ${page === "exhibitions" && entry ? '<a class="text-link back-link" href="#exhibitions">← All Exhibitions &amp; Awards</a>' : ""}
    <div class="archive-layout ${info.topics ? "has-topics" : ""}">
      ${info.topics ? `<aside class="archive-topics"><h2>Topics</h2><ul>${info.topics.map(topic => `<li>${escapeHtml(topic)}</li>`).join("")}</ul></aside>` : ""}
      <div class="archive-records">${visibleRecords.length ? visibleRecords.map(record => recordCard(record, settings)).join("") : `<p class="empty">${escapeHtml(info.empty)}</p>`}</div>
    </div>
    ${page === "research" ? `<section class="editorial"><h2>Science Fair Presentation</h2>${content.exhibitionsAndAwards.filter(r => r.category === "Research Presentations").map(r => recordCard(r,{fields:[]})).join("")}</section><section class="editorial"><h2>Summer Programs</h2>${content.summerPrograms.map(r => recordCard(r,{fields:[["Student Reflection","reflection"]]})).join("")}</section>` : ""}
  </section>`;
}

function setMenu(open) {
  if (!open) toggleJournal(false);
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.querySelector(".site-header").addEventListener("keydown", event => {
  if (event.key === "Escape" && !journalLinks.hidden) {
    toggleJournal(false);
    journalToggle.focus();
    return;
  }
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector(".site-header").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});

navigation.innerHTML = `<ul>${Object.entries(content.sections).map(([id, section]) =>
  id === "journal" ? `<li class="journal-menu"><a href="#journal">Hospital Journal</a>
    <button type="button" aria-label="Hospital Journal submenu" aria-expanded="false" aria-controls="journal-links">⌄</button>
    <ul id="journal-links" hidden>
      <li><a href="#journal/volunteer">Volunteer Experiences</a></li>
      <li><a href="#journal/reflections">Journal &amp; Reflections</a></li>
      <li><a href="#book">Beyond the White Hallways</a></li>
    </ul></li>` : `<li><a href="#${id}">${escapeHtml(section.title)}</a></li>`
).join("")}</ul>`;
const journalToggle = navigation.querySelector(".journal-menu button");
const journalLinks = navigation.querySelector("#journal-links");
function toggleJournal(open) {
  journalLinks.hidden = !open;
  journalToggle.setAttribute("aria-expanded", String(open));
}
journalToggle.addEventListener("click", () => toggleJournal(journalLinks.hidden));
document.addEventListener("click", event => {
  if (!event.target.closest(".journal-menu")) toggleJournal(false);
});
document.querySelector("[data-instagram]").href = profile.instagram;

function renderRoute(moveFocus = false) {
  for (const url of previewUrls) URL.revokeObjectURL(url);
  previewUrls.clear();
  const hash = window.location.hash.slice(1);
  const [page, rawId] = (hash || "home").split("/");
  let title;
  let active = page;
  if (viewer.open) viewer.close();
  setMenu(false);

  if (page === "home" || page === "my-story") {
    renderHome();
    active = "home";
  } else if (page === "portfolio") {
    renderGallery();
    title = content.sections.portfolio.title;
  } else if (page === "artwork") {
    const artwork = content.artworks.find(item => encodeURIComponent(item.id) === rawId);
    active = "portfolio";
    if (artwork) {
      renderArtwork(artwork);
      title = artwork.title;
    } else {
      title = "Artwork unavailable";
      main.innerHTML = `<section class="wrap page">${sectionIntro(title)}<a class="text-link" href="#portfolio">Back to portfolio</a></section>`;
    }
  } else if (page === "story") {
    active = "home";
    title = "Why I Started The Visualizer";
    main.innerHTML = `<article class="wrap page">${sectionIntro(title, content.homepage.mission, profile.name)}
      <div class="narrative">${profile.story.map(p => `<p>${escapeHtml(p)}</p>`).join("")}</div>
      ${imageGrid(profile.storyPhotos, "carousel")}<a class="text-link" href="#my-story">Back to My Story</a></article>`;
  } else if (page === "book") {
    active = "journal";
    renderBook();
    title = content.book.title;
  } else if (page === "journal") {
    renderJournal(rawId);
    title = content.sections.journal.title;
  } else if (page === "community") {
    renderHealing();
    title = content.healing.title;
  } else if (Object.hasOwn(archiveSettings, page)) {
    renderArchive(page, rawId);
    title = content.sections[page].title;
  } else {
    title = "Page unavailable";
    main.innerHTML = `<section class="wrap page">${sectionIntro(title)}<a class="text-link" href="#home">Back to home</a></section>`;
  }

  navigation.querySelectorAll("a").forEach(link => {
    if (link.hash === "#" + active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = title ? `${title} — ${profile.title}` : `${profile.title} — ${profile.name}`;
  const target = page === "my-story" ? "my-story" : page === "journal" && ["volunteer", "reflections"].includes(rawId) ? rawId : "";
  if (target) {
    const story = document.getElementById(target);
    story.scrollIntoView();
    if (moveFocus) {
      story.setAttribute("tabindex", "-1");
      story.focus({ preventScroll: true });
    }
  } else {
    window.scrollTo(0, 0);
    if (moveFocus) main.focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => renderRoute(true));
renderRoute();
