let moviesData = [];

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("https://japceibal.github.io/japflix_api/movies-data.json");
    moviesData = await response.json();
  } catch (error) {
    console.error("Error al cargar los datos:", error);
  }
});

document.getElementById("btnBuscar").addEventListener("click", () => {
  const query = document.getElementById("inputBuscar").value.toLowerCase().trim();
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  // Si los datos no están listos, mostramos mensaje
  if (moviesData.length === 0) {
    lista.innerHTML = "<li class='list-group-item bg-dark text-white'>Cargando datos, por favor espere...</li>";
    return;
  }

  // Filtrado de resultados
  let resultados;
  if (!query) {
    resultados = moviesData;
  } else {
    resultados = moviesData.filter(movie =>
      movie.title.toLowerCase().includes(query) ||
      movie.tagline.toLowerCase().includes(query) ||
      movie.overview.toLowerCase().includes(query) ||
      movie.genres.some(g => g.name.toLowerCase().includes(query))
    );
  }

  // Mostrar resultados
  if (resultados.length === 0) {
    lista.innerHTML = "<li class='list-group-item bg-dark text-white'>No se encontraron resultados.</li>";
    return;
  }

  resultados.forEach(movie => {
    const item = document.createElement("li");
    item.className = "list-group-item list-group-item-action bg-dark text-white";
    item.innerHTML = `
      <div>
        <h5>${movie.title}</h5>
        <p><em>${movie.tagline}</em></p>
        <p>${renderStars(movie.vote_average)}</p>
      </div>
    `;
    item.addEventListener("click", () => showMovieDetails(movie));
    lista.appendChild(item);
  });
});

function renderStars(vote) {
  const fullStars = Math.round(vote / 2);
  let starsHtml = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      starsHtml += '<span class="fa fa-star checked"></span>';
    } else {
      starsHtml += '<span class="fa fa-star"></span>';
    }
  }
  return starsHtml;
}

function showMovieDetails(movie) {
  let container = document.getElementById("movieDetails");
  if (!container) {
    container = document.createElement("div");
    container.id = "movieDetails";
    container.className = "container bg-secondary text-white p-3 mb-3";
    document.querySelector("main").prepend(container);
  }

  const genresList = movie.genres.map(g => g.name).join(", ");

  container.innerHTML = `
    <h4>${movie.title}</h4>
    <p>${movie.overview}</p>
    <p><strong>Géneros:</strong> ${genresList}</p>
    <button class="btn btn-light" type="button" data-bs-toggle="collapse" data-bs-target="#extraInfo">
      Más información
    </button>
    <div class="collapse mt-2" id="extraInfo">
      <ul>
        <li><strong>Año:</strong> ${movie.release_date.split("-")[0]}</li>
        <li><strong>Duración:</strong> ${movie.runtime} minutos</li>
        <li><strong>Presupuesto:</strong> $${movie.budget.toLocaleString()}</li>
        <li><strong>Ganancias:</strong> $${movie.revenue.toLocaleString()}</li>
      </ul>
    </div>
  `;
}