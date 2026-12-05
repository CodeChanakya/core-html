# Reference

A summary to keep open while you build. Nothing here is new: every row points back to the projects that teach it and check it.

## The smallest valid page

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>A title that says what this page is</title>
</head>
<body>
  <h1>One main heading</h1>
  <p>Content.</p>
</body>
</html>
```

## Where each idea is taught

| Topic | Elements and ideas | Projects |
| --- | --- | --- |
| Page frame | `html lang`, `head`, `meta charset`, `meta viewport`, `title`, `body` | [1](../phases/01-foundations/01-my-first-page/README.md), [2](../phases/01-foundations/02-anatomy-of-a-page/README.md), [12](../phases/06-structure-and-layout/12-head-and-meta-lab/README.md) |
| Landmarks | `header`, `nav`, `main`, `article`, `section`, `footer`, skip links | [15](../phases/06-structure-and-layout/15-semantic-blog-page/README.md), [25](../phases/09-accessibility/25-keyboard-lab/README.md), [37](../phases/12-capstones/37-portfolio-site/README.md) |
| Text | `h1` to `h6`, `p`, `strong`, `em`, `blockquote`, `code`, `pre`, entities, `time`, `address` | [3](../phases/02-text/03-recipe-card/README.md), [4](../phases/02-text/04-dev-notes/README.md), [38](../phases/12-capstones/38-event-page/README.md) |
| Links | `a href`, relative paths, `#fragments`, `rel` | [5](../phases/03-links-and-images/05-link-hub/README.md), [40](../phases/12-capstones/40-documentation-site/README.md) |
| Images | `img` with `alt`, `width`, `height`, `loading`, `figure`, `picture` | [6](../phases/03-links-and-images/06-photo-gallery/README.md), [36](../phases/11-quality/36-fast-and-findable/README.md), [39](../phases/12-capstones/39-product-landing-page/README.md) |
| Colour and CSS | hex, rgb, hsl, selectors, the box model, `display` | [7](../phases/04-color/07-color-palette-board/README.md), [10](../phases/06-structure-and-layout/10-block-vs-inline-lab/README.md), [27](../phases/09-accessibility/27-contrast-checker/README.md) |
| Lists | `ul`, `ol`, `li`, `dl`, `dt`, `dd` | [8](../phases/05-lists-and-tables/08-menu-board/README.md), [38](../phases/12-capstones/38-event-page/README.md), [39](../phases/12-capstones/39-product-landing-page/README.md) |
| Tables | `table`, `caption`, `thead`, `tbody`, `th scope` | [9](../phases/05-lists-and-tables/09-timetable-and-price-table/README.md), [38](../phases/12-capstones/38-event-page/README.md), [40](../phases/12-capstones/40-documentation-site/README.md) |
| Buttons and states | `button`, `:hover`, `:focus-visible`, `:disabled` | [11](../phases/06-structure-and-layout/11-button-kit/README.md), [25](../phases/09-accessibility/25-keyboard-lab/README.md) |
| Head and sharing | `meta` tags, Open Graph, icons, canonical, JSON-LD | [12](../phases/06-structure-and-layout/12-head-and-meta-lab/README.md), [36](../phases/11-quality/36-fast-and-findable/README.md) |
| Layout | float, flexbox, grid, viewport, media queries | [13](../phases/06-structure-and-layout/13-layout-lab/README.md), [14](../phases/06-structure-and-layout/14-responsive-landing-page/README.md) |
| Embeds and overlays | `iframe`, `details`, `dialog`, `popover` | [16](../phases/06-structure-and-layout/16-embeds-and-dialog/README.md), [30](../phases/10-web-apis/30-popover-help/README.md) |
| Forms | `form`, `label`, input types, `fieldset`, `legend`, validation, autocomplete | [17](../phases/07-forms/17-contact-form/README.md), [18](../phases/07-forms/18-registration-form/README.md), [19](../phases/07-forms/19-survey-design/README.md), [41](../phases/12-capstones/41-accessible-booking-form/README.md) |
| Audio and video | `audio`, `video`, `source`, `track`, captions, transcripts | [20](../phases/08-media/20-podcast-page/README.md), [21](../phases/08-media/21-video-lesson-page/README.md) |
| Graphics | `canvas`, inline `svg`, `symbol`, `use` | [22](../phases/08-media/22-canvas-sketchpad/README.md), [23](../phases/08-media/23-svg-icon-set/README.md) |
| Accessibility | alt text, headings, labels, tab order, focus, ARIA roles and states, contrast | [24](../phases/09-accessibility/24-fix-the-inaccessible-page/README.md), [25](../phases/09-accessibility/25-keyboard-lab/README.md), [26](../phases/09-accessibility/26-aria-widgets/README.md), [27](../phases/09-accessibility/27-contrast-checker/README.md) |
| Browser features | geolocation, drag and drop, `localStorage`, workers, server-sent events | [28](../phases/10-web-apis/28-where-am-i/README.md), [29](../phases/10-web-apis/29-kanban-board/README.md), [31](../phases/10-web-apis/31-notes-with-storage/README.md), [32](../phases/10-web-apis/32-worker-counter/README.md), [33](../phases/10-web-apis/33-live-ticker/README.md) |
| Quality | an audit of the rules, UTF-8, speed, search | [34](../phases/11-quality/34-best-practice-audit/README.md), [35](../phases/11-quality/35-encoding-lab/README.md), [36](../phases/11-quality/36-fast-and-findable/README.md) |

