import { debounce, shuffleArray } from './util.js';
import { renderPictures, clearPictures, getPhotos } from './gallery.js';

const COUNT_OF_FILTER = 10;
const ACTIVE_CLASS = 'img-filters__button--active';
const RERENDER_DELAY = 500;

const imgFilters = document.querySelector('.img-filters');
const imgFiltersForm = imgFilters.querySelector('.img-filters__form');

let activeButton = imgFiltersForm.querySelector(`.${ACTIVE_CLASS}`);

const availableFilters = {
  'filter-default': () => getPhotos().slice(),
  'filter-random': () => shuffleArray(getPhotos()).slice(0, COUNT_OF_FILTER),
  'filter-discussed': () => getPhotos().slice().sort((firstElement, secondElement) => secondElement.comments.length - firstElement.comments.length)
};

const isButton = (evt) => evt.target.tagName === 'BUTTON';

const onImgFiltersFormClick = debounce((evt) => {
  if (isButton(evt)) {
    clearPictures();
    renderPictures(availableFilters[evt.target.id]());
  }
}, RERENDER_DELAY);

const updateActiveButton = (evt) => {
  if (!isButton(evt)) {
    return;
  }

  if (activeButton) {
    activeButton.classList.remove(ACTIVE_CLASS);
  }

  evt.target.classList.add(ACTIVE_CLASS);
  activeButton = evt.target;
};

const onFiltersClick = (evt) => {
  updateActiveButton(evt);
  onImgFiltersFormClick(evt);
};

imgFiltersForm.addEventListener('click', onFiltersClick);
