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

function renderHome() {
  const featured = content.artworks.find(artwork => artwork.id === profile.featuredArtworkId);
  const [firstLine, ...subtitle] = profile.subtitle.split(" ");
  main.innerHTML = `<div class="wrap hero">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Art, emotion &amp; neuroscience</p>
      <h1>${escapeHtml(firstLine)}<br><em>${escapeHtml(subtitle.join(" "))}.</em></h1>
      <p class="intro">${escapeHtml(profile.introduction)}</p>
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
  <section class="story" id="my-story" aria-labelledby="story-title">
    <div class="wrap story-inner">
      <div><p class="eyebrow"><span></span> The artist</p><h2 id="story-title">Meet <em>${escapeHtml(profile.name)}.</em></h2></div>
      <div><p class="story-copy">${escapeHtml(profile.story)}</p><ul class="tags">${profile.values.map(value => `<li>${escapeHtml(value)}</li>`).join("")}</ul></div>
    </div>
    <div class="wrap journey"><h3>My learning journey</h3><div class="journey-grid">${profile.journey.map(item => `<a href="${escapeHtml(item.href)}"><h4>${escapeHtml(item.title)} ${arrow}</h4><p>${escapeHtml(item.text)}</p></a>`).join("")}</div></div>
  </section>`;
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

function imageGrid(images) {
  if (!images?.length) return "";
  return `<div class="image-grid">${images.map(image => `<figure><img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" loading="lazy">${image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`;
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
      ${artworkImage(artwork, { zoom: true })}
      <aside class="artwork-meta" aria-label="Artwork metadata">
        <h2>Artwork details</h2><dl>${metadata.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
        ${artwork.themes?.length ? `<h3>Themes</h3><ul class="tags">${artwork.themes.map(theme => `<li>${escapeHtml(theme)}</li>`).join("")}</ul>` : ""}
        <a class="text-link" href="${escapeHtml(artwork.instagramPostUrl || profile.instagram)}">${artwork.instagramPostUrl ? "View Instagram post" : "Emma on Instagram"} ${arrow}</a>
      </aside>
    </div>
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
    ["Research questions", "questions"], ["Methods", "methods"],
    ["Scientific evidence and findings", "findings"], ["Data visualization", "dataVisualization"],
    ["Artistic interpretation", "interpretation"], ["Posters and publications", "publications"]
  ] },
  journal: { collection: "hospitalJournal", fields: [
    ["Experience", "experience"], ["Observation", "observation"], ["Questions", "questions"],
    ["Further exploration", "furtherExploration"], ["Personal reflection", "reflection"], ["Connection to art", "connectionToArt"]
  ] },
  community: { collection: "communityProjects", fields: [["Reflection", "reflection"]] },
  exhibitions: { collection: "exhibitionsAndAwards", fields: [["Award information", "award"]] }
};

function recordCard(record, settings) {
  const date = dateLabel(record.date);
  const status = ["Completed", "Ongoing", "Planned"].includes(record.status) ? record.status : "";
  const photos = [...(record.image ? [{ src: record.image, alt: record.alt || record.title }] : []), ...(record.images || [])];
  return `<article class="record">
    <div class="record-header"><div>
      ${date ? `<time datetime="${escapeHtml(record.date)}" class="eyebrow">${date}</time>` : record.period ? `<p class="eyebrow">${escapeHtml(record.period)}</p>` : ""}
      <h2>${escapeHtml(record.title)}</h2>
    </div>${status ? `<span class="status">${status}</span>` : ""}</div>
    ${record.category ? `<p class="eyebrow">${escapeHtml(record.category)}</p>` : ""}
    ${record.description ? `<p>${escapeHtml(record.description)}</p>` : ""}
    ${imageGrid(photos)}
    ${record.essay?.length ? `<div class="essay">${record.essay.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>` : ""}
    ${textBlocks(settings.fields.map(([label, field]) => [label, record[field]]))}
    ${record.link ? `<a class="text-link" href="${escapeHtml(record.link)}">${escapeHtml(record.linkLabel || "View reference")} ${arrow}</a>` : ""}
  </article>`;
}

function renderArchive(page) {
  const info = content.sections[page];
  const settings = archiveSettings[page];
  const records = [...content[settings.collection]].sort((first, second) =>
    String(second.date || "").localeCompare(String(first.date || ""))
  );
  main.innerHTML = `<section class="wrap page">
    ${sectionIntro(info.title, info.description)}
    <div class="archive-layout ${info.topics ? "has-topics" : ""}">
      ${info.topics ? `<aside class="archive-topics"><h2>Topics</h2><ul>${info.topics.map(topic => `<li>${escapeHtml(topic)}</li>`).join("")}</ul></aside>` : ""}
      <div class="archive-records">${records.length ? records.map(record => recordCard(record, settings)).join("") : `<p class="empty">${escapeHtml(info.empty)}</p>`}</div>
    </div>
  </section>`;
}

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.querySelector(".site-header").addEventListener("keydown", event => {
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
  `<li><a href="#${id}">${escapeHtml(section.title)}</a></li>`
).join("")}</ul>`;
document.querySelector("[data-instagram]").href = profile.instagram;

function renderRoute(moveFocus = false) {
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
  } else if (Object.hasOwn(archiveSettings, page)) {
    renderArchive(page);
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
  if (page === "my-story") {
    const story = document.querySelector("#my-story");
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
