# STUDY VAULT — Gen Z Edition

A static, mobile-first PDF library for CST first-semester students. No backend, Firebase, login, or admin panel.

## Run it
Open `index.html` in a browser, or upload the whole folder to a static host. Keep the folder structure unchanged.

## Add a PDF
1. Copy the PDF into `pdfs/`.
2. Open `js/materials.js`.
3. Add an object inside the `materials` array:

```js
{
  id: "physics-ch1-notes",
  title: "Chapter 1 — Physical World",
  subject: "Physics-I",
  chapter: "Chapter 1",
  type: "notes",
  description: "Short class notes and examples.",
  url: "pdfs/physics-chapter-1.pdf",
  added: "2026-11-27"
},
```

Supported subject names (type them exactly):
- Mathematics-I
- Physics-I
- Basic Electricity
- Engineering Drawing
- Bangla-I
- English-I
- Computer Office Application

Supported `type` values:
- `notes` — Class notes
- `question` — Question papers
- `suggestion` — Exam suggestions

The filename in `url` must exactly match the PDF filename in `pdfs/`. After editing, upload the complete updated folder again.

## Mobile experience
Subject tiles and material-type tiles are large tap targets. Tap a subject or category to filter the PDF list. Tap **OPEN** to preview and **SAVE** to download. PDF preview support depends on the visitor's browser; the new-tab PDF link remains available.

## Important
This is a public static website. Anyone with the website link can view and download the PDFs. Do not upload private or restricted documents.
