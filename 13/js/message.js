import { isEscapeKey } from './util.js';

const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;

let activeMessage = null;

const closeMessage = () => {
  if (activeMessage) {
    activeMessage.remove();
    activeMessage = null;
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

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeMessage();
  }
};

const showMessage = (template) => {
  closeMessage();

  const message = template.cloneNode(true);
  activeMessage = message.firstElementChild;

  activeMessage.addEventListener('click', onMessageClick);
  document.body.append(activeMessage);

  document.addEventListener('keydown', onDocumentKeydown);
};

const showSuccessMessage = () => showMessage(successTemplate);
const showErrorMessage = () => showMessage(errorTemplate);

export { showSuccessMessage, showErrorMessage, closeMessage };
