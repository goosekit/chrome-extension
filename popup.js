const TOOLS = [
  // Image
  { name: "Image Compressor", slug: "image-compressor", icon: "🗜️", cat: "image" },
  { name: "Image Resizer", slug: "image-resizer", icon: "📐", cat: "image" },
  { name: "Image Cropper", slug: "image-cropper", icon: "✂️", cat: "image" },
  { name: "Image to PDF", slug: "image-to-pdf", icon: "📄", cat: "image" },
  { name: "Background Remover", slug: "background-remover", icon: "🪄", cat: "image" },
  { name: "SVG to PNG", slug: "svg-to-png", icon: "🖼️", cat: "image" },
  { name: "Placeholder Image", slug: "placeholder-image", icon: "🎨", cat: "image" },
  { name: "Favicon Generator", slug: "favicon-generator", icon: "⭐", cat: "image" },
  { name: "ScreenSnap", slug: "screensnap", icon: "📸", cat: "image" },

  // Text
  { name: "Word Counter", slug: "word-counter", icon: "🔢", cat: "text" },
  { name: "Online Notepad", slug: "notepad", icon: "📝", cat: "text" },
  { name: "Lorem Ipsum", slug: "lorem-ipsum", icon: "📜", cat: "text" },
  { name: "Markdown Preview", slug: "markdown-preview", icon: "📋", cat: "text" },
  { name: "Text Case Converter", slug: "text-case-converter", icon: "🔤", cat: "text" },

  // Dev
  { name: "JSON Formatter", slug: "json-formatter", icon: "{ }", cat: "dev" },
  { name: "Base64", slug: "base64", icon: "🔐", cat: "dev" },
  { name: "Regex Tester", slug: "regex-tester", icon: "🔎", cat: "dev" },
  { name: "Diff Checker", slug: "diff-checker", icon: "📊", cat: "dev" },
  { name: "Hash Generator", slug: "hash-generator", icon: "#️⃣", cat: "dev" },
  { name: "JWT Decoder", slug: "jwt-decoder", icon: "🔓", cat: "dev" },
  { name: "URL Encode", slug: "url-encode-decode", icon: "🔗", cat: "dev" },
  { name: "JSON ↔ YAML", slug: "json-yaml", icon: "🔄", cat: "dev" },
  { name: "JSON ↔ CSV", slug: "json-csv", icon: "📑", cat: "dev" },
  { name: "JSON to TypeScript", slug: "json-to-typescript", icon: "🟦", cat: "dev" },
  { name: "SQL Formatter", slug: "sql-formatter", icon: "🗃️", cat: "dev" },
  { name: "cURL to Code", slug: "curl-to-code", icon: "💻", cat: "dev" },
  { name: "CSS Minifier", slug: "css-minifier", icon: "🗜️", cat: "dev" },
  { name: "CSS Gradient", slug: "css-gradient", icon: "🌈", cat: "dev" },
  { name: "Box Shadow", slug: "box-shadow", icon: "🔲", cat: "dev" },
  { name: "Meta Tag Generator", slug: "meta-tag-generator", icon: "🏷️", cat: "dev" },
  { name: "HTML Entity", slug: "html-entity", icon: "&amp;", cat: "dev" },
  { name: "Chmod", slug: "chmod-calculator", icon: "🔒", cat: "dev" },
  { name: "HTTP Status", slug: "http-status", icon: "🌐", cat: "dev" },
  { name: "Cron Parser", slug: "cron-parser", icon: "⏰", cat: "dev" },

  // Productivity
  { name: "QR Code", slug: "qr-code", icon: "📱", cat: "productivity" },
  { name: "Pomodoro Timer", slug: "pomodoro", icon: "🍅", cat: "productivity" },
  { name: "Stopwatch", slug: "stopwatch", icon: "⏱️", cat: "productivity" },
  { name: "Text to Speech", slug: "text-to-speech", icon: "🔊", cat: "productivity" },
  { name: "PDF Merge", slug: "pdf-merge", icon: "📎", cat: "productivity" },
  { name: "OG Preview", slug: "og-preview", icon: "👁️", cat: "productivity" },
  { name: "IP Lookup", slug: "ip-lookup", icon: "🌍", cat: "productivity" },

  // Design
  { name: "Color Picker", slug: "color-picker", icon: "🎨", cat: "design" },
  { name: "Color Palette", slug: "color-palette", icon: "🌈", cat: "design" },
  { name: "Chart Maker", slug: "chart-maker", icon: "📈", cat: "design" },

  // Math
  { name: "Percentage Calc", slug: "percentage-calculator", icon: "%", cat: "math" },
  { name: "Unit Converter", slug: "unit-converter", icon: "⚖️", cat: "math" },
  { name: "Timestamp", slug: "timestamp", icon: "🕐", cat: "math" },
  { name: "UUID Generator", slug: "uuid-generator", icon: "🆔", cat: "math" },
  { name: "Password Generator", slug: "password-generator", icon: "🔑", cat: "math" },
];

const BASE_URL = "https://goosekit.dev/";
const grid = document.getElementById("grid");
const search = document.getElementById("search");
const tabs = document.getElementById("tabs");
const empty = document.getElementById("empty");
const footerLink = document.getElementById("footer-link");

let activeCat = "all";

function openUrl(url) {
  if (typeof chrome !== "undefined" && chrome.tabs) {
    chrome.tabs.create({ url });
  } else {
    window.open(url, "_blank");
  }
}

function render() {
  const q = search.value.toLowerCase().trim();
  grid.innerHTML = "";
  let count = 0;

  TOOLS.forEach((t) => {
    const matchCat = activeCat === "all" || t.cat === activeCat;
    const matchSearch = !q || t.name.toLowerCase().includes(q) || t.slug.includes(q) || t.cat.includes(q);
    if (!matchCat || !matchSearch) return;

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<span class="card-icon">${t.icon}</span><span class="card-name">${t.name}</span>`;
    card.addEventListener("click", () => openUrl(BASE_URL + t.slug + "/"));
    grid.appendChild(card);
    count++;
  });

  empty.classList.toggle("show", count === 0);
}

// Tabs
tabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (!tab) return;
  tabs.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  activeCat = tab.dataset.cat;
  render();
});

// Search
search.addEventListener("input", render);

// Footer
footerLink.addEventListener("click", (e) => {
  e.preventDefault();
  openUrl(BASE_URL);
});

// Init
render();
