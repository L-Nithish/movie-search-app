const apiKey = "ec13dd53";

function searchMovie(){

    let movieName = document.getElementById("searchInput").value.trim();

    if(movieName === ""){
        alert("Enter movie name");
        return;
    }

    document.getElementById("loader").style.display = "block";

    fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`)
    .then(res => res.json())
    .then(data => {

        let moviesDiv = document.getElementById("movies");
        moviesDiv.innerHTML = "";
        document.getElementById("loader").style.display = "none";

        if(data.Search){

            data.Search.forEach(movie => {

                let poster = movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image";

                let card = `
                <div class="movie-card" onclick="openIMDB('${movie.imdbID}')">
                    <img src="${poster}" alt="${movie.Title}">
                    <div class="movie-info">
                        <h3>${movie.Title}</h3>
                        <p>${movie.Year}</p>
                    </div>
                </div>
                `;

                moviesDiv.innerHTML += card;
            });

        } else {
            moviesDiv.innerHTML = "<h2>No movies found</h2>";
        }

    })
    .catch(() => {
        document.getElementById("loader").style.display = "none";
        alert("Something went wrong");
    });
}

function openIMDB(id){
    let url = `https://www.imdb.com/title/${id}/`;
    window.open(url, "_blank");
}