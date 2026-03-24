import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export default function ProductList() {
  const queryClient = useQueryClient();

  // Fetch products
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => fetch('/api/products').then(res => res.json()),
  });

  // Delete product mutation
  const deleteProductMutation = useMutation({
    mutationFn: (id) =>
      fetch(`/api/products/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
    },
  });

  if (isLoading) return <p>Loading products...</p>;

  return (
    <table border="1" cellPadding="10" style={{ marginTop: '2rem' }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products?.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>${p.price}</td>
            <td>{p.stock}</td>
            <td>
              <button
                onClick={() => {
                  if (window.confirm(`Delete ${p.name}?`)) {
                    deleteProductMutation.mutate(p.id);
                  }
                }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