## Before you publish

Copy this list into the pull request or the ticket and tick it. Every line is something a project in this course checks with a tool.

- [ ] The page starts with `<!DOCTYPE html>` and has `lang`, `charset` and a viewport meta tag.
- [ ] The title says what this page is, and no other page has the same one.
- [ ] There is exactly one `h1`, and headings never skip a level.
- [ ] Every image has `alt`. A decorative image has `alt=""`.
- [ ] Every field has a visible `label`. Related fields sit in a `fieldset` with a `legend`.
- [ ] Every link says where it goes. "Click here" is never the link text.
- [ ] Every button has a `type`, and every id on the page is unique.
- [ ] The page has `header`, `nav`, `main` and `footer` landmarks, and landmarks of one kind have different names.
- [ ] You can use everything with the keyboard alone, and you can always see where focus is.
- [ ] Text has a contrast ratio of at least 4.5 to 1, and information is never carried by colour alone.
- [ ] There is no sideways scroll at 320 pixels wide, and the page still works at 200 per cent zoom.
- [ ] Images have a width and a height, images below the first screen use `loading="lazy"`, and scripts use `defer`.
- [ ] The page has a description and, where it matters, a canonical link and Open Graph tags.
- [ ] You ran the page through an HTML validator and an accessibility checker, such as Lighthouse in Chrome, and fixed what they reported.

## The path through the course

- **Phase 1: Foundations.** What HTML is, how a browser reads a page, and the frame every page needs.
- **Phase 2: Text and content.** Headings, paragraphs, emphasis, quotes, code and special characters.
- **Phase 3: Links, images and page basics.** Linking pages together, adding pictures and describing the page.
- **Phase 4: Color and first styling.** Color values and your first CSS rules.
- **Phase 5: Lists and tables.** Ordered, unordered and description lists, and data tables.
- **Phase 6: Structure and layout.** Block and inline, the head, layout with flex and grid, semantic elements.
- **Phase 7: Forms.** Inputs, labels, validation and good form design.
- **Phase 8: Media and graphics.** Audio, video, canvas and SVG.
- **Phase 9: Accessibility.** Keyboard use, screen readers, ARIA and contrast.
- **Phase 10: Web APIs.** Geolocation, drag and drop, popovers, storage, workers and server-sent events.
- **Phase 11: Quality and finishing.** Best practices, character encoding, performance and search.
- **Phase 12: Capstones.** Five complete pages built from everything above.

## When something looks wrong

1. Run the validator on the file. Most mistakes are named exactly, with a line and a column.
2. Open the developer tools and look at the elements panel. The page you see is the page the browser built, which may not be the page you wrote.
3. Press Tab through the page. If you lose focus or cannot reach something, a keyboard user cannot either.
4. Change one thing at a time, and reload.
