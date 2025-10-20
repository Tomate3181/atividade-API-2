document.getElementById('buscarCidade').addEventListener('submit', function (e) {
    e.preventDefault();

    const cidade = document.getElementById('cidade').value.trim();
    const apiKey = "041cd310f62c5578c22a3ff47a468b70";

    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${cidade}&appid=${apiKey}`;

    fetch(geoUrl)
        .then(response => {
            if (!response.ok){
                throw new Error("Erro ao buscar coordenadas");
            }
            return response.json();
        })
        .then(geoData => {
            if (geoData.length === 0) {
                alert("Cidade não encontrada");
                return;
            }

            const latitude = geoData[0].lat;
            const longitude = geoData[0].lon;

            document.getElementById('lat').innerText = `Latitude: ${latitude}`;
            document.getElementById('lon').innerText = `Longitude: ${longitude}`;

            const climaUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric&lang=pt_br`;

            return fetch(climaUrl);
        })
        .then(response => {
            if (!response.ok) throw new Error("Erro ao buscar clima");
            return response.json();
        })
        .then(climaData => {
            if (!climaData.main) return;

            const condicao = climaData.weather[0].main.toLowerCase();
            const descricao = climaData.weather[0].description;

            document.getElementById('temp').innerText = `Temperatura: ${climaData.main.temp} °C`;
            document.getElementById('descricao').innerText = `Condições: ${climaData.weather[0].description}`;

             let imagemFundo = '';

            if (condicao.includes('cloud')) {
                imagemFundo = 'url(https://imgsapp2.correiobraziliense.com.br/app/noticia_127983242361/2019/01/05/729093/20190105081735345855u.JPG)';
            } else if (condicao.includes('rain')) {
                imagemFundo = 'url(https://img.odcdn.com.br/wp-content/uploads/2024/10/chuva_forte-1920x1080.jpg)';
            } else if (condicao.includes('clear')) {
                imagemFundo = 'url(https://img.freepik.com/fotos-gratis/foto-de-baixo-angulo-de-uma-arvore-de-folhas-verdes-sob-um-ceu-claro_181624-19264.jpg)';
            } else if (condicao.includes('snow')) {
                imagemFundo = 'url(https://images.unsplash.com/photo-1491002052546-bf38f186af56?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmV2YW5kb3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000)';
            } else if (condicao.includes('thunder')) {
                imagemFundo = 'url(https://conhecimentocientifico.r7.com/wp-content/uploads/2020/03/chuva.jpg)';
            } else if (condicao.includes('mist') || condicao.includes('fog')) {
                imagemFundo = 'url(https://cdn6.campograndenews.com.br/uploads/noticias/2024/12/14/eafcc6473e23c8b611716e998923a3b12963adef.jpg)';
            } else {
                imagemFundo = 'url(https://images.unsplash.com/photo-1506744038136-46273834b3fb)';
            }

            document.body.style.backgroundImage = imagemFundo;
        })
        .catch(error => {
            console.error("Erro:", error);
            alert("Ocorreu um erro. Veja o console para detalhes.");
        });
});
