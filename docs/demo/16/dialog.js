// Opens and closes the dialog. The browser handles focus and the Escape key.
const dialog = document.querySelector('#dlg');
const result = document.querySelector('#result');

document.querySelector('#open-dialog').addEventListener('click', () => {
  dialog.showModal();
});

// returnValue is the value of the button that closed the dialog, or empty after Escape.
dialog.addEventListener('close', () => {
  result.textContent = dialog.returnValue ? 'You chose: ' + dialog.returnValue : 'Closed without a choice.';
});
