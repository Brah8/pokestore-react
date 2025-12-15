import { createContext, useState } from 'react'
import { toast } from 'react-toastify'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const addToCart = (pokemon) => {
    setCart(prev => {
      const exist = prev.find(item => item.id === pokemon.id)
      if (exist) {
        return prev.map(item =>
          item.id === pokemon.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prev, { ...pokemon, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (pokemonId) => {
    setCart(prev => prev.filter(item => item.id !== pokemonId))
    toast.info('Pokémon liberado')
  }

  const updateQuantity = (pokemonId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(pokemonId)
      return
    }

    setCart(prev =>
      prev.map(item =>
        item.id === pokemonId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  const capturePokemons = () => {
    setCart([])
    toast.success('¡Captura completada con éxito!')
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        capturePokemons
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
