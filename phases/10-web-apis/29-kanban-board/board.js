// A kanban board you can drag cards across, and also move with buttons.
// Drag and drop is a mouse and touch feature, so the buttons are not optional: they are the keyboard way in.
const lists = [...document.querySelectorAll('.cards')];
const live = document.querySelector('#live');
let dragged = null;

/** Updates the card count in each column and switches off the buttons that cannot move any further. */
function refresh() {
  lists.forEach((list, index) => {
    list.closest('.col').querySelector('.count').textContent = String(list.children.length);
    for (const card of list.children) {
      card.querySelector('[data-dir="-1"]').disabled = index === 0;
      card.querySelector('[data-dir="1"]').disabled = index === lists.length - 1;
    }
  });
}

/** Moves a card to the end of a list, then says so in the live region for screen reader users. */
function move(card, list) {
  list.append(card);
  refresh();
  const column = list.closest('.col').querySelector('h2').firstChild.textContent.trim();
  live.textContent = 'Moved "' + card.querySelector('.title').textContent + '" to ' + column + '.';
}

// Dragging: the card carries its id, and every list is a place it can be dropped.
for (const card of document.querySelectorAll('.card')) {
  card.addEventListener('dragstart', (event) => {
    dragged = card;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', card.id);
    card.classList.add('dragging');
  });
  card.addEventListener('dragend', () => card.classList.remove('dragging'));

  // The buttons do the same job without a mouse.
  for (const button of card.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const target = lists[lists.indexOf(card.parentElement) + Number(button.dataset.dir)];
      move(card, target);
      button.disabled ? card.querySelector('button:not(:disabled)').focus() : button.focus();
    });
  }
}

for (const list of lists) {
  // Without preventDefault on dragover, the browser refuses the drop.
  list.addEventListener('dragover', (event) => { event.preventDefault(); list.classList.add('over'); });
  list.addEventListener('dragleave', () => list.classList.remove('over'));
  list.addEventListener('drop', (event) => {
    event.preventDefault();
    list.classList.remove('over');
    if (dragged) move(dragged, list);
  });
}

refresh();
