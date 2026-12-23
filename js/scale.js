const DEFAULT_SCALE = 100;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const SCALE_PERCENT_DIVISOR = 100;

const uploadForm = document.querySelector('.img-upload__form');
const scaleValue = uploadForm.querySelector('.scale__control--value');
const scaleSmallerButton = uploadForm.querySelector('.scale__control--smaller');
const scaleBiggerButton = uploadForm.querySelector('.scale__control--bigger');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

let currentScale = DEFAULT_SCALE;

const updateScale = () => {
  scaleValue.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / SCALE_PERCENT_DIVISOR})`;
};

const onScaleSmallerButtonClick = () => {
  currentScale = Math.max(currentScale - SCALE_STEP, MIN_SCALE);
  updateScale();
};

const onScaleBiggerButtonClick = () => {
  currentScale = Math.min(currentScale + SCALE_STEP, MAX_SCALE);
  updateScale();
};

const resetScale = () => {
  currentScale = DEFAULT_SCALE;
  updateScale();
};

scaleSmallerButton.addEventListener('click', onScaleSmallerButtonClick);
scaleBiggerButton.addEventListener('click', onScaleBiggerButtonClick);

export { resetScale };
