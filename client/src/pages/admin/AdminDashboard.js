import React from 'react';
import AdminLayout from '../../components/admin/AdminLayout';

const AdminDashboard = () => {
    // Mock data for stats
    const stats = [
        { title: 'Total Sales', value: '$12,450', icon: '💰' },
        { title: 'New Orders', value: '45', icon: '🛍️' },
        { title: 'Total Products', value: '120', icon: '📦' },
        { title: 'Active Users', value: '890', icon: '👥' },
    ];

    return (
        <AdminLayout>
            <div className="admin-header">
                <h1 className="admin-title">Dashboard Overview</h1>
            </div>

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div className="stat-card" key={index}>
                        <div className="stat-info">
                            <h3>{stat.title}</h3>
                            <p>{stat.value}</p>
                        </div>
                        <div className="stat-icon">{stat.icon}</div>
                    </div>
                ))}
            </div>

            <div className="admin-card">
                <h3>Recent Activity</h3>
                <p>Chart or recent orders table would go here...</p>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
