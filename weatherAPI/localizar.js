document.getElementById('buscarCidade').addEventListener('submit', function(){

    let inputCidade = document.getElementById('cidade').value.trim();
    
    const apiKey = "041cd310f62c5578c22a3ff47a468b70";
    const apiLocalizacao = `http://api.openweathermap.org/geo/1.0/direct?q=${inputCidade}&appid=`;
    
    fetch(apiLocalizacao+apiKey)
    .then(response => {
        if(!response.ok){
            throw new Error("Erro na resposta da API");
        }
        return response.json();
    })
    
    .then(data => {

        for(item in data){
            let latitude = data[item].lat;
            let longitude = data[item].lon;
        }
        
        document.getElementById('lat').innerText = `Latitude: ${latitude}`;
        document.getElementById('lon').innerText = `Longitude: ${longitude}`;
        
    })
    
    .catch(error => {
        console.error("Erro: ", error);
    })  
})
