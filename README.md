# Quadri Kobiowu Portfolio

Personal portfolio website for Quadri Kobiowu, a backend-focused Software Engineer, Full-Stack Developer, Mobile App Engineer, Technical Consultant, and System Architect based in Nigeria.

## Overview

This website showcases software projects, engineering capabilities, open-source contributions, hackathon participation, academic recognition, and an engineering blog.

The homepage shows the first six entries in `src/data/projectsData.js`. The project archive is at:

```txt
/projects
```

That page shows all projects, including projects outside the homepage limit, and includes filters for project type.

Each project card links to its case study at:

```txt
/project/:id
```

Current homepage project flow:

```txt
MyEstateNG -> SandLink Marketplace -> Rekrutklin Mobile App -> SafeNaija -> ImprexiTrak -> GFB Strategic Consulting Limited Website
```

Kodelift, Pagia, Cyberblock, Modules, YACSN, Code Vortex Academy, and Siraj remain in the project data and appear on the `/projects` page even though they are outside the 6-card homepage limit.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- React Icons

## Project Structure

```txt
src/
  assets/                 Project images, profile assets, and CV
  components/             Portfolio sections and UI components
  data/projectsData.js    Project content and display order
  pages/Home/             Homepage composition
  pages/ProjectDetails/   Dynamic project detail page
```

## Managing Projects

Project content lives in:

```txt
src/data/projectsData.js
```

To change the homepage order, reorder the objects in the `projects` array.

To change how many projects show on the homepage, update:

```js
const FEATURED_PROJECT_LIMIT = 6;
```

in:

```txt
src/components/Projects/Projects.jsx
```

Each project supports fields such as:

- `id`
- `title`
- `shortDescription`
- `fullDescription`
- `problem`
- `impact`
- `image`
- `gallery`
- `technologies`
- `liveLink`
- `appStoreLink`
- `playStoreLink`
- `role`
- `features`
- `contributions`
- `highlight`

## Blog

Article content lives in `src/data/blogData.js`. Each entry has a unique slug, category, title, summary, introduction, article sections, and a reference. The homepage, the topic filters on `/blog`, and the reading time all use this data. Individual articles are available at `/blog/:slug`.

The Vercel rewrites in `vercel.json` let visitors open article and project URLs directly.

## CV

The resume file used by the website is:

```txt
src/assets/QUADRI_ KOBIOWU_ CV.pdf
```

## Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- The contact form opens a prefilled email draft using `mailto:`.
- Favicon and profile assets are generated from `devquat01.png`.
- The project detail page automatically renders optional contribution/responsibility sections when a project defines them.
