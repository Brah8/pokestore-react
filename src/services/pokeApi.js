export async function getPokemonList() {
  const promises = []

  for (let i = 1; i <= 151; i++) {
    promises.push(fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()))
  }

  return Promise.all(promises)
}
