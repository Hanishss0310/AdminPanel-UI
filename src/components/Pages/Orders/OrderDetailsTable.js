import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrderDetailsTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMap, setStatusMap] = useState({});
  const [error, setError] = useState(null);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/orders');
      setOrders(response.data || []);
      const map = {};
      response.data.forEach(order => {
        map[order._id] = order.status || 'Pending';
      });
      setStatusMap(map);
      setLoading(false);
    } catch (err) {
      console.error('❌ Failed to fetch orders:', err);
      setError('Failed to fetch orders. Please try again later.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = (orderId, newStatus) => {
    setStatusMap(prev => ({ ...prev, [orderId]: newStatus }));
  };

  const handleSubmitStatus = async (orderId) => {
    try {
      await axios.put(`http://localhost:4000/api/orders/${orderId}/status`, {
        status: statusMap[orderId]
      });
      alert('✅ Status updated successfully!');
      fetchOrders();
    } catch (err) {
      console.error('❌ Error updating status:', err);
      alert('Error updating order status. Please try again.');
    }
  };

  const downloadCSV = () => {
    const csvRows = [
      ['Name', 'Phone', 'Address', 'Items', 'Total ₹', 'Status', 'Ordered At'],
      ...orders.map(order => [
        order.name,
        order.phone,
        order.address,
        order.items?.map(item =>
          `${item.name} × ${item.quantity} box${item.quantity > 1 ? 'es' : ''} (${item.weight}kg each) @ ₹${item.pricePerKg} = ₹${(item.totalCost * item.quantity).toFixed(2)}`
        ).join('; '),
        order.totalAmount,
        order.status || 'Pending',
        new Date(order.orderedAt).toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      ])
    ];
    const csvContent = csvRows.map(row =>
      row.map(value => `"${value}"`).join(',')
    ).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'orders.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredOrders = orders.filter(order => {
    if (filterStatus && order.status !== filterStatus) return false;

    if (!fromDate && !toDate) return true;
    const orderDate = new Date(order.orderedAt);
    const from = fromDate ? new Date(fromDate) : null;
    const to = toDate ? new Date(toDate) : null;
    return (!from || orderDate >= from) && (!to || orderDate <= to);
  });

  if (loading) return <p className="text-center py-6">Loading orders...</p>;
  if (error) return <p className="text-center text-red-600 py-6">{error}</p>;
  if (filteredOrders.length === 0) return <p className="text-center py-6 text-gray-500">No orders found.</p>;

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg overflow-x-auto font-poppins">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
        <h2 className="text-xl font-bold text-gray-800">All Orders</h2>
        <div className="flex flex-wrap gap-2">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border px-2 py-1 rounded"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border px-2 py-1 rounded"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Packed">Packed</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Delivered">Delivered</option>
          </select>
          <button
            onClick={downloadCSV}
            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border text-sm text-left table-auto min-w-[900px]">
          <thead className="bg-gray-100 sticky top-0 z-10 text-gray-700">
            <tr>
              <th className="border px-2 py-2 w-24">Name</th>
              <th className="border px-2 py-2">Phone</th>
              <th className="border px-2 py-2">Address</th>
              <th className="border px-2 py-2">Items</th>
              <th className="border px-2 py-2">Total ₹</th>
              <th className="border px-2 py-2">Status</th>
              <th className="border px-2 py-2">Ordered At</th>
              <th className="border px-2 py-2 w-32">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order._id} className="hover:bg-gray-50">
                <td className="border px-2 py-2 text-sm truncate max-w-[120px]">{order.name}</td>
                <td className="border px-2 py-2 text-sm">{order.phone}</td>
                <td className="border px-2 py-2 text-sm max-w-[200px] truncate">{order.address}</td>
                <td className="border px-2 py-2 text-sm">
                  <ul className="list-disc pl-4 space-y-1">
                    {order.items?.map((item, idx) => (
                      <li key={idx}>
                        {item.name} × {item.quantity} box{item.quantity > 1 ? 'es' : ''} ({item.weight}kg each) @ ₹{item.pricePerKg} = ₹{(item.pricePerKg * item.quantity).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="border px-2 py-2 font-semibold text-green-700">₹{order.totalAmount}</td>
                <td className="border px-2 py-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    statusMap[order._id] === 'Accepted' ? 'bg-blue-100 text-blue-600' :
                    statusMap[order._id] === 'Dispatched' ? 'bg-yellow-100 text-yellow-700' :
                    statusMap[order._id] === 'Delivered' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {statusMap[order._id]}
                  </span>
                </td>
                <td className="border px-2 py-2 text-gray-600 text-sm">
                  {new Date(order.orderedAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </td>
                <td className="border px-2 py-2">
                  <div className="flex flex-col gap-1">
                    <select
                      value={statusMap[order._id]}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className="border px-2 py-1 rounded text-xs"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Packed">Packed</option>
                      <option value="Dispatched">Dispatched</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                    <button
                      onClick={() => handleSubmitStatus(order._id)}
                      className="bg-blue-600 text-white text-xs px-2 py-1 rounded hover:bg-blue-700"
                    >
                      Update
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrderDetailsTable;
