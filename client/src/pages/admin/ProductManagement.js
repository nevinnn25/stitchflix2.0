import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import sampleProducts from '../../data/sampleProducts'; // Using sample data for now

const ProductManagement = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // In a real app, fetch from API
        setProducts(sampleProducts);
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <AdminLayout>
            <div className="admin-header">
                <h1 className="admin-title">Product Management</h1>
                <button className="add-btn">➕ Add Product</button>
            </div>

            <div className="admin-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>
                                    <img src={product.image} alt={product.name} style={{ width: '40px', borderRadius: '4px' }} />
                                </td>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>${product.price}</td>
                                <td>
                                    <button className="action-btn edit-btn">Edit</button>
                                    <button className="action-btn delete-btn" onClick={() => handleDelete(product.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default ProductManagement;
