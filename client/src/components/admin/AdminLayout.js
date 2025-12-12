import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Admin.css';

const AdminLayout = ({ children }) => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <div className="admin-container">
            <aside className="admin-sidebar">
                <Link to="/admin" className="admin-logo">
                    StitchFlix Admin
                </Link>
                <nav className="admin-nav">
                    <Link to="/admin" className={`admin-nav-link ${isActive('/admin')}`}>
                        <span>📊 Dashboard</span>
                    </Link>
                    <Link to="/admin/products" className={`admin-nav-link ${isActive('/admin/products')}`}>
                        <span>📦 Products</span>
                    </Link>
                    <Link to="/admin/orders" className={`admin-nav-link ${isActive('/admin/orders')}`}>
                        <span>🛍️ Orders</span>
                    </Link>
                    <Link to="/admin/users" className={`admin-nav-link ${isActive('/admin/users')}`}>
                        <span>👥 Users</span>
                    </Link>
                    <Link to="/" className="admin-nav-link">
                        <span>🏠 Back to Site</span>
                    </Link>
                </nav>
            </aside>
            <main className="admin-content">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;
