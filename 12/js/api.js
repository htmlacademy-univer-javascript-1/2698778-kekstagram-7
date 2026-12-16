const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getData = async () => {
  const response = await fetch(`${SERVER_URL}/data`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить фотографии');
  }

  return response.json();
};

const sendData = async (data) => {
  const response = await fetch(SERVER_URL, {
    method: 'POST',
    body: data,
  });

  if (!response.ok) {
    throw new Error('Не удалось отправить форму');
  }

  return response;
};

export { getData, sendData };
