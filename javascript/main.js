async function getGames(category = "mmorpg") {
    showLoader();

    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '73025873a9msh9a28b60e9b0492dp188e90jsn2fbd9cc421ed',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };
    try {
        const response = await fetch(url, options);
        const games = await response.json();

        const gamesRow = document.getElementById('gamesRow');
        gamesRow.innerHTML = "";

        games.forEach(game => {
            const shortDesc = game.short_description.length > 60
                ? game.short_description.substring(0, 60)
                : game.short_description;

            const card = `
            <div class="col-md-6 col-lg-3 mb-4">
                <div class="card h-100 bg-transparent text-white" data-id="${game.id}" id="gamesRow">
                    <div class="card-body p-3">
                        <figure>
                            <img class="card-img-top object-fit-cover"
                                 src="${game.thumbnail}" alt="${game.title}">
                        </figure>
                        <figcaption>
                            <div class="hstack justify-content-between">
                                <h3 class="h6 small">${game.title}</h3>
                                <span class="badge text-bg-primary p-2">Free</span>
                            </div>
                            <p class="card-text small text-center opacity-50">
                                ${shortDesc}
                            </p>
                        </figcaption>
                    </div>
                    <footer class="card-footer small hstack justify-content-between">
                        <span class="badge badge-color">${game.genre}</span>
                        <span class="badge badge-color">${game.platform}</span>
                    </footer>
                </div>
            </div>
            `;
            gamesRow.innerHTML += card;
        });

    } catch (error) {
        console.error("Error fetching games:", error);
    }

    hideLoader();
}
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        let category = e.target.textContent.toLowerCase().trim();

        document.querySelectorAll(".navbar-nav .nav-link")
            .forEach(l => l.classList.remove("active"));

        e.target.classList.add("active");
        getGames(category);
    });
});
getGames();
function showLoader() {
    document.getElementById("loading").style.display = "flex";
}

function hideLoader() {
    document.getElementById("loading").style.display = "none";
}
document.getElementById("gamesRow").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;

    const gameId = card.dataset.id;
    getDetails(gameId);
});
async function getDetails(id) {
    showLoader();

    const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '73025873a9msh9a28b60e9b0492dp188e90jsn2fbd9cc421ed',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json(); 
        console.log(result);
        showDetailsLayer(result);

    } catch (error) {
        console.error("Error fetching details:", error);
    }

    hideLoader();
}
function showDetailsLayer(game) {
    const layer = document.getElementById("detailsLayer");
    document.getElementById("mainPage").style.display = "none";
    layer.innerHTML = `
            
            <button class="btn-close btn-close-white my-btn" id="btnClose"></button>

            <h2 class="mb-5">Details Game</h2>

            <div class="row g-4">
                <div class="col-md-5">
                    <img src="${game.thumbnail}" class="img-fluid w-100 rounded">
                </div>

                <div class="col-md-7">
                    <h3>Title: ${game.title}</h3>

                    <p><strong>Category:</strong> 
                        <span class="badge text-bg-info">${game.genre}</span>
                    </p>

                    <p><strong>Platform:</strong> 
                        <span class="badge text-bg-info">${game.platform}</span>
                    </p>

                    <p><strong>Status:</strong> 
                        <span class="badge text-bg-success">${game.status}</span>
                    </p>

                    <p class="mt-3">${game.description}</p>

                    <a href="${game.game_url}" target="_blank" 
                       class="btn btn-outline-warning mt-3">
                       Show Game
                    </a>
                </div>
            </div>
    `;
    layer.style.display = "block";
    document.getElementById("btnClose").onclick = function () {
        layer.style.display = "none";
        document.getElementById("mainPage").style.display = "block";
    };
}