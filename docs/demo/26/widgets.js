// Two widgets that HTML does not have: tabs and a menu button.
// ARIA says what they are; this script supplies the keyboard behaviour that goes with the roles.

// ---- Tabs: arrow keys move between tabs, and only the selected tab is in the Tab order.
const tabs = [...document.querySelectorAll('[role="tab"]')];

/** Shows the panel for one tab and hides the rest, and updates every tab's state. */
function selectTab(selected) {
  for (const tab of tabs) {
    const on = tab === selected;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
  }
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    const last = tabs.length - 1;
    const target = { ArrowRight: tabs[i === last ? 0 : i + 1], ArrowLeft: tabs[i === 0 ? last : i - 1], Home: tabs[0], End: tabs[last] }[event.key];
    if (!target) return;
    event.preventDefault();
    target.focus();
    selectTab(target);
  });
});

// ---- Menu button: opens a list of actions, arrow keys move, Escape closes.
const button = document.querySelector('#menu-btn');
const menu = document.querySelector('#menu');
const items = [...menu.querySelectorAll('[role="menuitem"]')];
const chosen = document.querySelector('#chosen');

/** Opens the menu and puts focus on the first item (or another one, if given). */
function openMenu(index = 0) {
  menu.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  items[index].focus();
}

/** Closes the menu. With giveFocusBack, focus returns to the button. */
function closeMenu(giveFocusBack) {
  menu.hidden = true;
  button.setAttribute('aria-expanded', 'false');
  if (giveFocusBack) button.focus();
}

button.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu(false)));
button.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown') { event.preventDefault(); openMenu(); }
});

menu.addEventListener('keydown', (event) => {
  const i = items.indexOf(document.activeElement);
  const last = items.length - 1;
  const moves = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last };
  if (event.key in moves) { event.preventDefault(); items[moves[event.key]].focus(); }
  if (event.key === 'Escape') closeMenu(true);
  if (event.key === 'Tab') closeMenu(false);
});

for (const item of items) {
  item.addEventListener('click', () => {
    chosen.textContent = 'You chose: ' + item.textContent.trim();
    closeMenu(true);
  });
}
