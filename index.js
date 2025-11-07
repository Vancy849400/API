async function getData() {
  try {
    const pokemanName = document
      .getElementById("pokemanName")
      .value.toLowerCase();

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemanName}`
    );

    if (!response.ok) {
      document.querySelector("p").innerHTML = "Could not fetch data";
      document.querySelector("p").style.display = "block";
    }

    const data = await response.json();
    const pokemanSprites = data.sprites.front_default;
    const imgEl = document.getElementById("pokemanSprites");
    imgEl.src = pokemanSprites;
    imgEl.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}
getData();


