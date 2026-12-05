// Every kind of content the admin panel can edit. Both the admin form and the
// API validation are driven by this list.
//
// Field kinds: text, textarea, url, image, icon, icons (list of icon names),
// lines (list of strings, one per line in the form).

const projectFields = [
  { name: "title", label: "Title", kind: "text", required: true },
  { name: "category", label: "Category", kind: "text", required: true, suggest: true },
  { name: "date", label: "Date", kind: "text", required: true, placeholder: "Feb 2025 - Apr 2025" },
  { name: "image", label: "Image", kind: "image", required: true },
  { name: "link", label: "Link (leave empty to hide the button)", kind: "url" },
  { name: "description", label: "Description (one paragraph per line)", kind: "lines", required: true },
  { name: "skills", label: "Skills (one per line)", kind: "lines" },
];

const articleFields = [
  { name: "title", label: "Title", kind: "text", required: true },
  { name: "category", label: "Category", kind: "text", required: true, suggest: true },
  { name: "date", label: "Date", kind: "text", required: true, placeholder: "May 18, 2024" },
  { name: "image", label: "Image", kind: "image", required: true },
  { name: "link", label: "Link to the article", kind: "url", required: true },
  { name: "description", label: "Description", kind: "textarea" },
];

const serviceFields = [
  { name: "title", label: "Title", kind: "text", required: true },
  { name: "icon", label: "Icon", kind: "icon", required: true },
  { name: "description", label: "Description", kind: "textarea", required: true },
];

const skillFields = [
  { name: "title", label: "Skill group", kind: "text", required: true },
  { name: "icons", label: "Icons", kind: "icons", required: true },
];

const aboutFields = (stageLabel, placeholder) => [
  { name: "title", label: "Title", kind: "text", required: true },
  { name: "stage", label: stageLabel, kind: "text", placeholder },
];

// The About section items share one table, separated by `section`.
// `page` is the page that lists them; the home page shows every type too.
const about = (label, fields) => ({ label, table: "about_items", page: "/", fields });

export const contentTypes = {
  projects: { label: "Projects", table: "projects", page: "/projects", fields: projectFields },
  articles: { label: "Articles", table: "articles", page: "/articles", fields: articleFields },
  services: { label: "Services", table: "services", page: "/", fields: serviceFields },
  skills: about("Skills", skillFields),
  awards: about("Awards", aboutFields("Year", "2025")),
  experience: about("Experience", aboutFields("Period", "2025 - Present")),
  certifications: about("Certifications", aboutFields("Year", "2025")),
  "personal-info": about("Personal info", aboutFields("Label", "Education")),
};

export const aboutSections = Object.keys(contentTypes).filter(
  (type) => contentTypes[type].table === "about_items"
);

export const isList = (field) => field.kind === "lines" || field.kind === "icons";

const isLocalPath = (value) => /^\/(?!\/)/.test(value);

// next/image throws on hosts missing from next.config.js, so only accept images
// from this site or from Vercel Blob.
const isImage = (value) =>
  isLocalPath(value) ||
  /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(value);

const isUrl = (value) => isLocalPath(value) || /^https?:\/\/\S+$/i.test(value);

// Returns { values } ready for the database, or { error } to show in the form.
export function parseItem(type, input) {
  const values = {};
  for (const field of contentTypes[type].fields) {
    const raw = input?.[field.name];
    const value = isList(field)
      ? (Array.isArray(raw) ? raw : []).map((v) => String(v).trim()).filter(Boolean)
      : String(raw ?? "").trim();

    if (field.required && value.length === 0) {
      return { error: `${field.label} is required.` };
    }
    if (field.kind === "url" && value && !isUrl(value)) {
      return { error: "Links must start with https:// or http://." };
    }
    if (field.kind === "image" && value && !isImage(value)) {
      return { error: "Upload the image using the image field." };
    }
    values[field.name] = value;
  }
  return { values };
}
