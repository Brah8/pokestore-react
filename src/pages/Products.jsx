import { useEffect, useState } from "react";
import { fetchProducts, deleteProductAPI } from "../services/api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      toast.error("Error al cargar productos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Seguro que querés eliminar este producto?"
    );
    if (!confirmDelete) return;

    try {
      await deleteProductAPI(id);
      toast.success("Producto eliminado");
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      toast.error("No se pudo eliminar el producto");
    }
  };

  if (loading) return <p className="text-center mt-4">Cargando productos...</p>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4 pokemon-font">
  Pokémon Especiales
</h1>


      <div className="text-end mb-3">
        <Link to="/add-product" className="btn btn-success">
          Agregar producto
        </Link>
      </div>

      {products.length === 0 ? (
        <p>No hay productos cargados.</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td>
                  <Link
                    to={`/edit-product/${product.id}`}
                    className="btn btn-sm btn-primary me-2"
                  >
                    Editar
                  </Link>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(product.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Products;
