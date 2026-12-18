// Add your media here. Use a project-relative file path, such as "media/loop.mp4",
// or a YouTube URL for animation videos. Set featured: true to show it below.
const animations = [
  {
    title: "2D Animation Sample",
    description: "Example 1 animation video.",
    category: "2D Animation",
    source: "images/video/2D-Upgrade.mp4",
    poster: "images/video/thumbnails/2D-Upgrade.jpg",
    featured: true,
  },
  {
    title: "2D Animation Sample",
    description: "Example 2 animation video.",
    category: "2D Animation",
    source: "images/video/deleted.mp4",
    poster: "images/video/thumbnails/deleted.jpg",
    featured: true,
  },
  {
    title: "2D Animation Sample",
    description: "Example 3 animation video.",
    category: "2D Animation",
    source: "images/video/smashbro.mp4",
    poster: "images/video/thumbnails/smashbro.jpg",
    featured: true,
  },
  {
    title: "2D Animation Sample",
    description: "Example 4 animation video.",
    category: "2D Animation",
    source: "images/video/string(PVP).mp4",
    poster: "images/video/thumbnails/string(PVP).jpg",
    featured: true,
  },
  {
    title: "2D Animation Sample",
    description: "Example 5 animation video.",
    category: "2D Animation",
    source: "images/video/thousand years.mp4",
    poster: "images/video/thumbnails/thousand years.jpg",
    featured: true,
  },
  {
    title: "3D Animation Sample",
    description: "Example 1 animation video.",
    category: "3D Animation",
    source: "images/video/3d.mp4",
    poster: "images/video/thumbnails/3d.jpg",
    featured: true,
  },
  {
    title: "3D Animation Sample",
    description: "Example 2 animation video.",
    category: "3D Animation",
    source: "images/video/CAMPFIRE.mkv",
    poster: "images/video/thumbnails/CAMPFIRE.jpg",
    featured: true,
  },
  {
    title: "Stop Motion Sample",
    description: "Example 1 video.",
    category: "Stop Motion",
    source: "images/video/My stop motion.mp4",
    poster: "images/video/thumbnails/My Stop Motion.jpg",
    featured: true,
  },
  {
    title: "Stop Motion Sample",
    description: "Example 2 video.",
    category: "Stop Motion",
    source: "images/video/Stop motion.mp4",
    poster: "images/video/thumbnails/Stop motion.jpg",
    featured: true,
  },
  // { title: "Your animation", description: "A short project description.", category: "2D Animation", source: "media/your-animation.mp4", poster: "media/your-poster.jpg", featured: true },
];

const artworks = [
  {
    title: "Untitled 118",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled118_20241017133124.png",
    featured: true,
  },
  {
    title: "Untitled 160",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled160_20260202092746.png",
  },
  {
    title: "Untitled 168",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled168_20260217160308.png",
  },
  {
    title: "Untitled 171 - Study 1",
    description: "Digital artwork.",
    category: "Sketches",
    image: "images/Untitled171_20260314164027.png",
  },
  {
    title: "Untitled 171 - Study 2",
    description: "Digital artwork.",
    category: "Sketches",
    image: "images/Untitled171_20260314164143.png",
  },
  {
    title: "Untitled 182",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled182_20260529132413.png",
  },
  {
    title: "Untitled 185",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled185_20260603193617.png",
  },
  {
    title: "Untitled 186",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled186_20260617113948.png",
  },
  {
    title: "Untitled 187",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled187_20260617155058.png",
  },
  {
    title: "Untitled 207",
    description: "Digital artwork.",
    category: "Digital Drawing",
    image: "images/Untitled207_20260922154930.png",
  },
];

const contact = {
  email: "jennablevillacone@gmail.com",
  socials: [
     { label: "Facebook", url: "https://www.facebook.com/busy.akoParrr" },
     { label: "YouTube", url: "https://l.facebook.com/l.php?u=https%3A%2F%2Fyoutube.com%2F%40bebanimator%3Fsi%3Dz-3UqgoWvXCfKW-0%26fbclid%3DIwZXh0bgNhZW0CMTAAcGRvZgFicmlkETE1Z25SY0dMMjJLTUlKWXo1c3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHzkkKzRrL9qO6tS_DzdjrN8EvT0Vo8tnCMrOG9aAsZvtkQe6knw1Lbz87Byo_aem_v2br7OW78IyQ8SFIsgHTow&h=AUCk-8l8WMAnypzoyeTblJfKR7MkL9U04ovXf-jTpvMBGbsCJ1tZRZCZj_g5KF2V5rCcwtFTGb7EKVOtJqNaj7QooCIqGzZvAGyN5Lw2VXN0-BuANc-yTm3emMvmJ0QwhnZ5ckzyB_3PWB4" },
     { label: "TikTok", url: "https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.tiktok.com%2F%40jjenn4blehh%3F_r%3D1%26_t%3DZS-9CKAayVqbFk%26fbclid%3DIwZXh0bgNhZW0CMTAAcGRvZgFicmlkETE1Z25SY0dMMjJLTUlKWXo1c3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHy5oNCCJIGvV-Dl44hVPF3G8NfZdfi5l2ivnPf2pCdl-l0BkogQhRevPkGk4_aem_In5x1Aj7Ec5GqBEs0yvkRg&h=AUDVQyb_04IQ7oy3HFPTjqv6KmDe0uQW26XXlgS7MvzXhtEW4KkvdsAX4KWGMT93lnuMlLuG5z6vQFoKe9XVtgSjOJ682f3ro7h781J1MnibxZGox5p_Vzzpf58XZGPGNErWpaf-4WY9kyk" },
  ],
};

