import React from 'react';
import ProductList from './ProductList';
import AddProductForm from'./AddProductForm';

export default function Dashboard() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Admin Dashboard</h1>
      <AddProductForm />
      <ProductList />
    </div>
  );
}
