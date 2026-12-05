<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <img alt="Core HTML by CodeChanakya" src="assets/banner-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  <img alt="Projects ready" src="https://img.shields.io/badge/projects%20ready-41%20of%2041-0F766E">
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-0E1726">
</p>

<p align="center">
  <a href="https://codechanakya.github.io/core-html/"><b>Browse the site</b></a> &nbsp;·&nbsp;
  <a href="https://codechanakya.github.io/core-html/flows.html"><b>Flow gallery</b></a>
</p>

---

**Core HTML** is a set of 41 HTML projects for learners, from a page that says hello to accessible, production-ready pages. Each project is a real page you can open in a browser, with a reading order, a line-by-line explanation, exercises you attempt before you open the solution, and pages that are broken on purpose so you meet each mistake before it surprises you.

It is written for anyone who builds or works with web pages: students, developers, designers, operations and support engineers, testers. It follows a fixed path: smallest building block first, then the next idea that depends on it.

> **Status:** all 41 projects are ready, in 12 phases. A [reference page](reference/README.md) sums up the elements, the habits and a checklist to use before you publish.

## Start here

1. Clone this repository, or download it as a zip.
2. Open the first project in any browser by double-clicking `phases/01-foundations/01-my-first-page/index.html`.
3. Open the same file in a text editor, change a word, save, and reload the tab.

That is all you need. There is nothing to install and nothing to build. A web page is a text file, and the browser is the only program that runs it.

Four projects (21, 32, 33 and 36) need one extra step, because browsers will not run their feature from a double-clicked file: captions on video, a web worker, a live server, and fetching a file. Their README tells you exactly what to type.

## The roadmap

```mermaid
flowchart LR
    P1["01 Foundations"] --> P2
    P2["02 Text and content"] --> P3
    P3["03 Links, images and page basics"] --> P4
    P4["04 Color and first styling"] --> P5
    P5["05 Lists and tables"] --> P6
    P6["06 Structure and layout"] --> P7
    P7["07 Forms"] --> P8
    P8["08 Media and graphics"] --> P9
    P9["09 Accessibility"] --> P10
    P10["10 Web APIs"] --> P11
    P11["11 Quality and finishing"] --> P12
    P12["12 Capstones"]
```

## Every project looks the same inside

```text
05-link-hub/
├── README.md        the problem, a picture of the result, every line explained
├── preview.png      how the page looks when it opens
├── index.html       the page
├── style.css        the styles, from Phase 4 on
├── exercises/       tasks with hints, no solutions
├── broken/          pages with one deliberate mistake, and what is wrong
└── solutions/       open after you have tried
```

## The projects

### Phase 01 · Foundations

What HTML is, how a browser reads a page, and the frame every page needs.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 01 | [My First Page](phases/01-foundations/01-my-first-page/README.md) | Doctype, Head and body, h1 and p | Ready |
| 02 | [Anatomy of a Page](phases/01-foundations/02-anatomy-of-a-page/README.md) | DOM tree, Nesting, Dev tools | Ready |

### Phase 02 · Text and content

Headings, paragraphs, emphasis, quotes, code and special characters.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 03 | [Recipe Card](phases/02-text/03-recipe-card/README.md) | Headings, Paragraphs, strong and em | Ready |
| 04 | [Dev Notes](phases/02-text/04-dev-notes/README.md) | code and pre, blockquote, Entities | Ready |

### Phase 03 · Links, images and page basics

Linking pages together, adding pictures and describing the page.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 05 | [Link Hub](phases/03-links-and-images/05-link-hub/README.md) | a, Relative paths, Anchors | Ready |
| 06 | [Photo Gallery](phases/03-links-and-images/06-photo-gallery/README.md) | img, alt text, figure | Ready |

### Phase 04 · Color and first styling

Color values and your first CSS rules.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 07 | [Color Palette Board](phases/04-color/07-color-palette-board/README.md) | Hex, rgb, hsl, CSS rules | Ready |

### Phase 05 · Lists and tables

Ordered, unordered and description lists, and data tables.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 08 | [Menu Board](phases/05-lists-and-tables/08-menu-board/README.md) | ul, ol, li, Description lists | Ready |
| 09 | [Timetable and Price Table](phases/05-lists-and-tables/09-timetable-and-price-table/README.md) | table, th and scope, caption | Ready |

### Phase 06 · Structure and layout

