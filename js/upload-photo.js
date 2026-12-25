const FILE_TYPES = ['jpg', 'jpeg', 'png'];

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectsPreviews = uploadForm.querySelectorAll('.effects__preview');

const defaultPreviewImage = previewImage.src;

let previewUrl = null;

const updatePreview = () => {
  const file = uploadInput.files[0];

  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((type) => fileName.endsWith(type));

  if (!matches) {
    return;
  }

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = URL.createObjectURL(file);

  previewImage.src = previewUrl;

  effectsPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const resetPreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImage.src = defaultPreviewImage;

  effectsPreviews.forEach((effectPreview) => {
    effectPreview.style.removeProperty('background-image');
  });
};

export { updatePreview, resetPreview };
