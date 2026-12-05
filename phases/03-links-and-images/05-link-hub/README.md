# 05 · Link Hub

**Phase 03 · Links, images and page basics** &nbsp;|&nbsp; **Level:** Beginner &nbsp;|&nbsp; **Needs:** a web browser and a text editor

Concepts: The a element, Relative and absolute paths, Fragments, mailto and tel, target and rel &nbsp;|&nbsp; Course material: Topics 14 and 16 to 18

---

## The problem

The web is pages joined by links, and the link is HTML's most important element. This project is a three-page mini site, so you can see all the ways a link can point: to another page in the folder, to a place on the same page, to a page far away, and to an email or phone number.

The hard part is not the tag. It is the address. A relative address depends on where the page sits in the folder tree, and getting it wrong is the most common reason a link breaks. 

## The flow at a glance

<p align="center"><a href="../../../docs/flows/project-05.svg"><img alt="Flow of Project 05, Link Hub, in 5 steps. The steps are listed in text below the picture." src="../../../docs/flows/project-05.svg" width="760"></a></p>

| If you are | Read it like this |
|---|---|
| New to HTML | Road signs: each link tells the browser where to go, from a street in the same town to a city far away. |
| Learning | Follow the numbered steps top to bottom. Open the file named on each step, then compare what you see in the browser with the last step. |
| Experienced | A URL is resolved against the base URL of the document, which is its own address unless a base element changes it. That is why the same relative link works on file:// and on a live site. |

<details>
<summary>Text version of the flow</summary>

1. **You write an address in href** (Input): It may be relative to this file, absolute with a full URL, a fragment, or mailto and tel. (`href`)
2. **The browser resolves it** (Work): A relative address is worked out from the folder of the page that holds it, with ../ meaning up one folder. (`../index.html`)
3. **Check where it opens** (Check): target="_blank" opens a new tab, and rel="noopener noreferrer" protects the original page. (`target, rel`)
4. **ids are the anchors** (Store): A # link jumps to the element with that id, so ids must exist and be unique. (`#top`)
5. **Visitors move around** (Result): Links appear blue and underlined, and the cursor changes over each one. (`browser window`)

</details>

## Read in this order

| Step | File | What to look for |
|---|---|---|
| 1 | [`index.html`](index.html) | The page. Read it top to bottom; the notes below explain every line. |

## What you will see

<p align="center"><img alt="How the page looks when it first opens" src="preview.png" width="640"></p>

## Run it

Nothing to install. Open `index.html` in any browser: double-click the file, or drag it onto a browser window. Edit it in any text editor, save, and reload the tab.

## The code

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Link Hub</title>
</head>
<body>
  <h1 id="top">Link Hub</h1>
  <p>A small site of three pages that link to each other, to places on the same page, and to the wider web.</p>

  <h2 id="pages">Pages in this site</h2>
  <p><a href="pages/tools.html">Tools I use</a><br>
  <a href="pages/reading.html">Reading list</a></p>

  <h2 id="web">Elsewhere on the web</h2>
  <p>The <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer">MDN guide to HTML</a> opens in a new tab. The <a href="https://html.spec.whatwg.org/">HTML standard</a> opens in this one.</p>

  <h2 id="contact">Contact</h2>
  <p>Email <a href="mailto:hello@example.com">hello@example.com</a> or call <a href="tel:+911234567890">+91&nbsp;12345&nbsp;67890</a>.</p>

  <p><a href="#top">Back to the top</a></p>
</body>
</html>
```

## What every part does

| Code | What it does |
|---|---|
| `<a href="pages/tools.html">` | A relative link: the address is worked out from where this file sits. "pages/tools.html" means "the folder named pages next to me, and the file tools.html in it". |
| `href="../index.html"` | Two dots mean "go up one folder". From pages/tools.html, ../index.html is the home page. This is the other half of relative addresses. |
| `href="reading.html"` | A file in the same folder needs no folder name at all. |
| `href="https://..."` | An absolute address: a full URL with the scheme and the host. It works from anywhere. |
| `target="_blank"` | Open the link in a new tab. Use it sparingly, because it takes the reader away from the page they were on, and many readers prefer to choose. |
| `rel="noopener noreferrer"` | Goes with target="_blank" on links to other sites. noopener stops the new page from reaching back into yours through a script; noreferrer stops the browser from telling the other site where the visitor came from. |
| `href="#top"` | A fragment: a link to the element with that id on the page. The id="top" on the h1 is the destination. A link to another page can carry one too: ../index.html#web. |
| `mailto: and tel:` | Schemes other than http. mailto opens the email app, and tel starts a call on devices that can make one. The number is written with non-breaking spaces so it never splits across two lines. |
| `Descriptive link text` | The words inside the link say where it goes: "Tools I use", not "click here". People who scan a page by its links, and screen readers that list them, rely on that. |

## Practice

- [`exercises/`](exercises/README.md): six tasks, three beginner, two intermediate, one challenge, each with a hint.
- [`broken/`](broken/README.md): three pages with one mistake each, with a note on what is wrong.
- [`solutions/`](solutions/README.md): Exercises 1, 3 and 5 have solutions. Try them first.

## Next

Next: [06 Photo Gallery](../06-photo-gallery/README.md) adds images, alternative text and captions.
