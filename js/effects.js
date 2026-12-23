const DEFAULT_EFFECT = 'none';

const uploadForm = document.querySelector('.img-upload__form');
const effectsList = uploadForm.querySelector('.effects__list');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelValue = uploadForm.querySelector('.effect-level__value');
const effectSliderValue = uploadForm.querySelector('.effect-level__slider');
const imgPreview = uploadForm.querySelector('.img-upload__preview img');
const noneEffect = uploadForm.querySelector('#effect-none');

const effectSettings = {
  none: {
    min: 0,
    max: 100,
    step: 1,
    filter: ''
  },
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'grayscale'
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'sepia'
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    filter: 'invert',
    unit: '%'
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    filter: 'blur',
    unit: 'px'
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    filter: 'brightness'
  }
};

let activeEffect = DEFAULT_EFFECT;

noUiSlider.create(effectSliderValue, {
  range: { min: effectSettings.none.min, max: effectSettings.none.max },
  start: effectSettings.none.max,
  step: effectSettings.none.step,
  connect: 'lower',
});

const onEffectUpdate = () => {
  const value = Number(effectSliderValue.noUiSlider.get());
  effectLevelValue.value = value;

  if (activeEffect !== DEFAULT_EFFECT) {
    const { filter, unit = '' } = effectSettings[activeEffect];
    imgPreview.style.filter = `${filter}(${value}${unit})`;
  }
};

const onSliderUpdate = (effectName) => {
  if (effectName === DEFAULT_EFFECT) {
    effectLevel.classList.add('hidden');
    imgPreview.style.filter = '';
    effectLevelValue.value = '';
    return;
  }

  effectLevel.classList.remove('hidden');
  const { min, max, step } = effectSettings[effectName];

  effectSliderValue.noUiSlider.updateOptions({
    range: { min, max },
    start: max,
    step
  });
};

effectSliderValue.noUiSlider.on('update', onEffectUpdate);

const onEffectChange = (evt) => {
  if (evt.target.classList.contains('effects__radio')) {
    activeEffect = evt.target.value;
    onSliderUpdate(activeEffect);
  }
};

const resetEffects = () => {
  noneEffect.checked = true;
  activeEffect = DEFAULT_EFFECT;
  onSliderUpdate(DEFAULT_EFFECT);
};

effectsList.addEventListener('change', onEffectChange);

onSliderUpdate(DEFAULT_EFFECT);

export { resetEffects };
