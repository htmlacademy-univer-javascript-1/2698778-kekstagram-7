import { debounce, shuffleArray } from './util.js';
import { renderPictures, clearPictures } from './gallery.js';

const COUNT_OF_FILTER = 10;
const ACTIVE_CLASS = 'img-filters__button--active';

const imgFilters = document.querySelector('.img-filters');
const imgFiltersForm = imgFilters.querySelector('.img-filters__form');

const getRandomPhotos = (photos) => shuffleArray(photos).slice(0, COUNT_OF_FILTER);

const getDiscussedPhotos = (photos) =>
  photos.slice().sort((a, b) => b.comments.length - a.comments.length);

const applyFilter = (photos, filterId) => {
  let filtered = photos;

  if (filterId === 'filter-random') {
    filtered = getRandomPhotos(photos);
  } else if (filterId === 'filter-discussed') {
    filtered = getDiscussedPhotos(photos);
  }

  clearPictures();
  renderPictures(filtered);
};

const initFilters = (photos) => {
  const debouncedApply = debounce((filterId) => applyFilter(photos, filterId), 500);

  const onFiltersFormClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    const activeButton = imgFiltersForm.querySelector(`.${ACTIVE_CLASS}`);
    if (activeButton) {
      activeButton.classList.remove(ACTIVE_CLASS);
    }

    button.classList.add(ACTIVE_CLASS);

    debouncedApply(button.id);
  };

  imgFiltersForm.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
