import React from 'react';
import AdminLayout from '../../components/admin/AdminLayout';

const OrderManagement = () => {
    // Mock orders
    const orders = [
        { id: 'ORD-001', user: 'John Doe', date: '2023-10-25', total: '$120.50', status: 'Delivered' },
        { id: 'ORD-002', user: 'Jane Smith', date: '2023-10-26', total: '$85.00', status: 'Processing' },
        { id: 'ORD-003', user: 'Bob Johnson', date: '2023-10-27', total: '$210.00', status: 'Shipped' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return '#c6f6d5';
            case 'Processing': return '#feebc8';
            case 'Shipped': return '#bee3f8';
            default: return '#edf2f7';
        }
    };

    return (
        <AdminLayout>
            <div className="admin-header">
                <h1 className="admin-title">Order Management</h1>
            </div>

            <div className="admin-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>User</th>
                            <th>Date</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.user}</td>
                                <td>{order.date}</td>
                                <td>{order.total}</td>
                                <td>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '12px',
                                        backgroundColor: getStatusColor(order.status),
                                        color: '#2d3748',
                                        fontSize: '0.85rem'
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td>
                                    <button className="action-btn edit-btn">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default OrderManagement;
