const apiKey = "ec13dd53";

function searchMovie(){

    let movieName = document.getElementById("searchInput").value;

    if(movieName === ""){
        alert("Enter movie name");
        return;
    }

    fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`)
    .then(response => response.json())
    .then(data => {

        let moviesDiv = document.getElementById("movies");
        moviesDiv.innerHTML="";

        if(data.Search){
            data.Search.forEach(movie => {

                let movieCard = `
                <div class="movie-card">
                    <img src="${movie.Poster}" alt="">
                    <h3>${movie.Title}</h3>
                    <p>${movie.Year}</p>
                </div>
                `;

                moviesDiv.innerHTML += movieCard;
            });
        } else {
            moviesDiv.innerHTML = "<h2>No movies found</h2>";
        }

    })
    .catch(error => {
        console.log(error);
        alert("Something went wrong");
    });
}