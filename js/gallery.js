import { getData } from './api.js';
import { openBigPicture } from './big-picture.js';

const pictureContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const imgFilters = document.querySelector('.img-filters');

let photos = [];

const getPhotos = () => photos;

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

const initGallery = () => {
  getData()
    .then((data) => {
      photos = data;
      renderPictures(photos);
      imgFilters.classList.remove('img-filters--inactive');
    })
    .catch(() => {
      const errorMessage = document.createElement('p');
      errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
      errorMessage.classList.add('data-error');

      pictureContainer.before(errorMessage);
    });
};

export { renderPictures, clearPictures, initGallery, getPhotos };
