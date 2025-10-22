const btnGato = document.getElementById('verGato');
const imgGato = document.getElementById('imagenGato');

btnGato.addEventListener('click', () => {
  fetch('https://api.thecatapi.com/v1/images/search')
    .then(response => response.json())
    .then(data => {
      imgGato.src = data[0].url;
    })
    .catch(error => {
      console.error('Error al obtener la imagen del gato:', error);
      imgGato.alt = 'No se pudo cargar la imagen 😿';
    });
});
