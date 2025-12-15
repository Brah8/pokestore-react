import { createContext, useState, useEffect } from 'react';
import { fetchProducts, addProductAPI, updateProductAPI, deleteProductAPI } from '../services/api';

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Error al cargar productos');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const addProduct = async (product) => {
    try {
      const newProduct = await addProductAPI(product);
      setProducts((prev) => [...prev, newProduct]);
    } catch (err) {
      setError(err.message || 'Error al agregar producto');
    }
  };

  const updateProduct = async (id, updatedProduct) => {
    try {
      const newProduct = await updateProductAPI(id, updatedProduct);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? newProduct : p))
      );
    } catch (err) {
      setError(err.message || 'Error al actualizar producto');
    }
  };

  const deleteProduct = async (id) => {
    try {
      await deleteProductAPI(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message || 'Error al eliminar producto');
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
