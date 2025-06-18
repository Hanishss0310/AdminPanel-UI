import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrderDetailsTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMap, setStatusMap] = useState({});

  // Fetch orders
  const fetchOrders = async () => {
    try {
      const response = await axios.get('https://api.366daysfruit.com/api/order');
      setOrders(response.data || []);
      const map = {};
      (response.data || []).forEach(order => {
        map[order._id] = order.status || 'Pending';
      });
      setStatusMap(map);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Handle status select
  const handleStatusChange = (orderId, newStatus) => {
    setStatusMap(prev => ({ ...prev, [orderId]: newStatus }));
  };

  // Submit new status
  const handleSubmitStatus = async (orderId) => {
    try {
      await axios.put(`https://api.366daysfruit.com/api/order/status/${orderId}`, {
        status: statusMap[orderId]
      });
      alert('Status updated successfully!');
      fetchOrders(); // 🔁 Refetch to update UI
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating order status');
    }
  };

  // Download as CSV
  const downloadCSV = () => {
    const csvRows = [
      ['Name', 'Phone', 'Address', 'Items', 'Total ₹', 'Status', 'Ordered At'],
      ...orders.map(order => [
        order.name,
        order.phone,
        order.address,
        order.items?.map(item => `${item.name} × ${item.quantity}kg @ ₹${item.pricePerKg}/kg = ₹${item.totalCost}`).join('; '),
        order.totalAmount,
        order.status || 'Pending',
        new Date(order.orderedAt).toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      ])
    ];
    const csvContent = csvRows.map(row => row.map(value => `"${value}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'orders.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <p className="text-center py-6">Loading...</p>;

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg overflow-x-auto font-poppins">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
        <h2 className="text-2xl font-bold text-gray-800">All Orders</h2>
        <button
          onClick={downloadCSV}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
        >
          Export to CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border text-sm text-left table-auto min-w-[900px]">
          <thead className="bg-gray-100 sticky top-0 z-10 text-gray-700">
            <tr>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Phone</th>
              <th className="border px-3 py-2">Address</th>
              <th className="border px-3 py-2">Items</th>
              <th className="border px-3 py-2">Total ₹</th>
              <th className="border px-3 py-2">Status</th>
              <th className="border px-3 py-2">Ordered At</th>
              <th className="border px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">No orders found</td>
              </tr>
            ) : (
              orders.map(order => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{order.name}</td>
                  <td className="border px-3 py-2">{order.phone}</td>
                  <td className="border px-3 py-2">{order.address}</td>
                  <td className="border px-3 py-2">
                    <ul className="list-disc pl-5 space-y-1">
                      {order.items?.map((item, idx) => (
                        <li key={idx}>
                          {item.name} × {item.quantity}kg @ ₹{item.pricePerKg}/kg = ₹{item.totalCost}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="border px-3 py-2 font-semibold text-green-700">₹{order.totalAmount}</td>
                  <td className="border px-3 py-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      statusMap[order._id] === 'Accepted' ? 'bg-blue-100 text-blue-600' :
                      statusMap[order._id] === 'Dispatched' ? 'bg-yellow-100 text-yellow-700' :
                      statusMap[order._id] === 'Delivered' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {statusMap[order._id]}
                    </span>
                  </td>
                  <td className="border px-3 py-2 text-gray-600">
                    {new Date(order.orderedAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </td>
                  <td className="border px-3 py-2">
                    <div className="flex flex-col md:flex-row gap-2">
                      <select
                        value={statusMap[order._id]}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="border px-2 py-1 rounded-md"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                      <button
                        onClick={() => handleSubmitStatus(order._id)}
                        className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-sm"
                      >
                        Update
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrderDetailsTable;
