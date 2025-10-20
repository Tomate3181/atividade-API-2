// script.js

const API_KEY = 'EKNn5Cgp5bs2tpuHuxSLBpY6wDGkTA45HWG7uT39';
const grid = document.getElementById('grid');
const empty = document.getElementById('empty');
const loadBtn = document.getElementById('load');
const solInput = document.getElementById('sol');

function fetchMarsPhotos(sol = 1000) {
  grid.innerHTML = '';
  empty.style.display = 'none';

  if(sol < 0) sol = 1000;

  const url = `https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=${sol}&api_key=${API_KEY}`;

  fetch(url)
    .then(res => {
      console.log('Status da resposta:', res.status, res.statusText);
      if (!res.ok) throw new Error(`Erro na requisição: ${res.status} ${res.statusText}`);
      return res.json();
    })
    .then(data => {
      const photos = data.photos;
      if (!photos || photos.length === 0) {
        empty.textContent = 'Nenhuma foto disponível para esse dia marciano. Tente outro sol.';
        empty.style.display = 'block';
        return;
      }

      photos.slice(0, 8).forEach(photo => {
        const card = document.createElement('div');
        card.className = 'card';

        const title = document.createElement('h2');
        title.textContent = `Rover: ${photo.rover.name} | Câmera: ${photo.camera.full_name}`;

        const date = document.createElement('div');
        date.className = 'date';
        date.textContent = `Data da foto: ${photo.earth_date}`;

        const thumb = document.createElement('div');
        thumb.className = 'thumb';
        const img = document.createElement('img');
        img.src = photo.img_src;
        img.alt = title.textContent;
        thumb.appendChild(img);

        const desc = document.createElement('p');
        desc.textContent = `ID da foto: ${photo.id}`;

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(thumb);
        card.appendChild(desc);

        grid.appendChild(card);
      });
    })
    .catch(err => {
      console.error(err);
      empty.textContent = `Erro ao carregar fotos: ${err.message}`;
      empty.style.display = 'block';
    });
}

loadBtn.addEventListener('click', () => {
  const sol = parseInt(solInput.value, 10) || 1000;
  fetchMarsPhotos(sol);
});

fetchMarsPhotos(1000);
