// Shows the fields a form sent in the address (a GET form puts them in the query string).
// Values are inserted as text, never as HTML, so nothing typed into a form can run as code.
const box = document.querySelector('#fields');
const params = new URLSearchParams(window.location.search);

if ([...params].length > 0) {
  const list = document.createElement('dl');
  for (const [name, value] of params) {
    const term = document.createElement('dt');
    term.textContent = name;
    const detail = document.createElement('dd');
    detail.textContent = value;
    list.append(term, detail);
  }
  box.replaceChildren(list);
}