const animationCategories = [
  "2D Animation",
  "3D Animation",
  "Stop Motion",  
];
const artworkCategories = [
  
];

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const videoDialog = document.querySelector("#video-dialog");
const videoStage = document.querySelector("#video-stage");
const imageDialog = document.querySelector("#image-dialog");
const imagePreview = document.querySelector("#lightbox-image");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navLinks.classList.remove("open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

function createEmptyState(message, hint) {
  const empty = document.createElement("div");
  empty.className = "empty-state";
  const title = document.createElement("strong");
  title.textContent = message;
  const detail = document.createElement("p");
  detail.textContent = hint;
  empty.append(title, detail);
  return empty;
}

function createFilters(container, categories, entries, onFilter) {
  container.replaceChildren();
  const filters = ["All", ...categories];
  filters.forEach((category, index) => {
    const button = document.createElement("button");
    button.className = `filter-button${index === 0 ? " active" : ""}`;
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      container.querySelectorAll(".filter-button").forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle("active", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });
      onFilter(category);
    });
    container.append(button);
  });
}

function renderMediaCard(entry, type) {
  const card = document.createElement("article");
  card.className = "media-card reveal is-visible";
  const button = document.createElement("button");
  button.className = "media-preview";
  button.type = "button";
  button.setAttribute("aria-label", `${type === "video" ? "Play" : "View"} ${entry.title}`);
  if (type === "video" && entry.poster) {
    button.style.backgroundImage = `linear-gradient(180deg, transparent 38%, rgba(12, 12, 20, .8)), url("${entry.poster}")`;
  } else if (type === "image" && entry.image) {
    button.style.backgroundImage = `url("${entry.image}")`;
  } else {
    button.classList.add("media-preview-empty");
  }
  const indicator = document.createElement("span");
  indicator.className = "preview-indicator";
  indicator.textContent = type === "video" ? "▶" : "↗";
  button.append(indicator);
  const caption = document.createElement("span");
  caption.className = "preview-title";
  caption.textContent = entry.title;
  button.append(caption);
  button.addEventListener("click", () => {
    if (type === "video" && entry.source) openVideo(entry);
    else if (type === "image" && entry.image) openImage(entry);
  });

  const info = document.createElement("div");
  info.className = "media-info";
  const heading = document.createElement("h3");
  heading.textContent = entry.title;
  const category = document.createElement("span");
  category.className = "media-category";
  category.textContent = entry.category || (type === "video" ? "Animation" : "Artwork");
  const description = document.createElement("p");
  description.textContent = entry.description || "";
  info.append(heading, category, description);
  card.append(button, info);
  return card;
}

function renderGallery(container, entries, category, type) {
  const matches = category === "All" ? entries : entries.filter((entry) => entry.category === category);
  container.replaceChildren();
  if (matches.length) {
    matches.forEach((entry) => container.append(renderMediaCard(entry, type)));
    return;
  }
  const isEmpty = entries.length === 0;
  const subject = type === "video" ? "animations" : "artwork";
  const hint = isEmpty
    ? `Add your own ${subject} in the ${type === "video" ? "animations" : "artworks"} list at the top of script.js.`
    : "Choose another category to see more work.";
  container.append(createEmptyState(isEmpty ? `Your ${subject} will live here.` : `No ${subject} in this category yet.`, hint));
}

