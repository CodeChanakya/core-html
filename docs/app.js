/* Renders the phase cards and the project list on the index page.
 *
 * To mark a project as ready, set `ready: true` on it and add a page for it
 * (project-NN.html). Everything else on the site updates from this one list.
 */
(function () {
  'use strict';

  var phases = [
    { id: 1, label: '01', name: 'Foundations', blurb: 'What HTML is, how a browser reads a page, and the frame every page needs.', level: 1 },
    { id: 2, label: '02', name: 'Text and content', blurb: 'Headings, paragraphs, emphasis, quotes, code and special characters.', level: 1 },
    { id: 3, label: '03', name: 'Links, images and page basics', blurb: 'Linking pages together, adding pictures and describing the page.', level: 1 },
    { id: 4, label: '04', name: 'Color and first styling', blurb: 'Color values and your first CSS rules.', level: 1 },
    { id: 5, label: '05', name: 'Lists and tables', blurb: 'Ordered, unordered and description lists, and data tables.', level: 1 },
    { id: 6, label: '06', name: 'Structure and layout', blurb: 'Block and inline, the head, layout with flex and grid, semantic elements.', level: 2 },
    { id: 7, label: '07', name: 'Forms', blurb: 'Inputs, labels, validation and good form design.', level: 2 },
    { id: 8, label: '08', name: 'Media and graphics', blurb: 'Audio, video, canvas and SVG.', level: 2 },
    { id: 9, label: '09', name: 'Accessibility', blurb: 'Keyboard use, screen readers, ARIA and contrast.', level: 2 },
    { id: 10, label: '10', name: 'Web APIs', blurb: 'Geolocation, drag and drop, popovers, storage, workers and server-sent events.', level: 3 },
    { id: 11, label: '11', name: 'Quality and finishing', blurb: 'Best practices, character encoding, performance and search.', level: 3 },
    { id: 12, label: '12', name: 'Capstones', blurb: 'Five complete pages built from everything above.', level: 3 }
  ];

  function P(no, phase, title, concepts, project, ready, href) {
    return { no: no, phase: phase, title: title, concepts: concepts, project: !!project, ready: !!ready, href: href || '' };
  }

  var programs = [
    P(1, 1, 'My First Page', ["Doctype", "Head and body", "h1 and p"], false, true, 'project-01.html'),
    P(2, 1, 'Anatomy of a Page', ["DOM tree", "Nesting", "Dev tools"], false, true, 'project-02.html'),
    P(3, 2, 'Recipe Card', ["Headings", "Paragraphs", "strong and em"], false, true, 'project-03.html'),
    P(4, 2, 'Dev Notes', ["code and pre", "blockquote", "Entities"], false, true, 'project-04.html'),
    P(5, 3, 'Link Hub', ["a", "Relative paths", "Anchors"], false, true, 'project-05.html'),
    P(6, 3, 'Photo Gallery', ["img", "alt text", "figure"], false, true, 'project-06.html'),
    P(7, 4, 'Color Palette Board', ["Hex, rgb, hsl", "CSS rules"], false, true, 'project-07.html'),
    P(8, 5, 'Menu Board', ["ul, ol, li", "Description lists"], false, true, 'project-08.html'),
    P(9, 5, 'Timetable and Price Table', ["table", "th and scope", "caption"], false, true, 'project-09.html'),
    P(10, 6, 'Block vs Inline Lab', ["Display", "Box model"], false, true, 'project-10.html'),
    P(11, 6, 'Button Kit', ["button", "States"], false, true, 'project-11.html'),
    P(12, 6, 'Head and Meta Lab', ["meta", "Open Graph", "Icons"], false, true, 'project-12.html'),
    P(13, 6, 'Layout Lab', ["float", "flexbox", "grid"], false, true, 'project-13.html'),
    P(14, 6, 'Responsive Landing Page', ["Viewport", "Media queries"], false, true, 'project-14.html'),
    P(15, 6, 'Semantic Blog Page', ["header, main, article", "Landmarks"], false, true, 'project-15.html'),
    P(16, 6, 'Embeds and Dialog', ["iframe", "details", "dialog"], false, true, 'project-16.html'),
    P(17, 7, 'Contact Form', ["form", "label", "input types"], false, true, 'project-17.html'),
    P(18, 7, 'Registration Form', ["Validation", "Autocomplete"], false, true, 'project-18.html'),
    P(19, 7, 'Survey Design', ["fieldset", "Radios", "Grouping"], false, true, 'project-19.html'),
    P(20, 8, 'Podcast Page', ["audio", "Captions and transcript"], false, true, 'project-20.html'),
    P(21, 8, 'Video Lesson Page', ["video", "track", "source"], false, true, 'project-21.html'),
    P(22, 8, 'Canvas Sketchpad', ["canvas", "Drawing API"], false, true, 'project-22.html'),
    P(23, 8, 'SVG Icon Set', ["Inline SVG", "symbol and use"], false, true, 'project-23.html'),
    P(24, 9, 'Fix the Inaccessible Page', ["Alt text", "Headings", "Labels"], false, true, 'project-24.html'),
    P(25, 9, 'Keyboard Lab', ["Tab order", "Focus", "Skip links"], false, true, 'project-25.html'),
    P(26, 9, 'ARIA Widgets', ["Roles", "States", "Tabs and menus"], false, true, 'project-26.html'),
    P(27, 9, 'Contrast Checker', ["WCAG contrast", "Color choices"], false, true, 'project-27.html'),
    P(28, 10, 'Where Am I', ["Geolocation"], false, true, 'project-28.html'),
    P(29, 10, 'Kanban Board', ["Drag and drop"], false, true, 'project-29.html'),
    P(30, 10, 'Popover Help', ["Popover API"], false, true, 'project-30.html'),
    P(31, 10, 'Notes with Storage', ["localStorage"], false, true, 'project-31.html'),
    P(32, 10, 'Worker Counter', ["Web Workers"], false, true, 'project-32.html'),
    P(33, 10, 'Live Ticker', ["Server-sent events"], false, true, 'project-33.html'),
    P(34, 11, 'Best-Practice Audit', ["Validation", "Clean code"], false, true, 'project-34.html'),
    P(35, 11, 'Encoding Lab', ["UTF-8", "Entities"], false, true, 'project-35.html'),
    P(36, 11, 'Fast and Findable', ["Performance", "SEO basics"], false, true, 'project-36.html'),
    P(37, 12, 'Portfolio Site', ["Capstone"], false, true, 'project-37.html'),
    P(38, 12, 'Event Page', ["Capstone"], false, true, 'project-38.html'),
    P(39, 12, 'Product Landing Page', ["Capstone"], false, true, 'project-39.html'),
    P(40, 12, 'Documentation Site', ["Capstone"], false, true, 'project-40.html'),
    P(41, 12, 'Accessible Booking Form', ["Capstone"], false, true, 'project-41.html')
  ];

  var levelNames = ['Beginner', 'Intermediate', 'Advanced'];
  var selected = 1;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text !== undefined) { node.textContent = text; }
    return node;
  }

  function countFor(phaseId) {
    return programs.filter(function (p) { return p.phase === phaseId; }).length;
  }

  function phaseFromHash() {
    var match = /^#phase-(\d+)$/.exec(window.location.hash);
    if (!match) { return null; }
    var id = parseInt(match[1], 10);
    return phases.some(function (p) { return p.id === id; }) ? id : null;
  }

  function renderPhases() {
    var grid = document.getElementById('phase-grid');
    grid.textContent = '';
    phases.forEach(function (phase) {
      var count = countFor(phase.id);
      var button = el('button', 'phase');
      button.type = 'button';
      button.setAttribute('aria-pressed', String(phase.id === selected));

      var top = el('span', 'top');
      top.appendChild(el('span', 'no', phase.label));
      top.appendChild(el('span', 'count', count + (count === 1 ? ' project' : ' projects')));
      button.appendChild(top);
      button.appendChild(el('span', 'name', phase.name));
      button.appendChild(el('span', 'blurb', phase.blurb));

      button.addEventListener('click', function () {
        selected = phase.id;
        renderPhases();
        renderPrograms();
      });
      grid.appendChild(button);
    });
  }

  function renderPrograms() {
    var phase = phases.filter(function (p) { return p.id === selected; })[0];

    document.getElementById('sel-label').textContent = phase.id === 12 ? 'Capstones' : 'Phase ' + phase.label;
    document.getElementById('sel-name').textContent = phase.name;
    document.getElementById('sel-desc').textContent = phase.blurb;

    var list = document.getElementById('program-list');
    list.textContent = '';

    programs.filter(function (p) { return p.phase === selected; }).forEach(function (program) {
      var row = program.ready ? el('a', 'row') : el('div', 'row is-planned');
      if (program.ready) { row.href = program.href; }

      row.appendChild(el('span', 'c-no', ('0' + program.no).slice(-2)));

      var main = el('span', 'c-main');
      var titleLine = el('span', 'title-line');
      titleLine.appendChild(el('span', 'title', program.title));
      if (program.ready) {
        titleLine.appendChild(el('span', 'pill', 'Ready'));
      } else {
        titleLine.appendChild(el('span', 'pill planned', 'Planned'));
      }
      if (program.phase === 12) {
        titleLine.appendChild(el('span', 'pill', 'Capstone'));
      }
      main.appendChild(titleLine);

      var chips = el('span', 'chips');
      program.concepts.forEach(function (concept) { chips.appendChild(el('span', 'chip', concept)); });
      main.appendChild(chips);
      row.appendChild(main);

      var level = el('span', 'c-level');
      var dots = el('span', 'dots');
      for (var i = 1; i <= 3; i++) {
        dots.appendChild(el('span', i <= phase.level ? 'dot on' : 'dot'));
      }
      level.appendChild(dots);
      level.appendChild(el('span', '', levelNames[phase.level - 1]));
      row.appendChild(level);

      list.appendChild(row);
    });
  }

  function init() {
    var fromHash = phaseFromHash();
    if (fromHash) { selected = fromHash; }
    renderPhases();
    renderPrograms();
  }

  window.addEventListener('hashchange', function () {
    var fromHash = phaseFromHash();
    if (fromHash) { selected = fromHash; renderPhases(); renderPrograms(); }
  });

  init();
})();
