import { useEffect, useState, useContext } from 'react'
import { getPokemonList } from '../services/pokeApi'
import { CartContext } from '../context/CartContext.jsx'
import { AuthContext } from '../context/AuthContext.jsx'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Helmet } from 'react-helmet'

function Home() {
  const [pokemons, setPokemons] = useState([])
  const [selectedType, setSelectedType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 12

  const { addToCart } = useContext(CartContext)
  const { user } = useContext(AuthContext)

  useEffect(() => {
    async function loadPokemons() {
      const data = await getPokemonList()
      setPokemons(data)
    }
    loadPokemons()
  }, [])

  /* ---------- FILTROS ---------- */
  const filteredByType =
    selectedType === 'all'
      ? pokemons
      : pokemons.filter((pokemon) =>
          pokemon.types.some(
            (type) => type.type.name === selectedType
          )
        )

  const filteredPokemons = filteredByType.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  /* ---------- PAGINACIÓN ---------- */
  const totalPages = Math.ceil(filteredPokemons.length / itemsPerPage)

  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage

  const currentPokemons = filteredPokemons.slice(startIndex, endIndex)

  const handleAddToCart = (pokemon) => {
    addToCart(pokemon)
    toast.success(`${pokemon.name} añadido al Centro de Captura!`)
  }

  return (
    <>
      <Helmet>
        <title>PokéStore | Inicio</title>
        <meta
          name="description"
          content="PokéStore es una tienda Pokémon donde los entrenadores pueden capturar y administrar sus Pokémon."
        />
      </Helmet>

      <div className="container mt-4">
       <h1 className="text-center mb-2 pokemon-font">
  PokéStore
</h1>

<h4 className="text-center mb-4 pokemon-font">
  Entrenador: {user?.name}
</h4>


        {/* BOTONES */}
        <div className="text-center mb-4 d-flex justify-content-center gap-2 flex-wrap">
          <Link to="/add-product" className="btn btn-success">
            Agregar Pokémon
          </Link>
          <Link to="/capture-center" className="btn btn-primary">
            Centro de Captura
          </Link>
          <Link to="/products" className="btn btn-warning">
            Pokémon Especiales
          </Link>
        </div>

        {/* BUSCADOR */}
        <div className="mb-3 text-center">
          <input
            type="text"
            className="form-control mx-auto"
            style={{ maxWidth: '300px' }}
            placeholder="Buscar Pokémon..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>

        {/* FILTRO POR TIPO */}
        <div className="mb-4">
          <select
            className="form-select mx-auto"
            style={{ maxWidth: '250px' }}
            value={selectedType}
            onChange={(e) => {
              setSelectedType(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="all">Todos los tipos</option>
            <option value="fire">Fuego</option>
            <option value="water">Agua</option>
            <option value="grass">Planta</option>
            <option value="electric">Eléctrico</option>
            <option value="bug">Bicho</option>
            <option value="normal">Normal</option>
            <option value="poison">Veneno</option>
          </select>
        </div>

        {/* LISTADO */}
        <div className="row">
          {currentPokemons.map((pokemon) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
              key={pokemon.id}
            >
              <div className="card h-100 text-center">
                <img
                  src={
                    pokemon.sprites.other['official-artwork']
                      .front_default
                  }
                  className="card-img-top p-3"
                  alt={pokemon.name}
                />
                <div className="card-body">
                  <h5 className="card-title text-capitalize">
                    {pokemon.name}
                  </h5>
                  <button
                    className="btn btn-warning mt-2"
                    onClick={() => handleAddToCart(pokemon)}
                  >
                    Intentar capturar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINACIÓN */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center gap-2 mt-4 flex-wrap">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  className={`btn ${
                    page === currentPage
                      ? 'btn-primary'
                      : 'btn-outline-primary'
                  }`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              )
            )}
          </div>
        )}
      </div>
    </>
  )
}

export default Home
