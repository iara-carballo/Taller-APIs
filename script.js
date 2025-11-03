document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchButton');
  const resultDiv = document.getElementById('result');

  function fetchCountry(country) {
    fetch(`https://restcountries.com/v3.1/name/${country}`)
      .then(res => {
        if (!res.ok) throw new Error('País no encontrado');
        return res.json();
      })
      .then(data => displayCountry(data[0]))
      .catch(err => {
        resultDiv.innerHTML = `<p class='error'>${err.message}</p>`;
      });
  }

  function displayCountry(country) {
    const languages = Object.values(country.languages || {}).join(', ');
    resultDiv.innerHTML = `
      <div class="card">
        <img src="${country.flags.png}" alt="Bandera de ${country.name.common}" />
        <h2>${country.name.official}</h2>
        <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
        <p><strong>Continente:</strong> ${country.region}</p>
        <p><strong>Población:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Idiomas:</strong> ${languages}</p>
        <a href="${country.maps.googleMaps}" target="_blank">Ver en Google Maps</a>
      </div>
    `;
  }

  // Búsqueda al hacer clic o presionar ENTER
  searchBtn.addEventListener('click', () => fetchCountry(searchInput.value.trim()));
  searchInput.addEventListener('keyup', (e) => {
    if(e.key === 'Enter') fetchCountry(searchInput.value.trim());
  });
});