Block and inline, the head, layout with flex and grid, semantic elements.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 10 | [Block vs Inline Lab](phases/06-structure-and-layout/10-block-vs-inline-lab/README.md) | Display, Box model | Ready |
| 11 | [Button Kit](phases/06-structure-and-layout/11-button-kit/README.md) | button, States | Ready |
| 12 | [Head and Meta Lab](phases/06-structure-and-layout/12-head-and-meta-lab/README.md) | meta, Open Graph, Icons | Ready |
| 13 | [Layout Lab](phases/06-structure-and-layout/13-layout-lab/README.md) | float, flexbox, grid | Ready |
| 14 | [Responsive Landing Page](phases/06-structure-and-layout/14-responsive-landing-page/README.md) | Viewport, Media queries | Ready |
| 15 | [Semantic Blog Page](phases/06-structure-and-layout/15-semantic-blog-page/README.md) | header, main, article, Landmarks | Ready |
| 16 | [Embeds and Dialog](phases/06-structure-and-layout/16-embeds-and-dialog/README.md) | iframe, details, dialog | Ready |

### Phase 07 · Forms

Inputs, labels, validation and good form design.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 17 | [Contact Form](phases/07-forms/17-contact-form/README.md) | form, label, input types | Ready |
| 18 | [Registration Form](phases/07-forms/18-registration-form/README.md) | Validation, Autocomplete | Ready |
| 19 | [Survey Design](phases/07-forms/19-survey-design/README.md) | fieldset, Radios, Grouping | Ready |

### Phase 08 · Media and graphics

Audio, video, canvas and SVG.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 20 | [Podcast Page](phases/08-media/20-podcast-page/README.md) | audio, Captions and transcript | Ready |
| 21 | [Video Lesson Page](phases/08-media/21-video-lesson-page/README.md) | video, track, source | Ready |
| 22 | [Canvas Sketchpad](phases/08-media/22-canvas-sketchpad/README.md) | canvas, Drawing API | Ready |
| 23 | [SVG Icon Set](phases/08-media/23-svg-icon-set/README.md) | Inline SVG, symbol and use | Ready |

### Phase 09 · Accessibility

Keyboard use, screen readers, ARIA and contrast.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 24 | [Fix the Inaccessible Page](phases/09-accessibility/24-fix-the-inaccessible-page/README.md) | Alt text, Headings, Labels | Ready |
| 25 | [Keyboard Lab](phases/09-accessibility/25-keyboard-lab/README.md) | Tab order, Focus, Skip links | Ready |
| 26 | [ARIA Widgets](phases/09-accessibility/26-aria-widgets/README.md) | Roles, States, Tabs and menus | Ready |
| 27 | [Contrast Checker](phases/09-accessibility/27-contrast-checker/README.md) | WCAG contrast, Color choices | Ready |

### Phase 10 · Web APIs

Geolocation, drag and drop, popovers, storage, workers and server-sent events.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 28 | [Where Am I](phases/10-web-apis/28-where-am-i/README.md) | Geolocation | Ready |
| 29 | [Kanban Board](phases/10-web-apis/29-kanban-board/README.md) | Drag and drop | Ready |
| 30 | [Popover Help](phases/10-web-apis/30-popover-help/README.md) | Popover API | Ready |
| 31 | [Notes with Storage](phases/10-web-apis/31-notes-with-storage/README.md) | localStorage | Ready |
| 32 | [Worker Counter](phases/10-web-apis/32-worker-counter/README.md) | Web Workers | Ready |
| 33 | [Live Ticker](phases/10-web-apis/33-live-ticker/README.md) | Server-sent events | Ready |

### Phase 11 · Quality and finishing

Best practices, character encoding, performance and search.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 34 | [Best-Practice Audit](phases/11-quality/34-best-practice-audit/README.md) | Validation, Clean code | Ready |
| 35 | [Encoding Lab](phases/11-quality/35-encoding-lab/README.md) | UTF-8, Entities | Ready |
| 36 | [Fast and Findable](phases/11-quality/36-fast-and-findable/README.md) | Performance, SEO basics | Ready |

### Phase 12 · Capstones

Five complete pages built from everything above.

| No. | Project | Concepts | Status |
|---|---|---|---|
| 37 | [Portfolio Site](phases/12-capstones/37-portfolio-site/README.md) | Capstone | Ready |
| 38 | [Event Page](phases/12-capstones/38-event-page/README.md) | Capstone | Ready |
| 39 | [Product Landing Page](phases/12-capstones/39-product-landing-page/README.md) | Capstone | Ready |
| 40 | [Documentation Site](phases/12-capstones/40-documentation-site/README.md) | Capstone | Ready |
| 41 | [Accessible Booking Form](phases/12-capstones/41-accessible-booking-form/README.md) | Capstone | Ready |

## License

MIT. See [LICENSE](LICENSE). Built by [CodeChanakya](https://codechanakya.github.io/).
