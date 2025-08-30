import { pokemons } from "./main.js"

let fetchBtn = document.getElementById('fetchBtn');
let pokeName = document.getElementById('pokeName');
let pokeType = document.getElementById('pokeType');
let pokeMove = document.getElementById('pokeMove');
let container = document.getElementById('container');
let modal = document.getElementById('modal');
let modalContent = document.getElementById('modalContent');
let closeBtn = document.getElementById('closeBtn');
let pokeId = document.getElementById('pokeId');

function renderPokemons(data = pokemons) {
    container.innerHTML = "";
    data.forEach(pokemon => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
      <p class="poke-num">${pokemon.num}</p>
      <img src="${pokemon.img}" alt="${pokemon.name}" class="poke-img">
      <p class="poke-name">${pokemon.name}</p>
      <p class="poke-type">Type: ${pokemon.type.join(", ")}</p>
      <p class="poke-weight">Weight: ${pokemon.weight}</p>
      <p class="poke-weakness">Weaknesses: ${pokemon.weaknesses.join(", ")}</p>
    `;

        let button = document.createElement("button");
        button.innerText = "More Info";
        button.className = "bg-blue-500 text-white px-2 py-1 rounded mt-2";
        card.append(button);

        button.addEventListener("click", () => {
            showModal(pokemon);
        });

        container.append(card);
    });
}

function showModal(pokemon) {
    modal.style.display = "flex";
    modalContent.innerHTML = `
    <h2 class="text-2xl font-bold mb-3">${pokemon.name} (#${pokemon.num})</h2>
    <img src="${pokemon.img}" class="w-40 mx-auto mb-3">
    <p><b>Type:</b> ${pokemon.type.join(", ")}</p>
    <p><b>Height:</b> ${pokemon.height}</p>
    <p><b>Weight:</b> ${pokemon.weight}</p>
    <p><b>Weaknesses:</b> ${pokemon.weaknesses.join(", ")}</p>
    <p><b>Candy:</b> ${pokemon.candy}</p>
    <p><b>Candy Count:</b> ${pokemon.candy_count || "N/A"}</p>
    <p><b>Spawn Time:</b> ${pokemon.spawn_time}</p>
  `;
}

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

fetchBtn.addEventListener("click", () => {
    let id = pokeId.value.toLowerCase();
    let name = pokeName.value.toLowerCase();
    let type = pokeType.value.toLowerCase();
    let move = pokeMove.value.toLowerCase();

    let data = pokemons.filter(p =>
        p.name.toLowerCase().includes(name) &&
        p.type.join(" ").toLowerCase().includes(type) &&
        p.weaknesses.join(" ").toLowerCase().includes(move)
    );

    renderPokemons(data);
});

pokeName.addEventListener("input", () => {
    let searchTerm = pokeName.value.toLowerCase();
    let data = pokemons.filter(item => item.name.toLowerCase().includes(searchTerm));
    renderPokemons(data);
});

renderPokemons();
