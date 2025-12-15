const BASE_URL = 'https://693f917612c964ee6b7048b5.mockapi.io/products';

export async function fetchProducts() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('No se pudo cargar los productos');
  return res.json();
}

export async function addProductAPI(product) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error('No se pudo agregar el producto');
  return res.json();
}

export async function updateProductAPI(id, product) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error('No se pudo actualizar el producto');
  return res.json();
}

export async function deleteProductAPI(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('No se pudo eliminar el producto');
  return res.json();
}
