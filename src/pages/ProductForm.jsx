import { useState } from 'react'
import { addProductAPI } from '../services/api'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

function ProductForm() {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validaciones del TP
    if (!name.trim()) {
      toast.error('El nombre es obligatorio')
      return
    }

    if (price <= 0) {
      toast.error('El precio debe ser mayor a 0')
      return
    }

    if (description.length < 10) {
      toast.error('La descripción debe tener al menos 10 caracteres')
      return
    }

    const newProduct = {
      name,
      price,
      description,
      image
    }

    try {
      await addProductAPI(newProduct)
      toast.success('Producto agregado correctamente')
      navigate('/products')
    } catch {
      toast.error('Error al agregar el producto')
    }
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Agregar Producto</h1>

      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '500px' }}>
        <input
          type="text"
          placeholder="Nombre del Pokémon"
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Precio"
          className="form-control mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="URL de imagen"
          className="form-control mb-3"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <textarea
          placeholder="Descripción"
          className="form-control mb-3"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="btn btn-success w-100">
          Guardar Producto
        </button>
      </form>
    </div>
  )
}

export default ProductForm
