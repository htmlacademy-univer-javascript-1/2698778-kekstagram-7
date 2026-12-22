import { isEscapeKey } from './util.js';

const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;

let activeMessage = null;
let onDocumentKeydown;

const isMessageOpen = () => activeMessage !== null;

const closeMessage = () => {
  if (activeMessage) {
    activeMessage.remove();
    activeMessage = null;
    document.removeEventListener('keydown', onDocumentKeydown);
    onDocumentKeydown = null;
  }
};

const onMessageClick = (evt) => {
  if (
    evt.target === activeMessage ||
    evt.target.matches('.success__button, .error__button')
  ) {
    closeMessage();
  }
};

const showMessage = (template) => {
  closeMessage();

  const message = template.cloneNode(true);
  activeMessage = message.firstElementChild;

  activeMessage.addEventListener('click', onMessageClick);
  document.body.append(activeMessage);

  onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  };
  document.addEventListener('keydown', onDocumentKeydown);
};

const showSuccessMessage = () => showMessage(successTemplate);
const showErrorMessage = () => showMessage(errorTemplate);

export { showSuccessMessage, showErrorMessage, isMessageOpen };
