import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addProductAPI } from '../services/api'
import { toast } from 'react-toastify'

function AddProduct() {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newProduct = {
      name,
      price
    }

    try {
      await addProductAPI(newProduct)
      toast.success('Producto agregado correctamente')
      navigate('/products')
    } catch (error) {
      toast.error('Error al agregar producto')
    }
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4 pokemon-font">
  Agregar Pokémon
</h1>


      <form onSubmit={handleSubmit} className="mt-3">
        <input
          type="text"
          placeholder="Nombre del producto"
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Precio"
          className="form-control mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <button className="btn btn-success">
          Guardar
        </button>
      </form>
    </div>
  )
}

export default AddProduct
