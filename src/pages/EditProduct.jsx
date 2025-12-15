import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchProducts, updateProductAPI } from '../services/api'
import { toast } from 'react-toastify'

function EditProduct() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    price: '',
    description: ''
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProduct() {
      try {
        const products = await fetchProducts()
        const product = products.find(p => p.id === id)

        if (!product) {
          toast.error('Producto no encontrado')
          navigate('/')
          return
        }

        setForm({
          name: product.name,
          price: product.price,
          description: product.description
        })

        setLoading(false)
      } catch (error) {
        toast.error('Error al cargar el producto')
      }
    }

    loadProduct()
  }, [id, navigate])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name || form.price <= 0 || form.description.length < 10) {
      toast.error('Datos inválidos')
      return
    }

    try {
      await updateProductAPI(id, form)
      toast.success('Producto actualizado')
      navigate('/')
    } catch (error) {
      toast.error('Error al actualizar')
    }
  }

  if (loading) return <p className="text-center mt-4">Cargando...</p>

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Editar Producto</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nombre"
        />

        <input
          className="form-control mb-3"
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Precio"
        />

        <textarea
          className="form-control mb-3"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Descripción"
        />

        <button className="btn btn-primary">
          Guardar cambios
        </button>
      </form>
    </div>
  )
}

export default EditProduct
