import { openBigPicture } from './big-picture.js';

const pictureContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const fillPicture = (template, photo) => {
  const picture = template.cloneNode(true);

  const pictureImg = picture.querySelector('.picture__img');
  const pictureComments = picture.querySelector('.picture__comments');
  const pictureLikes = picture.querySelector('.picture__likes');

  pictureImg.src = photo.url;
  pictureImg.alt = photo.description;
  pictureLikes.textContent = photo.likes;
  pictureComments.textContent = photo.comments.length;

  picture.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return picture;
};

const renderPictures = (photosToRender) => {
  const fragment = document.createDocumentFragment();

  photosToRender.forEach((photo) => {
    fragment.append(fillPicture(pictureTemplate, photo));
  });

  pictureContainer.append(fragment);
};

const clearPictures = () => {
  const pictures = pictureContainer.querySelectorAll('.picture');
  pictures.forEach((picture) => picture.remove());
};

export { renderPictures, clearPictures };
