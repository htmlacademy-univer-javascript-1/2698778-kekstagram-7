import { isEscapeKey } from './util.js';

const COMMENTS_PORTION = 5;
const AVATAR_SIZE = 35;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const shownCommentsElement = bigPicture.querySelector('.social__comment-shown-count');
const totalCommentsElement = bigPicture.querySelector('.social__comment-total-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialComments = bigPicture.querySelector('.social__comments');
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const bigPictureCloseButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCommentsCount = 0;
let onDocumentKeydown;

const createComment = (comment) => {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  avatar.width = AVATAR_SIZE;
  avatar.height = AVATAR_SIZE;

  const commentText = document.createElement('p');
  commentText.classList.add('social__text');
  commentText.textContent = comment.message;

  commentItem.append(avatar, commentText);

  return commentItem;
};

const renderCommentsPortion = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PORTION);

  nextComments.forEach((comment) => {
    fragment.append(createComment(comment));
  });

  socialComments.append(fragment);

  shownCommentsCount = Math.min(shownCommentsCount + COMMENTS_PORTION, currentComments.length);
  shownCommentsElement.textContent = shownCommentsCount;

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }
};

const onCommentsLoaderClick = () => {
  renderCommentsPortion();
};

const onCloseButtonClick = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  bigPictureCloseButton.removeEventListener('click', onCloseButtonClick);

  document.removeEventListener('keydown', onDocumentKeydown);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);

  onDocumentKeydown = null;
};

const openBigPicture = (photo) => {
  currentComments = photo.comments;
  shownCommentsCount = 0;

  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  totalCommentsElement.textContent = photo.comments.length;
  socialCaption.textContent = photo.description;

  socialComments.replaceChildren();
  commentsLoader.classList.remove('hidden');
  commentCount.classList.remove('hidden');
  renderCommentsPortion();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  bigPictureCloseButton.addEventListener('click', onCloseButtonClick);
  onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt) && !bigPicture.classList.contains('hidden')) {
      evt.preventDefault();
      onCloseButtonClick();
    }
  };
  document.addEventListener('keydown', onDocumentKeydown);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
