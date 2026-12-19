import { getData } from './api.js';
import { renderPictures } from './gallery.js';
import { initFilters } from './filters.js';
import './form.js';
import './upload-photo.js';

const imgFilters = document.querySelector('.img-filters');

getData()
  .then((photos) => {
    renderPictures(photos);
    imgFilters.classList.remove('img-filters--inactive');
    initFilters(photos);
  })
  .catch(() => {
    const errorMessage = document.createElement('p');
    errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
    errorMessage.classList.add('data-error');

    document.querySelector('.pictures').before(errorMessage);
  });
