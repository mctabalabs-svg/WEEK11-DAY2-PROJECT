import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function AddProductForm() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ name: '', price: '', stock: '' });

  // Add product mutation
  const addProductMutation = useMutation({
    mutationFn: (newProduct) =>
      fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      setForm({ name: '', price: '', stock: '' }); // reset form
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProductMutation.mutate(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={(e) => setForm({ ...form, stock: e.target.value })}
        required
      />
      <button type="submit">Add Product</button>
    </form>
  );
}
