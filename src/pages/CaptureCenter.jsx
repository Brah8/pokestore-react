import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'
import { AuthContext } from '../context/AuthContext.jsx'

function CaptureCenter() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    capturePokemons
  } = useContext(CartContext)

  const { user } = useContext(AuthContext)

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-2 pokemon-font">
        Centro de Captura
      </h1>
      <h4 className="text-center mb-4">
        Entrenador: {user?.name}
      </h4>

      {cart.length === 0 ? (
        <p className="text-center">
          No hay Pokémon capturados aún.
        </p>
      ) : (
        <>
          <div className="row">
            {cart.map((pokemon) => (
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

                    <div className="d-flex justify-content-center align-items-center gap-2 mt-2">
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() =>
                          updateQuantity(
                            pokemon.id,
                            pokemon.quantity + 1
                          )
                        }
                      >
                        +
                      </button>

                      <span>{pokemon.quantity}</span>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() =>
                          updateQuantity(
                            pokemon.id,
                            pokemon.quantity - 1
                          )
                        }
                      >
                        -
                      </button>
                    </div>

                    <button
                      className="btn btn-outline-secondary mt-2"
                      onClick={() =>
                        removeFromCart(pokemon.id)
                      }
                    >
                      Liberar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <button
              className="btn btn-lg btn-primary"
              onClick={capturePokemons}
            >
              Capturar Pokémon
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default CaptureCenter