function renderFeaturedProjects() {
  const container = document.querySelector("#featured-projects");
  const featured = [
    ...animations.filter((entry) => entry.featured).map((entry) => ({ ...entry, mediaType: "video" })),
    ...artworks.filter((entry) => entry.featured).map((entry) => ({ ...entry, mediaType: "image" })),
  ];
  container.replaceChildren();
  if (!featured.length) {
    container.append(createEmptyState("Your standout projects go here.", "Set featured: true on any animation or artwork in script.js to feature it here."));
    return;
  }
  featured.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "featured-card";
    const preview = document.createElement("div");
    preview.className = "featured-preview";
    const image = entry.mediaType === "video" ? entry.poster : entry.image;
    if (image) preview.style.backgroundImage = `url("${image}")`;
    else preview.classList.add("media-preview-empty");
    const typeLabel = document.createElement("span");
    typeLabel.className = "featured-type";
    typeLabel.textContent = entry.category || (entry.mediaType === "video" ? "Animation" : "Artwork");
    preview.append(typeLabel);
    const info = document.createElement("div");
    info.className = "featured-info";
    const title = document.createElement("h3");
    title.textContent = entry.title;
    const description = document.createElement("p");
    description.textContent = entry.description || "";
    const actions = document.createElement("div");
    actions.className = "featured-actions";
    const previewButton = document.createElement("button");
    previewButton.className = "text-button";
    previewButton.type = "button";
    previewButton.textContent = "Preview ↗";
    previewButton.addEventListener("click", () => {
      if (entry.mediaType === "video" && entry.source) openVideo(entry);
      if (entry.mediaType === "image" && entry.image) openImage(entry);
    });
    actions.append(previewButton);
    const projectLink = document.createElement("a");
    projectLink.className = "text-button";
    projectLink.href = entry.projectUrl || (entry.mediaType === "video" ? "#animations" : "#artwork");
    projectLink.textContent = "View project ↗";
    if (entry.projectUrl) {
      projectLink.target = "_blank";
      projectLink.rel = "noreferrer";
    }
    actions.append(projectLink);
    info.append(typeLabel.cloneNode(true), title, description, actions);
    card.append(preview, info);
    container.append(card);
  });
}

function youtubeEmbedUrl(source) {
  try {
    const url = new URL(source);
    let videoId = "";
    if (url.hostname === "youtu.be" || url.hostname === "www.youtu.be") {
      videoId = url.pathname.slice(1);
    } else if (url.hostname.endsWith("youtube.com")) {
      videoId = url.searchParams.get("v") || url.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1] || "";
    }
    return videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0` : null;
  } catch {
    return null;
  }
}

function openVideo(entry) {
  document.querySelector("#video-dialog-title").textContent = entry.title;
  videoStage.replaceChildren();
  const embedUrl = youtubeEmbedUrl(entry.source);
  if (embedUrl) {
    const frame = document.createElement("iframe");
    frame.src = embedUrl;
    frame.title = entry.title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    videoStage.append(frame);
  } else {
    const video = document.createElement("video");
    video.src = entry.source;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    videoStage.append(video);
  }
  videoDialog.showModal();
}

function openImage(entry) {
  document.querySelector("#image-dialog-title").textContent = entry.title;
  imagePreview.src = entry.image;
  imagePreview.alt = entry.title;
  document.querySelector("#lightbox-description").textContent = entry.description || entry.category || "";
  imageDialog.showModal();
}

document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
videoDialog.addEventListener("close", () => videoStage.replaceChildren());
imageDialog.addEventListener("close", () => {
  imagePreview.removeAttribute("src");
});
[videoDialog, imageDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const animationFilters = document.querySelector("#animation-filters");
const artworkFilters = document.querySelector("#artwork-filters");
createFilters(animationFilters, animationCategories, animations, (category) =>
  renderGallery(document.querySelector("#animation-gallery"), animations, category, "video"),
);
createFilters(artworkFilters, artworkCategories, artworks, (category) =>
  renderGallery(document.querySelector("#artwork-gallery"), artworks, category, "image"),
);
renderGallery(document.querySelector("#animation-gallery"), animations, "All", "video");
renderGallery(document.querySelector("#artwork-gallery"), artworks, "All", "image");
renderFeaturedProjects();

document.querySelector("#contact-email-link").href = `mailto:${contact.email}`;
document.querySelector("#contact-email-link").firstChild.textContent = `${contact.email} `;
const socials = document.querySelector("#contact-socials");
contact.socials.forEach(({ label, url }) => {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = `${label} ↗`;
  socials.append(link);
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(data.get("subject").trim());
  const body = encodeURIComponent(
    `Hi Rojen,\n\n${data.get("message").trim()}\n\nBest,\n${data.get("name").trim()}\n${data.get("email").trim()}`,
  );
  formStatus.textContent = "Opening your email app with the message details…";
  window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
});

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-link")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const matchingLink = navItems.find((link) => link.hash === `#${entry.target.id}`);
      if (matchingLink) navItems.forEach((link) => link.classList.toggle("active", link === matchingLink));
    });
  },
  { rootMargin: "-30% 0px -60% 0px" },
);
sections.forEach((section) => sectionObserver.observe(section));

const backToTop = document.querySelector(".back-to-top");
function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector(".scroll-progress").style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  backToTop.classList.toggle("visible", window.scrollY > 560);
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
